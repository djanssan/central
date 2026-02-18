import cx from 'classnames'
import { FC } from 'react'
import FeatureCard from '~/components/General/FeatureCard'
import { featureCards } from '~/components/Pages/Home/ProductScroll/FeatureCards/presets'
import { ScrollSectionProps } from '~/components/Pages/Home/ProductScroll/types'

const FeatureCards: FC<ScrollSectionProps> = ({ progress }) => {
  const startRange = 0.5
  const endRange = 0.8
  const startValue = 0
  const endValue = 100
  let transformValue = 0

  if (progress <= startRange) {
    transformValue = startValue
  } else if (progress >= endRange) {
    transformValue = endValue
  } else {
    const range = endRange - startRange
    const progressInTransition = (progress - startRange) / range
    transformValue = startValue + progressInTransition * (endValue - startValue)
  }

  return (
    <div
      className="absolute -right-[486px] top-0 z-10 grid h-svh w-[486px] border-l border-l-extra-light-grey"
      style={{
        transform: `translateX(-${transformValue}%)`,
      }}
    >
      {featureCards.map(({ label, description, image, buttonText, paragraphClassName }, i) => (
        <FeatureCard
          key={i}
          label={label}
          description={description}
          image={image}
          isLast={i === featureCards.length - 1}
          buttonText={buttonText}
          paragraphClassName={paragraphClassName}
          contentClassName={cx('transition-opacity duration-1500', {
            'opacity-0': progress < 0.6,
          })}
          contentStyle={{
            transitionDelay: progress > 0.6 ? `${(i + 1) * 0.5}s` : '0.5s',
          }}
          className="border-t"
        />
      ))}
    </div>
  )
}

export default FeatureCards
