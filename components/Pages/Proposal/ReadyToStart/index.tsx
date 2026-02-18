import { FC } from 'react'
import { Container } from '~/components/General/Container'

const ReadyToStart: FC = () => {
  return (
    <section className="border-t border-mid-grey">
      <Container className="py-[120px]">
        <div className="mx-auto max-w-[900px]">
          <div className="rounded-lg bg-extra-light-grey p-8 text-center">
            <p className="text-subheading mb-4">Ready to get started?</p>
            <p className="text-mid-grey mb-6">
              Text or email us today to begin your journey. Your customised website will be live in
              under 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`sms:${process.env.NEXT_PUBLIC_LANCASTER_MOBILE}`}
                className="rounded-full bg-dark-grey px-8 py-3 text-white hover:bg-opacity-90 transition-colors"
              >
                Send SMS
              </a>
              <a
                href={`mailto:${process.env.NEXT_PUBLIC_LANCASTER_EMAIL}`}
                className="rounded-full border border-dark-grey px-8 py-3 text-dark-grey hover:bg-dark-grey hover:text-white transition-colors"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ReadyToStart
