import { FC, ReactNode, createContext, useContext, useState } from 'react'

interface NavbarContextProps {
  isOurServicesInView: boolean
  setIsOurServicesInView: (inView: boolean) => void
}

const NavbarContext = createContext<NavbarContextProps | undefined>(undefined)

interface NavbarProviderProps {
  children: ReactNode
}

export const NavbarProvider: FC<NavbarProviderProps> = ({ children }) => {
  const [isOurServicesInView, setIsOurServicesInView] = useState(false)

  return (
    <NavbarContext.Provider
      value={{
        isOurServicesInView,
        setIsOurServicesInView,
      }}
    >
      {children}
    </NavbarContext.Provider>
  )
}

export function useNavbarContext() {
  const context = useContext(NavbarContext)
  if (!context) throw new Error('useNavbarContext must be used within a NavbarProvider')
  return context
}
