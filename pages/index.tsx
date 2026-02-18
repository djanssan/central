import { FC, useState } from 'react'
import CalendarBooking from '~/components/General/CalendarBooking'
import OurServices from '~/components/General/OurServices'
import AboutBarberProposal from '~/components/Pages/Home/AboutBarberProposal'
import GalleryWidget from '~/components/Pages/Home/GalleryWidget'
import ProductScrollSection from '~/components/Pages/Home/ProductScroll'
import { SEO } from '~/components/SEO'

const HomePage: FC = () => {
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null)

  const handleServiceClick = (slug: string) => {
    setSelectedServiceSlug(slug)
  }

  return (
    <>
      <SEO title="Home" />
      <div className="mx-auto w-full border-mid-grey 3xl:border-x">
        <ProductScrollSection />
        <OurServices
          onServiceClick={handleServiceClick}
          hasServiceSelected={!!selectedServiceSlug}
        />
        <CalendarBooking
          preSelectedService={selectedServiceSlug}
          onServiceCleared={() => setSelectedServiceSlug(null)}
        />
        <GalleryWidget />
        <AboutBarberProposal />
      </div>
    </>
  )
}

export default HomePage
