import cx from 'classnames'
import { FC } from 'react'

const linkPlaceholders = ['How it works', 'Research & findings', 'Testimonials', 'Product']

const NavigationBar: FC = () => {
  return (
    <div className="sticky top-[60px] grid h-svh w-[171px] border-l">
      {linkPlaceholders.map((link, i) => (
        <div
          key={link}
          className={cx(
            'relative flex justify-end gap-x-11 border-b pr-10 pt-8 transition-colors last:border-b-0 hover:bg-light-grey hover:text-dark-grey',
            {
              'bg-light-grey text-dark-grey': i === 0,
              'text-light-grey': i !== 0,
            }
          )}
        >
          <span className="text-caption-caps absolute -left-8 top-[86px] block w-[112px] rotate-90 whitespace-nowrap">
            {link}
          </span>
          <span className="text-display-l">0{i + 1}</span>
        </div>
      ))}
    </div>
  )
}

export default NavigationBar
