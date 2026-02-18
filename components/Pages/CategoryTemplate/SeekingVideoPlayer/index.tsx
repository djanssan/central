import cx from 'classnames'
import { useCallback, useEffect, useRef, useState } from 'react'

interface SeekingVideoPlayerProps {
  src: string // The source of the video
  duration: number // Number between 0 and 1
  className?: string
}

const SEEK_TOLERANCE = 0.015 // Tolerance threshold as a percentage of video duration

const SeekingVideoPlayer: React.FC<SeekingVideoPlayerProps> = ({ src, duration, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoDuration, setVideoDuration] = useState(0)

  const seek = useCallback(() => {
    const videoElement = videoRef.current
    if (videoElement && videoDuration > 0) {
      const targetTime = videoDuration * duration
      const currentTime = videoElement.currentTime
      const diff = Math.abs(targetTime - currentTime)

      // Only perform the seek operation if the difference is greater than the tolerance
      if (diff > SEEK_TOLERANCE * videoDuration) {
        videoElement.currentTime = targetTime
      }
    }
  }, [duration, videoDuration])

  // Get the actual duration of the video
  useEffect(() => {
    const videoElement = videoRef.current

    const handleLoadedMetadata = () => {
      if (videoElement) {
        setVideoDuration(videoElement.duration)
      }
    }

    if (videoElement) {
      videoElement.addEventListener('loadedmetadata', handleLoadedMetadata)
    }

    return () => {
      if (videoElement) {
        videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata)
      }
    }
  }, [src, videoRef])

  useEffect(() => {
    seek()
  }, [seek])

  return (
    <video
      ref={videoRef}
      className={cx(className)}
    >
      <source
        src={src}
        type="video/mp4"
      />
      Your browser does not support the video tag.
    </video>
  )
}

export default SeekingVideoPlayer
