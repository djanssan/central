import { useEffect, useState } from 'react'

const useIsVisible = (delay: number = 0) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }, [])

  return isVisible
}

export default useIsVisible
