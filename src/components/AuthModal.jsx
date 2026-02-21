import { useState } from 'react'
import { useAuthModal } from '../context/AuthModalContext'
import { useToast } from '../context/ToastContext'
import './AuthModal.css'

export default function AuthModal() {
  const { isOpen, mode, setMode, closeAuthModal } = useAuthModal()
  const { addToast } = useToast()
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })

  if (!isOpen) return null

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    addToast('Welcome back! (Demo login)')
    closeAuthModal()
    setLoginForm({ email: '', password: '' })
  }

  const handleSignupSubmit = (e) => {
    e.preventDefault()
    if (signupForm.password !== signupForm.confirmPassword) {
      addToast('Passwords do not match')
      return
    }
    addToast('Account created! (Demo signup)')
    closeAuthModal()
    setSignupForm({ name: '', email: '', password: '', confirmPassword: '' })
  }

  return (
    <div className="auth-modal-overlay" onClick={closeAuthModal} role="dialog" aria-modal="true" aria-label="Login or Sign up">
      <div className="auth-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="auth-modal__close" onClick={closeAuthModal} aria-label="Close">×</button>

        {mode === 'login' ? (
          <>
            <h2 className="auth-modal__title">Log in</h2>
            <form className="auth-form" onSubmit={handleLoginSubmit}>
              <div className="auth-form__group">
                <label htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>
              <div className="auth-form__group">
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="••••••••"
                />
              </div>
              <button type="submit" className="btn btn-primary auth-form__submit">Log in</button>
            </form>
            <p className="auth-modal__switch">
              Don’t have an account?{' '}
              <button type="button" className="auth-modal__link" onClick={() => setMode('signup')}>
                Sign up
              </button>
            </p>
          </>
        ) : (
          <>
            <h2 className="auth-modal__title">Sign up</h2>
            <form className="auth-form" onSubmit={handleSignupSubmit}>
              <div className="auth-form__group">
                <label htmlFor="signup-name">Name</label>
                <input
                  id="signup-name"
                  type="text"
                  required
                  value={signupForm.name}
                  onChange={e => setSignupForm({ ...signupForm, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="auth-form__group">
                <label htmlFor="signup-email">Email</label>
                <input
                  id="signup-email"
                  type="email"
                  required
                  value={signupForm.email}
                  onChange={e => setSignupForm({ ...signupForm, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>
              <div className="auth-form__group">
                <label htmlFor="signup-password">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  required
                  minLength={6}
                  value={signupForm.password}
                  onChange={e => setSignupForm({ ...signupForm, password: e.target.value })}
                  placeholder="••••••••"
                />
              </div>
              <div className="auth-form__group">
                <label htmlFor="signup-confirm">Confirm password</label>
                <input
                  id="signup-confirm"
                  type="password"
                  required
                  minLength={6}
                  value={signupForm.confirmPassword}
                  onChange={e => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                />
              </div>
              <button type="submit" className="btn btn-primary auth-form__submit">Sign up</button>
            </form>
            <p className="auth-modal__switch">
              Already have an account?{' '}
              <button type="button" className="auth-modal__link" onClick={() => setMode('login')}>
                Log in
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
