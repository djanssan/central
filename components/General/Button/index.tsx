import cx from 'classnames'
import Link from 'next/link'
import { ButtonHTMLAttributes, DetailedHTMLProps, FC, ReactNode } from 'react'
import ArrowRightIcon from '~/public/img/icons/arrow-right.svg'

type ButtonColours = 'primary' | 'secondary' | 'tertiary' | 'whiter'

const BUTTON_COLOURS: Record<ButtonColours, string> = {
  primary: 'text-white border-white hover:text-dark-grey hover:bg-white',
  secondary: 'text-dark-grey border-dark-grey hover:text-white hover:bg-dark-grey',
  tertiary: 'text-mid-grey border-mid-grey hover:text-white hover:bg-mid-grey',
  whiter: 'text-white border-white bg-white/20 backdrop-blur-[6px] hover:scale-105 hover:bg-white/40',
}

interface ButtonProps
  extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
  variant?: ButtonColours
  tabIndex?: number
  className?: string
  children: string | ReactNode
  href?: string
}

const Button: FC<ButtonProps> = ({
  variant = 'primary',
  tabIndex,
  className,
  children,
  href,
  ...props
}) => {
  const buttonClasses = cx(
    'group relative flex h-9 select-none items-center justify-center gap-x-2 overflow-hidden rounded-full border px-4 transition-all',
    className,
    BUTTON_COLOURS[variant],
  )

  const buttonContent = (
    <>
      <span className="relative z-10 inline-flex items-center gap-x-4 whitespace-nowrap">
        {children}
      </span>
      <ArrowRightIcon className="h-[14px] w-[14px] -translate-y-px transition-transform group-hover:translate-x-0.5" />
      {variant === 'primary' && (
        <span className="rounded-button-white-gradient pointer-events-none absolute inset-0" />
      )}
    </>
  )

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a
          href={href}
          tabIndex={tabIndex}
          className={buttonClasses}
          onClick={(e) => {
            e.preventDefault()
            const element = document.querySelector(href)
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
          }}
        >
          {buttonContent}
        </a>
      )
    }

    return (
      <Link
        href={href}
        passHref
        legacyBehavior
      >
        <a
          tabIndex={tabIndex}
          className={buttonClasses}
        >
          {buttonContent}
        </a>
      </Link>
    )
  }

  return (
    <button
      tabIndex={tabIndex}
      className={buttonClasses}
      {...props}
    >
      {buttonContent}
    </button>
  )
}

export default Button
