import { createContext, useContext, useState } from 'react'

const AuthModalContext = createContext(null)

export function AuthModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState('login') // 'login' | 'signup'

  const openAuthModal = (m = 'login') => {
    setMode(m)
    setIsOpen(true)
  }
  const closeAuthModal = () => setIsOpen(false)

  return (
    <AuthModalContext.Provider value={{ isOpen, mode, setMode, openAuthModal, closeAuthModal }}>
      {children}
    </AuthModalContext.Provider>
  )
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext)
  if (!ctx) throw new Error('useAuthModal must be used within AuthModalProvider')
  return ctx
}
