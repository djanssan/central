import { motion, useInView } from 'framer-motion'
import { FC, useRef } from 'react'
import { Container } from '~/components/General/Container'

interface Step {
  number: number
  title: string
  description: string
  packageSpecific?: string[]
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Accept the Design',
    description:
      "Reach out to us via SMS or email. We'll give you a call back to schedule a 20-minute Zoom meeting where we can discuss any minor changes that need to be made.",
  },
  {
    number: 2,
    title: 'Discovery Call',
    description:
      "We hop on a Zoom call to walk through the website together, discuss your preferences, and note any adjustments you'd like to make.",
  },
  {
    number: 3,
    title: 'Make Adjustments',
    description:
      'We implement the changes discussed: updating services, swapping photos, adjusting colors, and refining the design to match your vision.',
  },
  {
    number: 4,
    title: 'Set Up Booking System',
    description:
      'Configure your calendar booking system with your services, availability, and notification preferences.',
    packageSpecific: ['Optimal', 'Premium'],
  },
  {
    number: 5,
    title: 'Review & Testing',
    description:
      "You'll get a preview link to test the website, check all functionality, and request any final tweaks before going live.",
  },
  {
    number: 6,
    title: 'Final Confirmation',
    description:
      "Once you're happy with everything, you give us the green light. We'll prepare for launch and set up your domain.",
  },
  {
    number: 7,
    title: 'Deployment & Management',
    description:
      'Your website goes live! We handle the deployment, ongoing hosting, security updates, and provide continued support based on your package.',
  },
]

const StepItem: FC<{ step: Step }> = ({ step }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div
      ref={ref}
      className="flex gap-x-6"
    >
      <motion.div
        className="flex-shrink-0"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-dark-grey text-white text-subheading">
          {step.number}
        </div>
      </motion.div>
      <motion.div
        className="flex-1 pt-1"
        initial={{ opacity: 0, x: -100 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        <div className="flex items-center gap-x-3 mb-2">
          <h3 className="text-subheading">{step.title}</h3>
          {step.packageSpecific && (
            <div className="flex gap-x-2">
              {step.packageSpecific.map((pkg) => (
                <span
                  key={pkg}
                  className="rounded-full bg-extra-light-grey px-3 py-1 text-caption-caps text-dark-grey"
                >
                  {pkg}
                </span>
              ))}
            </div>
          )}
        </div>
        <p className="text-mid-grey">{step.description}</p>
        {step.number === 1 && (
          <div className="mt-4 flex gap-3">
            <a
              href={`sms:${process.env.NEXT_PUBLIC_LANCASTER_MOBILE}`}
              className="rounded-full bg-dark-grey px-6 py-2 text-white hover:bg-opacity-90 transition-colors"
            >
              Send SMS
            </a>
            <a
              href={`mailto:${process.env.NEXT_PUBLIC_LANCASTER_EMAIL}`}
              className="rounded-full border border-dark-grey px-6 py-2 text-dark-grey hover:bg-dark-grey hover:text-white transition-colors"
            >
              Send Email
            </a>
          </div>
        )}
      </motion.div>
    </div>
  )
}

const NextSteps: FC = () => {
  return (
    <section id="journey-to-launch" className="border-t border-mid-grey">
      <Container className="py-[120px]">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-16 text-center">
            <small className="text-caption-caps text-dark-grey">WHAT HAPPENS NEXT</small>
            <h2 className="text-display-l mt-4">Your Journey to Launch</h2>
            <p className="mt-4 text-mid-grey">
              From acceptance to deployment in <span className="text-lg">7</span> simple steps
            </p>
            <div className="mt-6 inline-block rounded-full bg-dark-grey px-6 py-3 text-white">
              <span className="text-caption-caps">⚡ WEBSITE READY IN UNDER 24 HOURS</span>
            </div>
          </div>

          <div className="space-y-8">
            {steps.map((step) => (
              <StepItem
                key={step.number}
                step={step}
              />
            ))}
          </div>

          <div className="mt-16 rounded-lg bg-extra-light-grey p-8 text-center">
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

export default NextSteps
