import cx from 'classnames'
import { FC } from 'react'

interface SectionTitleProps {
  sectionNumber: number
  className?: string
  children: string
}

const SectionTitle: FC<SectionTitleProps> = ({ sectionNumber, className, children }) => (
  <header className={cx('flex gap-x-10', className)}>
    <small className="text-caption-caps pt-[30px] text-mid-grey">0{sectionNumber}</small>
    <h2 className="text-display-l max-w-[572px]">{children}</h2>
  </header>
)

export default SectionTitle
