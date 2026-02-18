import cx from 'classnames'
import { useRouter } from 'next/router'
import { FC, useEffect, useState } from 'react'
import { Container } from '~/components/General/Container'
import { PageLink } from '~/components/General/PageLink'
import MobileMenu from '~/components/Nav/Navbar/MobileMenu'
import { navLinks } from '~/components/Nav/Navbar/presets'
import { useNavbarContext } from '~/context/NavbarContext'
import { SitePages } from '~/types/pages'

const Navbar: FC = () => {
  const { route } = useRouter()
  const isOnHomePage = route === SitePages.Home
  const { isOurServicesInView } = useNavbarContext()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const shouldInvert = isOnHomePage && isOurServicesInView

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [mobileMenuOpen])


  return (
    <header
      className={cx('fixed left-0 top-0 z-50 w-full border-b transition-colors duration-300', {
        'border-b-white text-white': isOnHomePage && !shouldInvert,
        'bg-white text-dark-grey border-b-mid-grey': !isOnHomePage || shouldInvert,
      })}
    >
      <nav>
        <Container className="flex items-center justify-between py-4">
          <PageLink href={SitePages.Home} onClick={() => setMobileMenuOpen(false)}>
            {process.env.NEXT_PUBLIC_SITE_TITLE_UPPERCASE === "TRUE" ? process.env.NEXT_PUBLIC_SITE_TITLE?.toUpperCase() : process.env.NEXT_PUBLIC_SITE_TITLE}
          </PageLink>
          <ul className="hidden gap-x-8 md:flex items-center">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <PageLink 
                  href={href}
                  className="text-caption-caps hover:opacity-70 transition-opacity"
                >
                  {label}
                </PageLink>
              </li>
            ))}
          </ul>
          <MobileMenu
            isOpen={mobileMenuOpen}
            onToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
            onClose={() => setMobileMenuOpen(false)}
          />
        </Container>
      </nav>
    </header>
  )
}

export default Navbar
