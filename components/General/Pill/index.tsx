import { FC, ReactNode } from 'react'
import cx from 'classnames'

type PillColour = 'white' | 'purple' | 'grey' | 'transparent'
type PillBackground = 'transparent' | 'purple'

const COLOUR: Record<PillColour, string> = {
  transparent: 'text-white border-transparent',
  white: 'text-grey-midlight-active border-grey-midlight-active',
  purple: 'text-secondary-background border-secondary-background',
  grey: 'text-grey-mid-active border-grey-mid-active',
}

const BACKGROUND: Record<PillBackground, string> = {
  transparent: 'bg-transparent',
  purple: 'bg-secondary-active',
}

interface PillProps {
  colour: PillColour
  background?: PillBackground
  className?: string
  children: string | ReactNode
}

export const Pill: FC<PillProps> = ({
  colour,
  background = 'transparent',
  className,
  children,
  ...props
}) => (
  <div
    className={cx(
      'group mb-4 flex w-max rounded-[4px] border px-3 py-1.5',
      COLOUR[colour],
      BACKGROUND[background],
      className,
    )}
    {...props}
  >
    <span className="label h-3">{children}</span>
  </div>
)
