import cx from 'classnames'
import { FC } from 'react'
import { useInView } from 'react-intersection-observer'
import { Container } from '~/components/General/Container'
import ServicesCard from '~/components/General/ServicesCard'
import { servicesArticlePlaceholders } from '~/components/Pages/Services/presets'

interface OurServicesProps {
  onServiceClick?: (slug: string) => void
  hasServiceSelected?: boolean
}

const OurServices: FC<OurServicesProps> = ({ onServiceClick, hasServiceSelected }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section
      ref={ref}
      className={cx(
        'bg-white border-t border-mid-grey transition-[opacity,transform] duration-[500ms]',
        {
          'opacity-0 translate-y-8': !inView,
        },
      )}
    >
      <Container className="py-12 md:py-20 lg:py-[120px] w-full">
        <h2 className="text-subheading mb-4 sm:mb-6 w-full">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 auto-rows-fr w-full">
          {servicesArticlePlaceholders.map((article) => (
            <ServicesCard
              key={article.title}
              article={article}
              onServiceClick={onServiceClick}
              hasServiceSelected={hasServiceSelected}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default OurServices
