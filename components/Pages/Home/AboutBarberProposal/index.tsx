import cx from 'classnames'
import { FC } from 'react'
import { useInView } from 'react-intersection-observer'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import { PageLink } from '~/components/General/PageLink'
import { SitePages } from '~/types/pages'

const AboutBarberProposal: FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section
      ref={ref}
      className={cx('border-t border-mid-grey w-full transition-[opacity,transform] duration-[500ms]', {
        'opacity-0 translate-y-8': !inView,
      })}
    >
      <Container className="py-12 md:py-20 lg:py-[120px] w-full">
        <div className="mx-auto flex w-full max-w-[800px] flex-col items-center text-center gap-y-4 md:gap-y-6">
          <small className="text-caption-caps text-dark-grey">WHAT WE DO</small>
          <h2 className="text-3xl md:text-4xl lg:text-display-l">
            Rome wasn't built in a day, but this website was.
          </h2>
          <p className="text-base md:text-lg lg:text-subheading text-mid-grey">
            We have made this for your business. If you need any changes, we can customise it to fit
            your needs perfectly.
          </p>
          <p className="text-sm md:text-base">
            Why did we do it? Because we saw the potential and thought you'd love it.
          </p>
          <PageLink href={SitePages.Proposal}>
            <Button variant="secondary" className="h-10 px-6 md:h-12 md:px-10 md:text-base">
              Get This Website
            </Button>
          </PageLink>
        </div>
      </Container>
    </section>
  )
}

export default AboutBarberProposal
