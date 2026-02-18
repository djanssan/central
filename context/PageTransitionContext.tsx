import { useRouter } from 'next/router'
import { FC, ReactNode, createContext, useContext, useEffect, useState } from 'react'

interface PageTransitionContextState {
  pending: boolean
}

const PageTransitionContext = createContext<PageTransitionContextState>({
  pending: false,
})

interface PageTransitionProviderProps {
  children: ReactNode
}

export const PageTransitionProvider: FC<PageTransitionProviderProps> = ({ children }) => {
  const router = useRouter()
  const [pending, setPending] = useState(false)

  useEffect(() => {
    const handleRouteChangeStart = () => {
      setPending(true)
    }

    const handleRouteChangeComplete = () => {
      // Delay setting pending to false to allow exit animation to complete
      setTimeout(() => {
        setPending(false)
      }, 400)
    }

    router.events.on('routeChangeStart', handleRouteChangeStart)
    router.events.on('routeChangeComplete', handleRouteChangeComplete)
    router.events.on('routeChangeError', handleRouteChangeComplete)

    return () => {
      router.events.off('routeChangeStart', handleRouteChangeStart)
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
      router.events.off('routeChangeError', handleRouteChangeComplete)
    }
  }, [router])

  return (
    <PageTransitionContext.Provider value={{ pending }}>{children}</PageTransitionContext.Provider>
  )
}

export const usePageTransitionContext = () => {
  const context = useContext(PageTransitionContext)
  if (!context)
    throw new Error('usePageTransitionContext must be used within a PageTransitionProvider')
  return context
}
