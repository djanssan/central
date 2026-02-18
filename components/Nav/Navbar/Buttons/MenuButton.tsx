import cx from 'classnames'
import { FC } from 'react'
import { menuTextStyles } from '~/components/Nav/Navbar/presets'

interface MenuButtonProps {
  isOpen: boolean
  onClick: () => void
}

export const MenuButton: FC<MenuButtonProps> = ({ isOpen, onClick }) => (
  <button
    className="relative inline-block md:hidden"
    onClick={onClick}
  >
    <span
      className={cx(menuTextStyles, {
        'opacity-0': isOpen,
        'opacity-100 delay-150': !isOpen,
      })}
    >
      MENU
    </span>
    <span
      className={cx('absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2', menuTextStyles, {
        'opacity-0 delay-150': !isOpen,
        'opacity-100': isOpen,
      })}
    >
      CLOSE
    </span>
  </button>
)
