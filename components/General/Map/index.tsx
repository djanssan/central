import { FC } from 'react'
import cx from 'classnames'
import Button from '~/components/General/Button'

interface MapProps {
  placeId: string
  apiKey: string
  className?: string
}

const Map: FC<MapProps> = ({ placeId, apiKey, className }) => {
  const handleGetDirections = () => {
    if (placeId) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('place_id:' + placeId)}&query_place_id=${placeId}`, '_blank')
    }
  }

  return (
    <div className={cx(className)}>
      <span className="text-caption-caps mb-4 block">Location</span>
      <div className="relative h-[300px] w-full overflow-hidden rounded-lg border border-extra-light-grey mb-4">
        <iframe
          src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=place_id:${placeId}`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex gap-x-2">
        <Button variant="secondary" onClick={handleGetDirections}>
          Get directions
        </Button>
      </div>
    </div>
  )
}

export default Map
