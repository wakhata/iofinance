import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { login } from '../store/slices/authSlice'

export function LoginPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const [email, setEmail] = useState('jane@iofinance.app')
  const [password, setPassword] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    dispatch(login({ email }))
    navigate('/dashboard')
  }

  return (
    <div className="auth-page">
      <div className="auth-hero">
        <div>
          <div className="sidebar-brand-icon" style={{ marginBottom: 32 }}>
            IO
          </div>
          <h2>Modern banking for teams that move fast</h2>
          <p style={{ opacity: 0.85, maxWidth: 400 }}>
            Corporate banking, wallets, trading insights, and payments — in one unified platform.
          </p>
        </div>
        <p style={{ opacity: 0.6, fontSize: 13 }}>© 2026 IOFinance. Inspired by IOFinance UI Kit.</p>
      </div>
      <div className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h1>Welcome back</h1>
          <p className="subtitle">Sign in to your IOFinance account</p>
          <div className="form-group">
            <label htmlFor="email">Work email</label>
            <input
              id="email"
              className="form-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <a href="#" style={{ fontSize: 13, color: 'var(--primary)' }}>
              Forgot password?
            </a>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Sign in
          </button>
          <p style={{ marginTop: 24, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13 }}>
            No account? <a href="#" style={{ color: 'var(--primary)' }}>Request access</a>
          </p>
        </form>
      </div>
    </div>
  )
}
