import cx from 'classnames'
import { FC } from 'react'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import { PageLink } from '~/components/General/PageLink'
import { placeholderProductCards } from '~/components/Pages/Home/ProductScroll/presets'
import { ScrollSectionProps } from '~/components/Pages/Home/ProductScroll/types'
import useIsVisible from '~/hooks/useIsVisible'

const ProductsBar: FC<ScrollSectionProps> = ({ progress }) => {
  const isVisible = useIsVisible(500)
  const hasAdvancedServices = process.env.NEXT_PUBLIC_ADVANCED_SERVICES === 'TRUE'

  return (
    <Container className="bottom-6 md:bottom-10 z-10 flex xxs:absolute md:right-0 md:justify-end right-0 justify-end w-full">
      <div
        className={cx(
          'grid grid-cols-3 gap-x-2.5 gap-y-2 transition-opacity duration-1500 md:mb-2 w-full md:w-auto',
          {
            'opacity-0': !isVisible,
          },
        )}
        style={{
          transform: `translateX(-${100 * progress * 5}%)`,
        }}
      >
        {placeholderProductCards.map(({ label, image }, i) => {
          const cardContent = (
            <article
              className={cx(
                'relative flex h-10 w-[126px] cursor-pointer items-end justify-center rounded-lg border border-white bg-white/20 py-2.5 text-center backdrop-blur-[6px] [transition:background-color_0.15s_ease,opacity_1.5s_ease,transform_0.15s_ease] hover:scale-105 hover:bg-white/40',
                {
                  'opacity-0': !isVisible,
                },
              )}
              style={{
                transitionDelay: `${(i + 1) * 0.5}s`,
              }}
            >
              <span className="relative z-10 block text-xs font-light text-white">{label}</span>
            </article>
          )

          return (
            <PageLink
              key={label}
              href="/services"
              className="hidden md:block"
            >
              {cardContent}
            </PageLink>
          )
        })}
        <div className="col-span-3 flex items-center justify-end">
          <PageLink href="/services">
            <Button variant="whiter">See all services</Button>
          </PageLink>
        </div>
      </div>
    </Container>
  )
}

export default ProductsBar
