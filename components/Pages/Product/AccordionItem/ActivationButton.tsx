import cx from 'classnames'
import { FC } from 'react'
import ChevronDownIcon from '~/public/img/icons/chevron-down.svg'

interface ActivationButtonProps {
  isOpen: boolean
  label: string
  handleClick: () => void
}

export const ActivationButton: FC<ActivationButtonProps> = ({ isOpen, label, handleClick }) => (
  <button
    className="text-grey-dark-active flex w-full items-center justify-between py-4 text-left"
    onClick={handleClick}
  >
    <span className="text-caption-caps">{label}</span>
    <ChevronDownIcon
      aria-labelledby="chevron"
      className={cx('h-[7px] w-[11px] transition-[transform]', {
        'rotate-180': isOpen,
      })}
    />
  </button>
)
