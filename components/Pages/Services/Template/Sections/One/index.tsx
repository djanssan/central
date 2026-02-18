import { FC } from 'react'
import { Container } from '~/components/General/Container'
import SectionTitle from '~/components/Pages/Services/Template/Sections/SectionTitle'

const SectionOne: FC = () => {
  return (
    <section className="border-b">
      <Container className="pb-[200px] pt-[120px] lg:pl-24 lg:pr-[155px]">
        <div className="max-w-[1020px]">
          <SectionTitle sectionNumber={1}>The microbiome – the last undiscovered human organ.</SectionTitle>
        </div>
      </Container>
    </section>
  )
}

export default SectionOne
