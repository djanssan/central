import { FC, ReactNode } from 'react'
import cx from 'classnames'
import Slider from 'react-slick'

interface SliderProps {
  settings: Record<string, any>
  className?: string
  children: ReactNode
}

export const SlickSlider: FC<SliderProps> = ({ settings, className, children }) => (
  <Slider {...settings} className={cx(className)}>
    {children}
  </Slider>
)
