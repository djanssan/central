import { Breakpoints } from '~/config/breakpoints'

export const capitaliseFirstLetter = (str: string): string => str.charAt(0).toUpperCase() + str.toLowerCase().slice(1)

export const handleAnchorClick = (e: React.MouseEvent<HTMLElement, MouseEvent>): void => {
  try {
    e.preventDefault()
    const href = (e.target as HTMLAnchorElement).getAttribute('href').replace('#', '')

    const elementToScrollTo = document.getElementById(href)
    elementToScrollTo?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest',
    })
  } catch (err) {
    console.error(err)
  }
}

export const isMobile = (): boolean => window.innerWidth < Breakpoints['lg']
export const getCurrentYear = (): string => new Date().getFullYear().toString()
