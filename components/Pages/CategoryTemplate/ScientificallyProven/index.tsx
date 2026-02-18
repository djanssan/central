import { FC } from 'react'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'

const ScientificallyProven: FC = () => {
  return (
    <section className="relative h-[720px] overflow-hidden">
      <OptimisedImage
        src="/img/category/scientifically-proven/background.jpg"
        alt="Scientifically Proven"
        layout="cover"
        className="pointer-events-none left-0 top-0 h-full w-full xxs:absolute"
      />
      <Container className="flex h-full items-center justify-center py-[120px]">
        <header className="flex w-full max-w-[680px] flex-col items-center gap-y-6 text-center text-white">
          <small className="text-caption-caps">Rebalance your skin microbiome</small>
          <div className="z w-full max-w-[533px] rounded-[72px] border border-white p-[30px] [background:linear-gradient(91deg,rgba(255,255,255,0.20)11.43%,rgba(255,255,255,0.00)83.33%)]">
            <h2 className="text-display-m">Scientifically proven</h2>
          </div>
          <p className="max-w-[463px]">
            Our carefully selected ingredients harmonise with your skin's innate defences: the skin barrier and
            microbiome. Every component is chosen by microbiome scientists for its distinct ability to amplify the
            skin's microbiome and strengthen the skin barrier. In this balanced, nourished state, the skin has what it
            needs to function, feel and look its best.
          </p>
          <Button>Read More</Button>
        </header>
      </Container>
    </section>
  )
}

export default ScientificallyProven
