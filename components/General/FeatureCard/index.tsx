import cx from 'classnames'
import { CSSProperties, FC } from 'react'
import Button from '~/components/General/Button'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import Tag from '~/components/Layout/Tag'

interface FeatureCardProps {
  label: string
  description: string
  image: string
  isLast: boolean
  buttonText?: string
  contentClassName?: string
  paragraphClassName?: string
  className?: string
  contentStyle?: CSSProperties
}

const FeatureCard: FC<FeatureCardProps> = ({
  label,
  description,
  image,
  isLast,
  buttonText,
  contentClassName,
  paragraphClassName,
  className,
  contentStyle,
}) => (
  <div className={cx('relative overflow-hidden border-extra-light-grey p-4', className)}>
    <div
      className={cx('relative z-10 flex h-full flex-col items-center', contentClassName, {
        'justify-end': !isLast,
        'justify-between': isLast,
      })}
      style={contentStyle}
    >
      {label && <Tag className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{label}</Tag>}
      <p className={cx('text-center text-white', paragraphClassName)}>{description}</p>
      {buttonText && <Button>{buttonText}</Button>}
    </div>
    <OptimisedImage
      src={image}
      alt={label}
      layout="cover"
      className="inset-0 xxs:absolute"
    />
  </div>
)

export default FeatureCard
