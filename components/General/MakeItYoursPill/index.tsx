import { motion, useAnimation } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FC, useEffect, useRef, useState } from 'react'

export const MakeItYoursPill: FC = () => {
  const router = useRouter()
  const controls = useAnimation()
  const timeoutRef = useRef<NodeJS.Timeout>()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Reset visibility when route changes (except on proposal page)
    if (router.pathname === '/proposal') {
      setIsVisible(false)
      return
    }

    setIsVisible(false)
    const visibilityTimeout = setTimeout(() => {
      setIsVisible(true)
    }, 2000)

    return () => {
      clearTimeout(visibilityTimeout)
    }
  }, [router.pathname])

  useEffect(() => {
    if (!isVisible) return

    // Initial fade in
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    })

    const triggerPulsate = async () => {
      await controls.start({
        scale: [1, 1.1, 1, 1.1, 1],
        transition: {
          duration: 0.6,
          times: [0, 0.25, 0.5, 0.75, 1],
          ease: 'easeInOut',
        },
      })

      const randomDelay = Math.random() * 3000 + 3000
      timeoutRef.current = setTimeout(triggerPulsate, randomDelay)
    }

    const initialDelay = Math.random() * 3000 + 3000
    timeoutRef.current = setTimeout(triggerPulsate, initialDelay)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [controls, isVisible])

  if (router.pathname === '/proposal' || !isVisible) {
    return null
  }

  return (
    <Link
      href="/proposal"
      passHref
      legacyBehavior
    >
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        className="fixed bottom-4 left-4 z-50 bg-yellow-400 text-black px-5 py-2.5 md:px-6 md:py-3 md:text-lg rounded-full font-semibold hover:bg-yellow-500 transition-colors cursor-pointer"
      >
        Get This Website
      </motion.a>
    </Link>
  )
}
