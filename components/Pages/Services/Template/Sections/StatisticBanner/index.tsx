import { FC } from 'react'
import { Parallax } from 'react-scroll-parallax'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'

const StatisticBanner: FC = () => {
  return (
    <section className="relative overflow-hidden">
      <Parallax
        translateY={[0, -40]}
        className="absolute inset-0"
      >
        <OptimisedImage
          src="/img/research/template/statistic-background.jpg"
          alt=""
          layout="cover"
          className="top-1/2 w-full -translate-y-1/2"
        />
      </Parallax>
      <Container className="flex h-[410px] items-center justify-center">
        <p className="text-subheading max-w-[653px] text-center text-white">
          Did you know that up to 95% of serotonin – aka the happy hormone – is manufactured in the gut with the help of
          key microbes? In other words, happiness is intrinsically linked to the health of your gut microbiome.
        </p>
      </Container>
    </section>
  )
}

export default StatisticBanner
