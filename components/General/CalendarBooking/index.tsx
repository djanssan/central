import cx from 'classnames'
import { FC, useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import SectionTitleBlock from '~/components/Pages/CategoryTemplate/SectionTitleBlock'
import { services } from '~/config/business'
import { smoothScrollToElement } from '~/utils/scroll'
import CustomCalendar from './CustomCalendar'

interface CalendarBookingProps {
  preSelectedService?: string | null
  onServiceCleared?: () => void
}

const CalendarBooking: FC<CalendarBookingProps> = ({ preSelectedService, onServiceCleared }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedService, setSelectedService] = useState<string>('')
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState<'morning' | 'afternoon' | 'evening' | null>(
    null,
  )

  const timeSlotRef = useRef<HTMLDivElement>(null)
  const serviceRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const submitRef = useRef<HTMLDivElement>(null)
  const confirmationRef = useRef<HTMLDivElement>(null)
  const isPreSelectedRef = useRef<boolean>(false)

  const parseBusinessHours = () => {
    const hoursString = process.env.NEXT_PUBLIC_BUSINESS_DISPLAY_HOURS || ''
    const days = hoursString.split(';').map((d) => d.trim())
    const hoursMap: Record<number, { open: boolean; start?: string; end?: string }> = {}

    days.forEach((day) => {
      const colonIndex = day.indexOf(':')
      if (colonIndex === -1) return

      const dayName = day.substring(0, colonIndex).trim()
      const hours = day.substring(colonIndex + 1).trim()
      const dayIndex = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ].indexOf(dayName)

      if (dayIndex !== -1) {
        if (hours === 'Closed') {
          hoursMap[dayIndex] = { open: false }
        } else {
          const [start, end] = hours.split('-').map((h) => h.trim())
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

  const generateTimeSlots = (date: Date | null) => {
    if (!date) return []

    const businessHours = parseBusinessHours()
    const dayOfWeek = date.getDay()
    const dayHours = businessHours[dayOfWeek]

    if (!dayHours || !dayHours.open || !dayHours.start || !dayHours.end) return []

    const startMinutes = parseTime(dayHours.start)
    const endMinutes = parseTime(dayHours.end)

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
    const currentMinutes = isToday ? nowInTimezone.getHours() * 60 + nowInTimezone.getMinutes() : -1

    const slots: string[] = []
    for (let minutes = startMinutes; minutes < endMinutes; minutes += 30) {
      // Skip past time slots if the selected date is today
      if (isToday && minutes <= currentMinutes) {
        continue
      }

      const hour = Math.floor(minutes / 60)
      const minute = minutes % 60
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
      const period = hour >= 12 ? 'PM' : 'AM'
      const formattedMinute = minute === 0 ? '00' : minute < 10 ? `0${minute}` : minute
      slots.push(`${displayHour}:${formattedMinute} ${period}`)
    }
    return slots
  }

  const getTimePeriod = (timeSlot: string): 'morning' | 'afternoon' | 'evening' => {
    const hour = parseTime(timeSlot) / 60
    if (hour < 12) return 'morning'
    if (hour < 17) return 'afternoon'
    return 'evening'
  }

  const allTimeSlots = generateTimeSlots(selectedDate)
  const timeSlots = selectedPeriod
    ? allTimeSlots.filter((slot) => getTimePeriod(slot) === selectedPeriod)
    : []

  const availablePeriods = {
    morning: allTimeSlots.some((slot) => getTimePeriod(slot) === 'morning'),
    afternoon: allTimeSlots.some((slot) => getTimePeriod(slot) === 'afternoon'),
    evening: allTimeSlots.some((slot) => getTimePeriod(slot) === 'evening'),
  }

  useEffect(() => {
    if (selectedDate && timeSlotRef.current) {
      smoothScrollToElement(timeSlotRef.current)
    }
  }, [selectedDate])

  useEffect(() => {
    if (selectedDate) {
      setSelectedPeriod(null)
      setSelectedTime(null)
    }
  }, [selectedDate])

  useEffect(() => {
    if (selectedPeriod && timeSlotRef.current) {
      smoothScrollToElement(timeSlotRef.current)
    }
  }, [selectedPeriod])

  useEffect(() => {
    if (selectedTime && serviceRef.current) {
      const extraScroll = isPreSelectedRef.current ? 140 : 0
      smoothScrollToElement(serviceRef.current, extraScroll)
    }
  }, [selectedTime])

  useEffect(() => {
    if (
      selectedService &&
      selectedDate &&
      selectedTime &&
      detailsRef.current &&
      !isPreSelectedRef.current
    ) {
      smoothScrollToElement(detailsRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedService])

  useEffect(() => {
    if (name && mobile && submitRef.current) {
      smoothScrollToElement(submitRef.current)
    }
  }, [name, mobile])

  useEffect(() => {
    if (isSubmitted && confirmationRef.current) {
      setTimeout(() => {
        confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 100)
    }
  }, [isSubmitted])

  useEffect(() => {
    if (preSelectedService && !isSubmitted) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      setSelectedDate(today)
      setSelectedService(preSelectedService)
      isPreSelectedRef.current = true
    }
  }, [preSelectedService, isSubmitted])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedDate && selectedTime && selectedService && name && mobile) {
      // Handle booking submission here
      console.log({ selectedDate, selectedTime, selectedService, name, mobile })
      setIsSubmitted(true)
    }
  }

  const resetForm = () => {
    setIsClosing(true)
    setTimeout(() => {
      setSelectedDate(null)
      setSelectedTime(null)
      setSelectedPeriod(null)
      setSelectedService('')
      setName('')
      setMobile('')
      setIsSubmitted(false)
      isPreSelectedRef.current = false
      onServiceCleared?.()
      setTimeout(() => {
        setIsClosing(false)
      }, 50)
    }, 700)
  }

  return (
    <section
      ref={ref}
      id="calendar-booking"
      className={cx(
        'border-t border-mid-grey w-full transition-[opacity,transform] duration-[500ms]',
        {
          'opacity-0 translate-y-8': !inView,
        },
      )}
    >
      <Container className="py-12 md:py-16 lg:py-[80px] w-full">
        <div className="mx-auto flex w-full max-w-[1132px] flex-col lg:flex-row justify-between gap-8 lg:gap-x-[100px]">
          <SectionTitleBlock
            subheading="Book an appointment"
            title="Calendar Booking"
            description="Select your preferred date and time for a consultation with our team."
          />

          {!isSubmitted ? (
            <form
              onSubmit={handleSubmit}
              className={cx('w-full max-w-[688px] transition-opacity duration-700 ease-in-out', {
                'opacity-0': isClosing,
              })}
            >
              {/* Calendar Section */}
              <div
                className="mb-8 w-full transition-[opacity,max-height] duration-700 ease-in-out overflow-hidden"
                style={{
                  maxHeight: isClosing ? '0' : '2000px',
                  opacity: isClosing ? 0 : 1,
                }}
              >
                <h3 className="text-caption-caps mb-4 text-mid-grey">SELECT DATE</h3>
                <CustomCalendar
                  selectedDate={selectedDate}
                  onDateSelect={(date) => {
                    setSelectedDate(date)
                    setSelectedTime(null)
                  }}
                />
              </div>

              {/* Time Period Selection */}
              {selectedDate && (
                <div
                  ref={timeSlotRef}
                  className="mb-8 w-full transition-[opacity,max-height] duration-700 ease-in-out overflow-hidden"
                  style={{
                    maxHeight: isClosing ? '0' : '2000px',
                    opacity: isClosing ? 0 : 1,
                  }}
                >
                  <h3 className="text-caption-caps mb-4 text-mid-grey">SELECT TIME PERIOD</h3>
                  <div className="grid grid-cols-3 gap-3 w-full mb-6">
                    {availablePeriods.morning && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPeriod('morning')
                          setSelectedTime(null)
                        }}
                        className={cx(
                          'h-9 rounded-full border transition-all',
                          selectedPeriod === 'morning'
                            ? 'border-dark-grey bg-dark-grey text-white'
                            : 'border-mid-grey text-dark-grey hover:border-dark-grey',
                        )}
                      >
                        Morning
                      </button>
                    )}
                    {availablePeriods.afternoon && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPeriod('afternoon')
                          setSelectedTime(null)
                        }}
                        className={cx(
                          'h-9 rounded-full border transition-all',
                          selectedPeriod === 'afternoon'
                            ? 'border-dark-grey bg-dark-grey text-white'
                            : 'border-mid-grey text-dark-grey hover:border-dark-grey',
                        )}
                      >
                        Afternoon
                      </button>
                    )}
                    {availablePeriods.evening && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPeriod('evening')
                          setSelectedTime(null)
                        }}
                        className={cx(
                          'h-9 rounded-full border transition-all',
                          selectedPeriod === 'evening'
                            ? 'border-dark-grey bg-dark-grey text-white'
                            : 'border-mid-grey text-dark-grey hover:border-dark-grey',
                        )}
                      >
                        Evening
                      </button>
                    )}
                  </div>

                  {/* Time Slots Section */}
                  {selectedPeriod && timeSlots.length > 0 && (
                    <>
                      <h3 className="text-caption-caps mb-4 text-mid-grey">SELECT TIME</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={cx(
                              'h-9 rounded-full border transition-all',
                              selectedTime === time
                                ? 'border-dark-grey bg-dark-grey text-white'
                                : 'border-mid-grey text-dark-grey hover:border-dark-grey',
                            )}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Service Selection */}
              {selectedTime && (
                <div
                  ref={serviceRef}
                  className="mb-8 w-full transition-[opacity,max-height] duration-700 ease-in-out overflow-hidden"
                  style={{
                    maxHeight: isClosing ? '0' : '2000px',
                    opacity: isClosing ? 0 : 1,
                  }}
                >
                  <h3 className="text-caption-caps mb-4 text-mid-grey">SELECT SERVICE</h3>
                  <div className="grid grid-cols-1 gap-3 w-full">
                    {services.map((service) => (
                      <button
                        key={service.slug}
                        type="button"
                        onClick={() => {
                          setSelectedService(service.slug)
                          isPreSelectedRef.current = false
                        }}
                        className={cx(
                          'h-9 rounded-full border transition-all text-left px-4',
                          selectedService === service.slug
                            ? 'border-dark-grey bg-dark-grey text-white'
                            : 'border-mid-grey text-dark-grey hover:border-dark-grey',
                        )}
                      >
                        {service.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Details Section */}
              {selectedDate && selectedTime && selectedService && (
                <div
                  ref={detailsRef}
                  data-booking-section="details"
                  className="mb-8 w-full transition-[opacity,max-height] duration-700 ease-in-out overflow-hidden"
                  style={{
                    maxHeight: isClosing ? '0' : '2000px',
                    opacity: isClosing ? 0 : 1,
                  }}
                >
                  <h3 className="text-caption-caps mb-4 text-mid-grey">YOUR DETAILS</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
                    <label className="flex flex-col gap-y-2 w-full">
                      <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="h-[36px] w-full border-b border-b-mid-grey bg-transparent placeholder:text-black"
                      />
                    </label>
                    <label className="flex flex-col gap-y-2 w-full">
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                        className="h-[36px] w-full border-b border-b-mid-grey bg-transparent placeholder:text-black"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              {selectedDate && selectedTime && selectedService && name && mobile && (
                <div
                  ref={submitRef}
                  className="flex justify-end transition-[opacity,max-height] duration-700 ease-in-out overflow-hidden"
                  style={{
                    maxHeight: isClosing ? '0' : '200px',
                    opacity: isClosing ? 0 : 1,
                  }}
                >
                  <Button
                    variant="secondary"
                    type="submit"
                    className="h-12 px-10 text-base"
                  >
                    Book
                  </Button>
                </div>
              )}
            </form>
          ) : (
            <div
              ref={confirmationRef}
              className={cx('flex w-full max-w-[688px] flex-col gap-y-4 transition-opacity duration-700 ease-in-out', {
                'opacity-0': isClosing,
              })}
            >
              <span className="text-[green]">Booking confirmed!</span>
              <p className="text-mid-grey">
                Your appointment for {services.find((s) => s.slug === selectedService)?.title} is
                scheduled for {selectedDate?.toLocaleDateString()} at {selectedTime}.
              </p>
              <div className="flex justify-end">
                <Button
                  variant="secondary"
                  onClick={resetForm}
                  className="w-auto"
                >
                  Book Another
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

export default CalendarBooking
