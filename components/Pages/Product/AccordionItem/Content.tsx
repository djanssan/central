import cx from 'classnames'
import { FC, ReactNode, RefObject } from 'react'

interface ContentProps {
  isOpen: boolean
  panelRef: RefObject<HTMLDivElement>
  content: string | ReactNode
}

export const Content: FC<ContentProps> = ({ isOpen, panelRef, content }) => (
  <div
    ref={panelRef}
    className={cx('max-h-0 overflow-hidden transition-all', {
      // 'pb-4': isOpen,
      'opacity-0': !isOpen,
    })}
  >
    {content}
  </div>
)
