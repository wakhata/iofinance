import { useEffect } from 'react'
import { useAppSelector } from '../store/hooks'

export function ThemeSync() {
  const theme = useAppSelector((state) => state.theme.mode)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('iofinance-theme', theme)
  }, [theme])

  return null
}
