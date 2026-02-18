import { FC, useState } from 'react'
import CalendarBooking from '~/components/General/CalendarBooking'
import ArticleGrid from '~/components/Pages/Services/ArticleGrid'
import { SEO } from '~/components/SEO'

const ServicesPage: FC = () => {
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null)

  return (
    <>
      <SEO title="Services" />
      <ArticleGrid 
        onServiceClick={setSelectedServiceSlug}
        hasServiceSelected={!!selectedServiceSlug}
      />
      <CalendarBooking 
        preSelectedService={selectedServiceSlug}
        onServiceCleared={() => setSelectedServiceSlug(null)}
      />
    </>
  )
}

export default ServicesPage
