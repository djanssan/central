import cx from 'classnames'
import { DetailedHTMLProps, FC, HTMLAttributes, ReactNode } from 'react'

interface ContainerProps extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  className?: string
  children?: ReactNode
}

export const Container: FC<ContainerProps> = ({ className, children, ...props }) => (
  <div
    className={cx('relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10', className)}
    {...props}
  >
    {children}
  </div>
)
