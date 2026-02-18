import { AnimatePresence, motion } from 'framer-motion'
import { FC, ReactNode } from 'react'
import Footer from '~/components/Nav/Footer'
import { usePageTransitionContext } from '~/context/PageTransitionContext'

export const AnimateLayout: FC<{
  children: ReactNode
}> = ({ children }) => {
  const { pending } = usePageTransitionContext()

  return (
    <AnimatePresence onExitComplete={() => window.scrollTo(0, 0)}>
      {!pending && (
        <motion.main
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            ease: 'linear',
            duration: 0.4,
          }}
        >
          <div className="relative z-10 min-h-[calc(100svh-432px)] border-b border-b-mid-grey bg-white">
            {children}
          </div>
          <Footer />
        </motion.main>
      )}
    </AnimatePresence>
  )
}
