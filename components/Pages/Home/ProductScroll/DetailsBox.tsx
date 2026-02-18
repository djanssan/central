import cx from 'classnames'
import { FC } from 'react'
import { IoStar } from 'react-icons/io5'
import Button from '~/components/General/Button'
import { ScrollSectionProps } from '~/components/Pages/Home/ProductScroll/types'
import useIsVisible from '~/hooks/useIsVisible'

const DetailsBox: FC<ScrollSectionProps> = ({ progress }) => {
  const isVisible = useIsVisible(800)

  return (
    <div
      className={cx(
        'product-details-gradient details-box flex w-full max-w-[900px] flex-col gap-4 md:gap-8 rounded-lg border border-white p-4 md:p-8 backdrop-blur-[20px] [transition:opacity_1.5s_ease]',
        {
          'opacity-0': !isVisible || progress > 0.5,
        }
      )}
    >
      {/* Top Section - Main Info */}
      <div className="flex w-full flex-col gap-4 md:gap-8 md:flex-row md:items-start md:justify-between">
        <div
          className="flex-1 transition-opacity duration-1000"
          style={{
            opacity: progress > 0.45 ? 0 : 1,
          }}
        >
          <h1 className="mb-2 md:mb-4 text-2xl md:text-4xl text-white">
            {process.env.NEXT_PUBLIC_SITE_TITLE_UPPERCASE === "TRUE" 
              ? process.env.NEXT_PUBLIC_SITE_TITLE?.toUpperCase() 
              : process.env.NEXT_PUBLIC_SITE_TITLE}
          </h1>
          <p className="text-xs md:text-sm italic text-white/90">
            {process.env.NEXT_PUBLIC_BUSINESS_ADDRESS}
          </p>
        </div>

        <div
          className="max-w-[280px] transition-opacity duration-1000"
          style={{
            opacity: progress > 0.45 ? 0 : 1,
          }}
        >
          <p className="mb-2 leading-relaxed text-white italic text-sm md:text-base">
            Your Trusted {process.env.NEXT_PUBLIC_BUSINESS_TYPE} in {process.env.NEXT_PUBLIC_BUSINESS_CITY}
          </p>
          <div className="flex items-center md:justify-end gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>{(IoStar as any)({ className: "text-yellow-500", size: 16 })}</span>
              ))}
            </div>
            <span className="text-xs md:text-sm text-white/70">({process.env.NEXT_PUBLIC_REVIEW_COUNT})</span>
          </div>
        </div>
      </div>

      {/* Bottom Section - Book Now & Services */}
      <div className="flex w-full flex-col gap-4 md:gap-8 md:flex-row md:items-end md:justify-between">
        {/* Bottom Left - Book Now */}
        <div
          className="transition-opacity duration-1000"
          style={{
            opacity: progress > 0.45 ? 0 : 1,
          }}
        >
          <Button href="#calendar-booking">Book Now</Button>
        </div>

        {/* Bottom Right - Business Hours */}
        <div
          className="transition-opacity duration-1000"
          style={{
            opacity: progress > 0.45 ? 0 : 1,
          }}
        >
          <div className="flex flex-col gap-1 md:gap-1.5">
            {process.env.NEXT_PUBLIC_BUSINESS_DISPLAY_HOURS?.split(';').map((hours, index) => {
              const colonIndex = hours.indexOf(':')
              const day = hours.substring(0, colonIndex).trim()
              const time = hours.substring(colonIndex + 1).trim()
              return (
                <div key={index} className="flex justify-between gap-4 md:gap-8 text-xs md:text-sm">
                  <span className="font-light italic text-white">{day}</span>
                  <span className="font-light italic text-white/80">{time}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailsBox