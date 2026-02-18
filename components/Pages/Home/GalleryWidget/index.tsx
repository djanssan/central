import cx from 'classnames'
import { FC, useEffect, useState } from 'react'
import Marquee from 'react-fast-marquee'
import { useInView } from 'react-intersection-observer'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import { PageLink } from '~/components/General/PageLink'
import { SitePages } from '~/types/pages'

const imageCount = Number(process.env.NEXT_PUBLIC_GALLERY_IMAGE_COUNT) || 18
const halfCount = Math.ceil(imageCount / 2)

const topRowImages = Array.from({ length: halfCount }, (_, i) => `/img/_google/facebook${i + 1}.png`)
const bottomRowImages = Array.from({ length: imageCount - halfCount }, (_, i) => `/img/_google/facebook${i + halfCount + 1}.png`)

const GalleryWidget: FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [isLargeScreen, setIsLargeScreen] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024)
    }
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  return (
    <section
      ref={ref}
      className={cx(
        'overflow-hidden border-t border-mid-grey w-full transition-[opacity,transform] duration-[500ms]',
        {
          'opacity-0 translate-y-8': !inView,
        },
      )}
    >
      <Container className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-x-[30px] py-12 md:py-20 lg:py-[120px] lg:pr-0 w-full">
        <header className="flex w-full lg:max-w-[350px] lg:h-[488px] flex-col items-start justify-center gap-y-3 sm:gap-y-4 relative z-10 bg-white shrink-0">
          <small className="text-caption-caps text-mid-grey">OUR GALLERY</small>
          <h2 className="text-display-m">Look at our cuts</h2>
          <p className="text-sm sm:text-base">
            See the fresh cuts and styles our clients are rocking. Real cuts, real style, real
            confidence.
          </p>
          <PageLink href={SitePages.Gallery}>
            <Button variant="secondary">See Gallery</Button>
          </PageLink>
        </header>
        <div className="relative h-[300px] sm:h-[400px] lg:h-[488px] w-full lg:w-[1048px] pointer-events-none">
          <div className="absolute -left-[30px] top-0 bottom-0 w-[70px] bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none hidden lg:block" />
          <div className="absolute inset-0 flex flex-col justify-center gap-2 sm:gap-3 lg:gap-4">
            <Marquee
              speed={30}
              gradient={false}
              className="overflow-hidden"
            >
              {topRowImages.map((image, i) => (
                <div
                  key={i}
                  className="relative h-[140px] sm:h-[190px] lg:h-[236px] w-[190px] sm:w-[260px] lg:w-[320px] overflow-hidden rounded-lg mx-1.5 sm:mx-2"
                >
                  <OptimisedImage
                    src={image}
                    alt={`Gallery image ${i + 1}`}
                    layout="cover"
                    className="inset-0 h-full w-full absolute"
                  />
                </div>
              ))}
            </Marquee>
            <Marquee
              speed={30}
              gradient={false}
              className="overflow-hidden"
              style={{ paddingLeft: isLargeScreen ? '168px' : '0px' }}
            >
              {bottomRowImages.map((image, i) => (
                <div
                  key={`row2-${i}`}
                  className="relative h-[140px] sm:h-[190px] lg:h-[236px] w-[190px] sm:w-[260px] lg:w-[320px] overflow-hidden rounded-lg mx-1.5 sm:mx-2"
                >
                  <OptimisedImage
                    src={image}
                    alt={`Gallery image ${i + 8}`}
                    layout="cover"
                    className="inset-0 h-full w-full absolute"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default GalleryWidget
