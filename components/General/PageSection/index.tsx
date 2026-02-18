import { FC, ReactNode } from 'react'

interface PageSectionProps {
  children: ReactNode
}

export const PageSection: FC<PageSectionProps> = ({ children }) => (
  <section className="pt-[90px] md:min-h-[calc(100vh-319px)]">{children}</section>
)
