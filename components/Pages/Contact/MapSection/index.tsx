import { FC } from 'react'
import { Container } from '~/components/General/Container'
import Map from '~/components/General/Map'
import SectionTitleBlock from '~/components/Pages/CategoryTemplate/SectionTitleBlock'

const MapSection: FC = () => {
  const placeId = process.env.NEXT_PUBLIC_PLACEID
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

  if (!placeId || !apiKey) return null

  return (
    <section className="border-t border-mid-grey">
      <Container className="py-[80px]">
        <div className="mx-auto flex w-full max-w-[1132px] flex-col md:flex-row justify-between gap-y-8 md:gap-x-[100px]">
          <SectionTitleBlock
            subheading="Visit us"
            title="Our Location"
            description="Find us at our location or get directions to visit our facility."
          />
          <div className="w-full max-w-[688px]">
            <Map
              placeId={placeId}
              apiKey={apiKey}
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default MapSection
