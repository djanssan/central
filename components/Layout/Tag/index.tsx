import cx from 'classnames'
import { FC, ReactNode } from 'react'

interface TagProps {
  greyText?: boolean
  smallTag?: boolean
  className?: string
  children: ReactNode
}

const Tag: FC<TagProps> = ({ greyText, smallTag, className, children }) => (
  <div
    className={cx(
      'group flex w-max items-center justify-center gap-x-2 overflow-hidden rounded-full border border-white px-4 transition-all',
      className,
      {
        'h-7 text-xs': smallTag,
        'h-9 text-base': !smallTag,
        'bg-light-grey text-dark-grey': greyText,
        'text-white': !greyText,
      }
    )}
  >
    {children}
  </div>
)

export default Tag
