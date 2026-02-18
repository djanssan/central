import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import { FC } from 'react'
import { navLinks } from '~/components/Nav/Navbar/presets'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  onToggle: () => void
}

const menuVariants = {
  closed: {
    opacity: 1,
    height: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  open: {
    opacity: 1,
    height: 'auto',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

const MobileMenu: FC<MobileMenuProps> = ({ isOpen, onClose, onToggle }) => {
  const router = useRouter()
  const route = router.route

  const handleLinkClick = (href: string, label: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onClose()
    router.push(href)
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 top-[calc(4rem+1px)] z-10 bg-black/20 md:hidden"
          onClick={handleBackdropClick}
        />
      )}

      <button
        onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          onToggle()
        }}
        className="z-[99] inline-flex flex-col gap-y-1.5 p-2 md:hidden"
        aria-label="Toggle menu"
      >
        <motion.span
          className="h-0.5 w-8 bg-current"
          animate={{
            rotate: isOpen ? 45 : 0,
            translateY: isOpen ? 8 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="h-0.5 w-8 bg-current"
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="h-0.5 w-8 bg-current"
          animate={{
            rotate: isOpen ? -45 : 0,
            translateY: isOpen ? -8 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </button>

      <motion.div
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
        variants={menuVariants}
        onClick={(e) => e.stopPropagation()}
        className={`fixed left-0 right-0 top-[calc(4rem+1px)] z-[99] w-full overflow-hidden bg-white md:hidden ${
          isOpen ? 'border-b border-black/10 shadow-lg' : ''
        }`}
      >
        <ul className="flex w-full flex-col">
          {navLinks.map(({ label, href }, index) => {
            const isActive = route === href
            return (
              <li
                key={label}
                className="relative w-full font-medium transition-colors hover:text-black"
              >
                <a
                  href={href}
                  onClick={(e) => handleLinkClick(href, label, e)}
                  className={`block w-full px-5 py-4 ${
                    index === navLinks.length - 1 ? '' : 'border-b border-b-black/10'
                  } ${isActive ? 'font-semibold text-black' : 'text-black/60'}`}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </motion.div>
    </>
  )
}

export default MobileMenu
