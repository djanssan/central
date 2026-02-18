import cx from 'classnames'
import { FC } from 'react'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import CheckIcon from '~/public/img/icons/check.svg'

interface PackageFeature {
  text: string
  included: boolean
  note?: string
}

interface Package {
  name: string
  originalPrice: number
  discountedPrice: number
  features: PackageFeature[]
  isPopular?: boolean
}

const packages: Package[] = [
  {
    name: 'Basic',
    originalPrice: 1000,
    discountedPrice: 499,
    features: [
      { text: 'This website with minimal changes', included: true },
      { text: 'Home page', included: true },
      { text: 'Services page with all services', included: true },
      { text: 'Gallery page', included: true },
      { text: 'Contact form', included: true },
      { text: 'Mobile responsive design', included: true },
      {
        text: 'Domain name of your choice',
        included: true,
        note: 'Domain costs ~$49/year (e.g. backyardbarber.shop)',
      },
      { text: 'Website deployment', included: true },
      { text: '3 months free hosting', included: true, note: 'SAVE OVER $30 value' },
      { text: 'Calendar booking system', included: false },
      { text: 'Company email address', included: false },
      { text: 'Team page', included: false },
    ],
  },
  {
    name: 'Optimal',
    originalPrice: 2500,
    discountedPrice: 999,
    isPopular: true,
    features: [
      { text: 'Everything in Basic package', included: true },
      { text: 'Calendar booking system', included: true },
      { text: 'Email notifications', included: true },
      { text: 'SMS notifications (optional)', included: true, note: '$0.49 per SMS' },
      { text: 'Company email address', included: true },
      { text: 'Team page', included: true },
      { text: '6 months free hosting', included: true, note: 'SAVE OVER $60 value' },
      { text: 'Priority support', included: true },
      { text: 'Complete redesign', included: false },
      { text: 'Free hosting for life', included: false },
      { text: 'Free updates for a year', included: false },
    ],
  },
  {
    name: 'Premium',
    originalPrice: 4000,
    discountedPrice: 1499,
    features: [
      { text: 'Everything in Optimal package', included: true },
      { text: 'Complete redesign of the site', included: true },
      { text: 'Admin portal to view appointments (web & mobile)', included: true },
      { text: 'Reviews system', included: true },
      { text: 'Free hosting for life', included: true, note: 'SAVE OVER $120/year' },
      { text: 'Free company emails for a year', included: true },
      { text: 'Free updates for a year', included: true },
      { text: 'Advanced analytics integration', included: true },
      { text: 'SEO optimisation', included: true },
      { text: 'Custom features & integrations', included: true },
      { text: 'Dedicated support', included: true },
      { text: 'Training session included', included: true },
    ],
  },
]

const PricingPlans: FC = () => {
  return (
    <section className="border-t border-mid-grey bg-extra-light-grey">
      <Container className="py-[120px]">
        <div className="mb-12 text-center">
          <small className="text-caption-caps text-dark-grey">PACKAGES</small>
          <h2 className="text-display-l mt-4">Pick What Suits You Best</h2>
          <p className="mt-4 text-mid-grey">Pay only for what you need</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={cx(
                'relative flex flex-col rounded-lg border bg-white p-8',
                pkg.isPopular ? 'border-dark-grey' : 'border-mid-grey',
              )}
            >
              {pkg.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-dark-grey px-4 py-1 text-caption-caps text-white">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-subheading mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-x-2">
                  <span className="text-display-m">${pkg.discountedPrice}</span>
                  <span className="text-mid-grey line-through">${pkg.originalPrice}</span>
                </div>
                <p className="mt-2 text-caption-caps text-[green]">
                  SAVE OVER ${pkg.originalPrice - pkg.discountedPrice - 1}
                </p>
              </div>

              <div className="mb-6 flex-grow space-y-4">
                {pkg.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-x-3"
                  >
                    <div
                      className={cx(
                        'mt-0.5 h-5 w-5 flex-shrink-0 rounded-full flex items-center justify-center',
                        feature.included ? 'bg-dark-grey' : 'bg-extra-light-grey',
                      )}
                    >
                      {feature.included && <CheckIcon className="h-3 w-3 text-white" />}
                    </div>
                    <div className="flex-1">
                      <span
                        className={cx(
                          feature.included ? 'text-dark-grey' : 'text-mid-grey line-through',
                        )}
                      >
                        {feature.text}
                      </span>
                      {feature.note && (
                        <span className="ml-1 text-caption-caps text-mid-grey">*</span>
                      )}
                      {feature.note && (
                        <p className="mt-1 text-caption-caps text-mid-grey">* {feature.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="secondary"
                className="w-full"
                onClick={() => {
                  document.getElementById('journey-to-launch')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-caption-caps text-mid-grey">
            * Domain costs approximately $49/year (many options available like backyardbarber.shop,
            backyardbarbershop.com)
          </p>
          <p className="text-caption-caps text-mid-grey mt-2">
            * Hosting typically costs $10/month
          </p>
          <p className="text-caption-caps text-mid-grey mt-2">
            * SMS notifications require $0.49 per message sent
          </p>
        </div>
      </Container>
    </section>
  )
}

export default PricingPlans
