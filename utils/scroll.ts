export const scrollToCalendarBooking = (hasServiceSelected: boolean) => {
  setTimeout(() => {
    if (hasServiceSelected) {
      const detailsSection = document.querySelector('[data-booking-section="details"]')
      if (detailsSection) {
        detailsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      const calendarSection = document.getElementById('calendar-booking')
      if (calendarSection) {
        calendarSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }, 100)
}

export const smoothScrollToElement = (
  element: HTMLElement | null,
  extraOffset: number = 0,
  delay: number = 100,
) => {
  if (!element) return

  setTimeout(() => {
    const rect = element.getBoundingClientRect()
    const offset = rect.bottom - window.innerHeight + 60 + extraOffset
    window.scrollBy({ top: offset, behavior: 'smooth' })
  }, delay)
}
