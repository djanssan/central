import cx from 'classnames'
import { FC } from 'react'

const lineStyles = 'mb-[5px] h-[1.2px] w-6 transform-gpu rounded-0.5 bg-black transition-all duration-150 last:mb-0'

interface HamburgerMenuProps {
  isMenuOpen: boolean
  onClick: () => void
}

export const HamburgerButton: FC<HamburgerMenuProps> = ({ isMenuOpen, onClick }) => (
  <button
    className="group flex flex-col gap-x-1 xl:hidden"
    onClick={onClick}
    aria-expanded={isMenuOpen}
    aria-label="menu"
  >
    <span
      aria-hidden={true}
      className={cx(lineStyles, {
        'translate-y-1.5 rotate-45': isMenuOpen,
      })}
    />
    <span
      aria-hidden={true}
      className={cx(lineStyles, {
        '-translate-x-[50%] opacity-0': isMenuOpen,
      })}
    />
    <span
      aria-hidden={true}
      className={cx(lineStyles, {
        '-translate-y-1.5 -rotate-45': isMenuOpen,
      })}
    />
  </button>
)
