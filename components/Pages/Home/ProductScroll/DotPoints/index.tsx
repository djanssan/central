import cx from 'classnames'
import { FC } from 'react'
import { dotPoints } from '~/components/Pages/Home/ProductScroll/DotPoints/presets'

const SECOND_INDEX = 1
const THIRD_INDEX = 2
const FOURTH_INDEX = 3

interface DotPointsProps {
  progress: number
}

const DotPoints: FC<DotPointsProps> = ({ progress }) => {
  // Calculate the translateX value based on the progress
  const startRange = 0.35
  const endRange = 0.6
  const startValue = 0
  const endValue = 500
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
    <ul
      className={cx(
        'absolute right-10 top-1/2 flex w-[523px] -translate-y-[calc(50%-50px)] flex-col gap-y-8 transition-opacity 3xl:right-[7vw]',
        {
          'pointer-events-none opacity-0 duration-500': progress < 0.35,
          'duration-1000': progress > 0.35,
        }
      )}
      style={{
        transform: `translateX(-${transformValue}px) translateY(calc(-50% + 50px))`,
      }}
    >
      {dotPoints.map((point, i) => (
        <li
          key={point}
          className={cx('transition-opacity duration-1500', {
            'opacity-0': progress < 0.3,
            'pl-4': [SECOND_INDEX, FOURTH_INDEX].includes(i),
            'pl-6': THIRD_INDEX === i,
          })}
          style={{
            transitionDelay: progress > 0.3 ? `${(i + 1) * 0.5}s` : '0.5s',
          }}
        >
          <div className="flex items-center gap-x-8">
            <img
              src="/img/icons/circle-outlined.svg"
              alt="Circle outline marker"
              className="h-[30px w-[30px]"
            />
            <p className="text-subheading">{point}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default DotPoints
