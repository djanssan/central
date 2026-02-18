import { motion } from 'framer-motion'
import { FC, useEffect, useState } from 'react'

interface LoaderProps {
  onImagesLoaded: () => void
}

const Loader: FC<LoaderProps> = ({ onImagesLoaded }) => {
  const [leftLoaded, setLeftLoaded] = useState(false)
  const [rightLoaded, setRightLoaded] = useState(false)

  useEffect(() => {
    const leftImg = new Image()
    const rightImg = new Image()

    leftImg.src = '/img/home/glow-serum/left.png'
    rightImg.src = '/img/home/glow-serum/right.jpg'

    leftImg.onload = () => setLeftLoaded(true)
    rightImg.onload = () => setRightLoaded(true)
  }, [])

  useEffect(() => {
    if (leftLoaded && rightLoaded) {
      onImagesLoaded()
    }
  }, [leftLoaded, rightLoaded, onImagesLoaded])

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#000000]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <video
        className="w-[20%]"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="/loader/vision-trim-compressed.mov"
          type="video/mp4"
        />
      </video>
    </motion.div>
  )
}

export default Loader
