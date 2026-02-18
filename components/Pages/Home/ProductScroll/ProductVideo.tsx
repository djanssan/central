import cx from 'classnames'
import { FC } from 'react'
import SeekingVideoPlayer from '~/components/Pages/CategoryTemplate/SeekingVideoPlayer'
import { ScrollSectionProps } from '~/components/Pages/Home/ProductScroll/types'
import useIsVisible from '~/hooks/useIsVisible'
import useLinearInterpolation from '~/hooks/useLinearInterpolation'

const ProductVideo: FC<ScrollSectionProps> = ({ progress }) => {
  const isVisible = useIsVisible()

  // Calculate the translateX value based on the progress
  const startTransformRange = 0.5
  const endTransformRange = 0.8
  const startTransformValue = 0
  const endTransformValue = 500

  const transformValue = useLinearInterpolation(
    startTransformRange,
    endTransformRange,
    progress,
    startTransformValue,
    endTransformValue
  )

  const startVideoProgressRange = 0
  const endVideoProgressRange = 0.8
  const startVideoProgressValue = 0
  const endVideoProgressValue = 1

  const videoProgressValue = useLinearInterpolation(
    startVideoProgressRange,
    endVideoProgressRange,
    progress,
    startVideoProgressValue,
    endVideoProgressValue
  )

  // useEffect(() => {
  //   if (duration && (progress > prevProgress + 0.05 || progress < prevProgress - 0.05)) {
  //     prevProgress = videoProgressValue
  //     // const newProgress = progress * duration

  //     // Prevent going backward in time when scrolling down
  //     // if (newProgress > ref.current.getCurrentTime() && isScrollingDown) {
  //     videoRef.current?.seekTo(videoProgressValue * duration)
  //     // } else if (newProgress < ref.current.getCurrentTime() && !isScrollingDown) {
  //     //   ref.current?.seekTo(progress * duration)
  //     // }
  //   }
  // }, [duration, videoProgressValue, prevProgress])

  // useEffect(() => {
  //   setIsMounted(true)
  // }, [])

  return (
    <div
      className={cx(
        'pointer-events-none absolute left-0 top-0 z-10 flex h-svh min-h-[720px] w-full items-center justify-center'
      )}
      style={{
        transform: `translateX(-${transformValue}px)`,
      }}
    >
      <SeekingVideoPlayer
        duration={videoProgressValue}
        src="/img/home/glow-serum/product.mp4"
        className={cx('h-[639px] w-[479px] transition-[opacity,transform] delay-300 duration-1500', {
          'translate-y-2 opacity-0': !isVisible,
        })}
        // className="scroll-playback-video absolute left-1/2 top-1/2 aspect-video min-h-full min-w-full -translate-x-1/2 -translate-y-1/2"
      />
      {/* <OptimisedImage
        src="/img/home/glow-serum/product.png"
        alt="Product"
        className={cx('h-[639px] w-[479px] transition-[opacity,transform] delay-300 duration-1500', {
          'translate-y-2 opacity-0': !isVisible,
        })}
      /> */}
    </div>
  )
}

export default ProductVideo
