import cx from 'classnames'
import { ButtonHTMLAttributes, DetailedHTMLProps, FC, ReactNode } from 'react'

type ProductButtonColours = 'primary' | 'secondary' | 'grey'

const BUTTON_COLOURS: Record<ProductButtonColours, string> = {
  primary: 'bg-primary text-white hover:bg-primary/80',
  secondary: 'bg-secondary text-white hover:bg-secondary/80',
  grey: 'bg-light-grey text-mid-grey hover:bg-light-grey/80',
}

interface ProductButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
  variant?: ProductButtonColours
  tabIndex?: number
  className?: string
  children: string | ReactNode
}

const ProductButton: FC<ProductButtonProps> = ({ variant = 'primary', tabIndex, className, children, ...props }) => (
  <button
    tabIndex={tabIndex}
    className={cx(
      'group relative flex h-[50px] select-none items-center justify-center rounded px-4 transition-all md:px-6',
      className,
      BUTTON_COLOURS[variant]
    )}
    {...props}
  >
    <span className="flex items-center gap-x-4 whitespace-nowrap uppercase tracking-[2.4px]">{children}</span>
  </button>
)

export default ProductButton
