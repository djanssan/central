import { FC } from 'react'
import useDropdown from '~/hooks/useDropdown'

export interface NavLinkProps {
  href: string
  children: string
}

export const NavLink: FC<NavLinkProps> = ({ href, children }) => {
  const { isOpen: isProductsMenuOpen, close: closeProductsMenu, open: openProductsMenu } = useDropdown()
  const { isOpen: isEducationMenuOpen, close: closeEducationMenu, open: openEducationMenu } = useDropdown()

  return (
    <li
      onMouseEnter={
        children === 'Education' ? openEducationMenu : children === 'Our products' ? openProductsMenu : undefined
      }
      onMouseLeave={
        children === 'Education' ? closeEducationMenu : children === 'Our products' ? closeProductsMenu : undefined
      }
      className="group"
    >
      <a
        href={href}
        rel="noreferrer"
        className=" inline-flex h-9 items-center hover:underline"
      >
        <span className="text-lg">{children}</span>
      </a>

    </li>
  )
}
