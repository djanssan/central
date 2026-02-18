import { Breakpoints } from 'config/breakpoints'

export const isMobile = (): boolean => window.innerWidth <= Breakpoints['lg']

export const disableScroll = (): void => {
  document.body.style.overflow = 'hidden'
}

export const enableScroll = (): void => {
  document.body.removeAttribute('style')
}
