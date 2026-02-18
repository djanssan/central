import { AnimatePresence } from 'framer-motion'
import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import { FC, useEffect, useState } from 'react'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import { AnimateLayout } from '~/components/AnimateLayout'
import { MakeItYoursPill } from '~/components/General/MakeItYoursPill'
import WebsiteSchema from '~/components/General/WebsiteSchema'
import Navbar from '~/components/Nav/Navbar'
import Loader from '~/components/Pages/Home/Loader'
import { NavbarProvider } from '~/context/NavbarContext'
import { PageTransitionProvider } from '~/context/PageTransitionContext'
import '~/styles/styles.css'

const App: FC<AppProps> = ({ Component, pageProps }) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [hasCheckedInitialLoad, setHasCheckedInitialLoad] = useState(false)

  useEffect(() => {
    // Only run this check once when the router is ready and we haven't checked yet
    if (router.isReady && !hasCheckedInitialLoad) {
      const hasLoadedBefore = sessionStorage.getItem('hasLoadedHomepage')
      const isHomepage = router.pathname === '/'

      if (isHomepage && !hasLoadedBefore) {
        setIsLoading(true)
        sessionStorage.setItem('hasLoadedHomepage', 'true')
      }
      setHasCheckedInitialLoad(true)
    }
  }, [router.isReady, router.pathname, hasCheckedInitialLoad])

  return (
    <NavbarProvider>
      <PageTransitionProvider>
        <AnimatePresence>
          {isLoading && <Loader onImagesLoaded={() => setIsLoading(false)} />}
        </AnimatePresence>
        <Navbar />
        <WebsiteSchema />
        <MakeItYoursPill />
        <AnimateLayout>
          <Component {...pageProps} />
        </AnimateLayout>
      </PageTransitionProvider>
    </NavbarProvider>
  )
}

export default App
