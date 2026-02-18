import cx from 'classnames'
import { FC } from 'react'
import Button from '~/components/General/Button'

interface SectionTitleBlockProps {
  subheading: string
  title: string
  description: string
  buttonText?: string
  buttonHref?: string
  className?: string
}

const SectionTitleBlock: FC<SectionTitleBlockProps> = ({
  subheading,
  title,
  description,
  buttonText,
  buttonHref,
  className,
}) => (
  <header className={cx('flex w-full max-w-[350px] flex-col items-start gap-y-4', className)}>
    <small className="text-caption-caps text-mid-grey">{subheading}</small>
    <h2 className="text-display-l">{title}</h2>
    <p>{description}</p>
    {buttonText && <Button variant="secondary">{buttonText}</Button>}
  </header>
)

export default SectionTitleBlock
