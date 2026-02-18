import { FC, useEffect, useState } from 'react'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import { OutgoingLink } from '~/components/General/OutgoingLink'

const LancasterDigital: FC = () => {
  const [timeLeft, setTimeLeft] = useState<string>('')

  useEffect(() => {
    // NEXT_PUBLIC_OFFER_EXPIRY = date string YYYY-MM-DD (e.g. 2025-02-25), expiry at end of that day UTC
    const dateStr = process.env.NEXT_PUBLIC_OFFER_EXPIRY ?? ''
    const offerExpiryTimestamp = dateStr ? new Date(dateStr + 'T23:59:59Z').getTime() : 0

    const calculateTimeLeft = () => {
      const difference = offerExpiryTimestamp - Date.now()

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((difference / 1000 / 60) % 60)

        if (days > 0) {
          return `${days} day${days > 1 ? 's' : ''}, ${hours} hour${hours > 1 ? 's' : ''}`
        } else if (hours > 0) {
          return `${hours} hour${hours > 1 ? 's' : ''}, ${minutes} minute${minutes > 1 ? 's' : ''}`
        } else {
          return `${minutes} minute${minutes > 1 ? 's' : ''}`
        }
      }

      return 'Offer expired'
    }

    setTimeLeft(calculateTimeLeft())
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="border-t border-mid-grey">
      <Container className="py-[120px]">
        <div className="mx-auto flex w-full max-w-[800px] flex-col items-center text-center gap-y-6">
          <small className="text-caption-caps text-dark-grey">LANCASTER DIGITAL</small>
          <h2 className="text-display-l">You Can Have This Website</h2>
          <p className="text-subheading text-mid-grey">
            We built it for you, let us know if you want it.
          </p>
          {process.env.NEXT_PUBLIC_COMPETITOR_LINK && (
            <>
              <p className="text-mid-grey">Take a look at your competitor's website:</p>
              <OutgoingLink
                href={process.env.NEXT_PUBLIC_COMPETITOR_LINK}
                target="_blank"
              >
                <Button variant="secondary">Your Competitor</Button>
              </OutgoingLink>
            </>
          )}
          {process.env.NEXT_PUBLIC_LANCASTER_LINK && (
            <>
              <p className="text-mid-grey">
                Now take a look at ours, which we created in just 6 hours from scratch:
              </p>
              <OutgoingLink
                href={process.env.NEXT_PUBLIC_LANCASTER_LINK}
                target="_blank"
              >
                <Button variant="secondary">Visit Our Website</Button>
              </OutgoingLink>
            </>
          )}
          <p className="text-mid-grey">
            After a week, we will modify and propose this website to someone else.
          </p>
          {timeLeft && (
            <div className="inline-block rounded-full border border-dark-grey px-6 py-3">
              <span className="text-caption-caps text-dark-grey">OFFER ENDS IN: </span>
              <span className="font-semibold">{timeLeft}</span>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

export default LancasterDigital
