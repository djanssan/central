import { FC, ReactNode, useEffect, useRef, useState } from 'react'
import { ActivationButton } from '~/components/Pages/Product/AccordionItem/ActivationButton'
import { Content } from '~/components/Pages/Product/AccordionItem/Content'
import { PADDING_OFFSET } from '~/components/Pages/Product/AccordionItem/presets'

interface AccordionItemProps {
  label: string
  children: string | ReactNode
}

export const AccordionItem: FC<AccordionItemProps> = ({ label, children }) => {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)

  const handleClick = () => {
    if (panelRef.current && panelRef.current.style.maxHeight) {
      panelRef.current.style.maxHeight = null
      setIsOpen(false)
    } else {
      panelRef.current.style.maxHeight = `${panelRef.current.scrollHeight + PADDING_OFFSET}px`
      setIsOpen(true)
    }
  }

  const handleResize = () => {
    if (panelRef.current.style.maxHeight) {
      panelRef.current.style.maxHeight = `${panelRef.current.scrollHeight + PADDING_OFFSET}px`
    }
  }

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="h-min w-full flex-shrink overflow-hidden border-b first-of-type:border-t last-of-type:border-b-0">
      <ActivationButton
        isOpen={isOpen}
        label={label}
        handleClick={handleClick}
      />
      <Content
        isOpen={isOpen}
        panelRef={panelRef}
        content={children}
      />
    </div>
  )
}
