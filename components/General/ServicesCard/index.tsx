import cx from 'classnames'
import { FC } from 'react'
import { Service } from '~/config/business'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import { PageLink } from '~/components/General/PageLink'
import { SitePages } from '~/types/pages'
import { scrollToCalendarBooking } from '~/utils/scroll'

interface ServicesCardProps {
  article: Service
  isFirst?: boolean
  isPastFirstRow?: boolean
  className?: string
  onServiceClick?: (slug: string) => void
  hasServiceSelected?: boolean
}

const ServicesCard: FC<ServicesCardProps> = ({ 
  article, 
  isFirst, 
  isPastFirstRow, 
  className,
  onServiceClick,
  hasServiceSelected
}) => {
  const { title, slug, description, image, tags, price } = article
  const hasAdvancedServices = process.env.NEXT_PUBLIC_ADVANCED_SERVICES === 'TRUE'

  const handleClick = (e: React.MouseEvent) => {
    if (onServiceClick) {
      e.preventDefault()
      onServiceClick(slug)
      scrollToCalendarBooking(!!hasServiceSelected)
    }
  }

  const content = (
    <article
      key={title}
      className={cx('flex flex-col w-full', {
        'border border-mid-grey rounded-lg p-6 h-full': !hasAdvancedServices,
      })}
    >
      {hasAdvancedServices && (
        <div className="relative w-full">
          <div className="absolute left-0 top-0 z-10 flex flex-wrap gap-2 p-2">
            {tags.map((tag) => (
              <div key={tag}>
                <span className="text-caption rounded-full bg-white px-4 py-2">{tag}</span>
              </div>
            ))}
          </div>
          <OptimisedImage
            src={image}
            alt={title}
            layout="cover"
            className="mb-6 overflow-hidden rounded-lg lg:aspect-[1.5/1]"
          />
        </div>
      )}
      <div className={cx('flex-1 flex flex-col w-full', { 'grid grid-cols-2 gap-4': isFirst })}>
        <h3
          className={cx('mb-2 w-full', {
            'xxs:text-subheading-bold max-w-[300px]': isFirst,
          })}
        >
          <b>{title}</b>
        </h3>
        <p className="flex-1 w-full">{description}</p>
        {price && <div className="text-base font-bold mt-2">{price}</div>}
      </div>
    </article>
  )

  return (
    <PageLink
      href={hasAdvancedServices ? `${SitePages.Services}/${slug}` : SitePages.Services}
      className={cx('block h-full', className, {
        'col-span-2 row-span-2': isFirst,
        'lg:mt-12': isPastFirstRow,
      })}
      onClick={handleClick}
    >
      {content}
    </PageLink>
  )
}

export default ServicesCard
