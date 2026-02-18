import cx from 'classnames'
import { FC, useRef, useState } from 'react'
import { Container } from '~/components/General/Container'
import { reviewsSliderSettings, userReviewContent } from '~/components/Pages/Product/UserReviews/presets'
import { SlickSlider } from '~/components/SlickSlider'

const UserReviews: FC = () => (
  <section className="border-t">
    <Container className="py-10 lg:py-[120px]">
      <h2 className="text-subheading mb-6">User Reviews</h2>
      <SlickSlider
        settings={reviewsSliderSettings}
        className="w-full lg:grid lg:min-h-[414px] lg:grid-cols-3 lg:gap-4"
      >
        {userReviewContent.map(({ video, handle, name, age }) => (
          <div
            key={`${handle}-${name}`}
            className="pr-2 lg:pr-0"
          >
            <ReviewVideo src={video} />
            <div className="text-caption-caps flex w-full justify-between gap-x-10">
              <span>{handle}</span>
              <span>
                {name}, {age}
              </span>
            </div>
          </div>
        ))}
      </SlickSlider>
    </Container>
  </section>
)

interface ReviewVideoProps {
  src: string
}

const ReviewVideo: FC<ReviewVideoProps> = ({ src }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlay = () => {
    setIsPlaying(true)
    videoRef.current?.play()
  }

  const handlePause = () => {
    setIsPlaying(false)
    videoRef.current?.pause()
  }

  return (
    <div
      onClick={isPlaying ? handlePause : handlePlay}
      className="relative mb-4 cursor-pointer"
    >
      <img
        src="/img/icons/play.svg"
        alt="Play"
        className={cx(
          'absolute top-1/2 left-1/2 h-[90px] w-[90px] -translate-x-1/2 -translate-y-1/2 transform transition-opacity',
          {
            'opacity-0': isPlaying,
          }
        )}
      />
      <video
        ref={videoRef}
        src={src}
        className="aspect-square h-full min-h-[207px] w-full object-cover lg:max-h-[405px] lg:min-h-[unset]"
      />
    </div>
  )
}

export default UserReviews
