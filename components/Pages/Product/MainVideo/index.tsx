import cx from 'classnames'
import { FC } from 'react'

interface MainVideoProps {
  src: string
  tags: string[]
}

const MainVideo: FC<MainVideoProps> = ({ src, tags }) => (
  <div
    className={cx(
      'inline-flex flex-grow justify-center pb-6 lg:sticky lg:top-0 lg:z-10 lg:h-max lg:pb-[120px] lg:pt-[95px]',
      {
        'pt-20': !tags.includes('powder'),
        'h-[460px] overflow-hidden': tags.includes('powder'),
      }
    )}
  >
    <video
      src={src}
      className={cx('h-full w-full max-w-[400px]', {
        'min-h-[600px] -translate-y-16 lg:min-h-[unset] lg:translate-y-0': tags.includes('powder'),
      })}
      autoPlay
      loop
      playsInline
      muted
    />
  </div>
)

export default MainVideo
