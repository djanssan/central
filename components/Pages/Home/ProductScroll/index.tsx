import cx from 'classnames'
import { FC, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { Container } from '~/components/General/Container'
import BackgroundImages from '~/components/Pages/Home/ProductScroll/BackgroundImages'
import DetailsBox from '~/components/Pages/Home/ProductScroll/DetailsBox'
import ProductsBar from '~/components/Pages/Home/ProductScroll/ProductsBar'
import { useNavbarContext } from '~/context/NavbarContext'

const ProductScrollSection: FC = () => {
  const { ref: bottomRef, entry } = useInView({ threshold: 0, rootMargin: '-80px 0px 0px 0px' })
  const { setIsOurServicesInView } = useNavbarContext()

  useEffect(() => {
    if (entry) {
      const shouldInvert = entry.boundingClientRect.top <= 80
      setIsOurServicesInView(shouldInvert)
    }
  }, [entry, setIsOurServicesInView])

  const { ref: fadeRef, inView: fadeInView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section ref={fadeRef} className={cx('relative mx-auto w-full text-white overflow-hidden transition-[opacity] duration-[500ms] h-[90lvh] md:h-[100lvh] min-h-[600px]', {
      'opacity-0': !fadeInView,
    })}>
      <div className="min-h-[90lvh] md:min-h-[100lvh] [transform:translateZ(0)] h-[90lvh] md:h-[100lvh]">
        <div className="flex h-[90lvh] md:h-[100lvh]">
          <BackgroundImages progress={0} />
          <div className="relative mx-auto aspect-video w-full overflow-hidden h-[90lvh] md:h-[100lvh] min-h-[600px]">
            <div className="flex w-full h-full">
              <div className="w-full h-full">
                <Container className="flex flex-col items-center justify-center py-8 md:py-20 h-full min-h-[600px]">
                  <DetailsBox progress={0} />
                </Container>
                <ProductsBar progress={0} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div ref={bottomRef} className="absolute bottom-0 left-0 h-px w-full" />
    </section>
  )
}

export default ProductScrollSection
