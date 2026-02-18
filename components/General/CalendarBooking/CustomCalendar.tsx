import cx from 'classnames'
import { FC, useState } from 'react'
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs'

interface CustomCalendarProps {
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
}

const parseBusinessHours = () => {
  const hoursString = process.env.NEXT_PUBLIC_BUSINESS_DISPLAY_HOURS || ''
  const days = hoursString.split(';').map(d => d.trim())
  const hoursMap: Record<number, { open: boolean; start?: string; end?: string }> = {}
  
  days.forEach((day) => {
    const colonIndex = day.indexOf(':')
    if (colonIndex === -1) return
    
    const dayName = day.substring(0, colonIndex).trim()
    const hours = day.substring(colonIndex + 1).trim()
    const dayIndex = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(dayName)
    
    if (dayIndex !== -1) {
      if (hours === 'Closed') {
        hoursMap[dayIndex] = { open: false }
      } else {
        const [start, end] = hours.split('-').map(h => h.trim())
        hoursMap[dayIndex] = { open: true, start, end }
      }
    }
  })
  
  return hoursMap
}

const parseTime = (timeStr: string): number => {
  const [time, period] = timeStr.split(/(?=[AP]M)/)
  const [hours, minutes] = time.split(':').map(Number)
  let hour = hours
  if (period === 'PM' && hour !== 12) hour += 12
  if (period === 'AM' && hour === 12) hour = 0
  return hour * 60 + (minutes || 0)
}

const CustomCalendar: FC<CustomCalendarProps> = ({ selectedDate, onDateSelect }) => {
  const today = new Date()
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0)
  
  const viewMonth = today.getMonth() + currentMonthOffset
  const viewYear = today.getFullYear() + Math.floor(viewMonth / 12)
  const normalizedMonth = ((viewMonth % 12) + 12) % 12
  
  const businessHours = parseBusinessHours()
  
  const maxBookingDate = new Date(today)
  maxBookingDate.setDate(today.getDate() + 36)

  const daysInMonth = new Date(viewYear, normalizedMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(viewYear, normalizedMonth, 1).getDay()

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      normalizedMonth === today.getMonth() &&
      viewYear === today.getFullYear()
    )
  }

  const isSelected = (day: number) => {
    if (!selectedDate) return false
    return (
      day === selectedDate.getDate() &&
      normalizedMonth === selectedDate.getMonth() &&
      viewYear === selectedDate.getFullYear()
    )
  }

  const isPastDate = (day: number) => {
    const date = new Date(viewYear, normalizedMonth, day)
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return date < todayStart
  }

  const isBeyondBookingWindow = (day: number) => {
    const date = new Date(viewYear, normalizedMonth, day)
    return date > maxBookingDate
  }

  const isClosedDay = (day: number) => {
    const date = new Date(viewYear, normalizedMonth, day)
    const dayOfWeek = date.getDay()
    return !businessHours[dayOfWeek]?.open
  }

  const hasNoAvailableSlots = (day: number) => {
    const date = new Date(viewYear, normalizedMonth, day)
    const dayOfWeek = date.getDay()
    const dayHours = businessHours[dayOfWeek]
    
    if (!dayHours?.open || !dayHours.start || !dayHours.end) return true
    
    // Get current time in configured timezone
    const timezone = `Australia/${process.env.NEXT_PUBLIC_TIMEZONE || 'Darwin'}`
    const nowInTimezone = new Date(
      new Date().toLocaleString('en-US', { timeZone: timezone }),
    )
    
    const selectedDateInTimezone = new Date(date)
    selectedDateInTimezone.setHours(0, 0, 0, 0)
    const todayInTimezone = new Date(nowInTimezone)
    todayInTimezone.setHours(0, 0, 0, 0)
    
    const isToday = selectedDateInTimezone.getTime() === todayInTimezone.getTime()
    
    if (!isToday) return false
    
    // Check if current time is after business hours
    const currentMinutes = nowInTimezone.getHours() * 60 + nowInTimezone.getMinutes()
    const endMinutes = parseTime(dayHours.end)
    
    return currentMinutes >= endMinutes
  }

  const handleDateClick = (day: number) => {
    if (isPastDate(day) || isClosedDay(day) || isBeyondBookingWindow(day) || hasNoAvailableSlots(day)) return
    const newDate = new Date(viewYear, normalizedMonth, day)
    onDateSelect(newDate)
  }

  const canGoBack = currentMonthOffset > 0
  const canGoForward = () => {
    const firstDayOfNextMonth = new Date(viewYear, normalizedMonth + 1, 1)
    return firstDayOfNextMonth <= maxBookingDate
  }

  const handlePrevMonth = () => {
    if (canGoBack) {
      setCurrentMonthOffset(currentMonthOffset - 1)
    }
  }

  const handleNextMonth = () => {
    if (canGoForward()) {
      setCurrentMonthOffset(currentMonthOffset + 1)
    }
  }

  const renderDays = () => {
    const days = []
    
    // Empty cells for days before the month starts
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-8 w-8 sm:h-10 sm:w-10" />)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isDisabled = isPastDate(day) || isClosedDay(day) || isBeyondBookingWindow(day) || hasNoAvailableSlots(day)
      const isTodayDate = isToday(day)
      const isSelectedDate = isSelected(day)

      days.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          disabled={isDisabled}
          type="button"
          className={cx(
            'flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center text-xs sm:text-sm transition-all',
            {
              'cursor-not-allowed text-mid-grey opacity-40': isDisabled,
              'font-semibold': isTodayDate,
              'rounded-full bg-dark-grey text-white': isSelectedDate,
              'text-dark-grey hover:rounded-full hover:border hover:border-dark-grey': !isDisabled && !isSelectedDate,
            }
          )}
        >
          {day}
        </button>
      )
    }

    return days
  }

  return (
    <div className="w-full border border-mid-grey bg-white">
      {/* Header */}
      <div className="border-b border-mid-grey px-3 sm:px-4 pb-2 pt-3 sm:pt-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevMonth}
            disabled={!canGoBack}
            className={cx(
              'flex h-8 w-8 items-center justify-center transition-all',
              canGoBack ? 'text-dark-grey hover:opacity-70' : 'invisible'
            )}
          >
            {(BsChevronLeft as any)({ size: 20 })}
          </button>
          <h3 className="text-caption-caps text-center text-dark-grey">
            {monthNames[normalizedMonth]} {viewYear}
          </h3>
          <button
            type="button"
            onClick={handleNextMonth}
            disabled={!canGoForward()}
            className={cx(
              'flex h-8 w-8 items-center justify-center transition-all',
              canGoForward() ? 'text-dark-grey hover:opacity-70' : 'invisible'
            )}
          >
            {(BsChevronRight as any)({ size: 20 })}
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-3 sm:p-4">
        {/* Day Names */}
        <div className="mb-2 grid grid-cols-7 gap-1">
          {dayNames.map((day) => (
            <div key={day} className="text-caption-caps flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center text-mid-grey">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1">{renderDays()}</div>
      </div>
    </div>
  )
}

export default CustomCalendar
