import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { toggleTheme } from '../../store/slices/themeSlice'
import { setSearchQuery } from '../../store/slices/uiSlice'

export function Header() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.theme.mode)
  const searchQuery = useAppSelector((state) => state.ui.searchQuery)
  const user = useAppSelector((state) => state.auth.user)

  return (
    <header className="app-header">
      <div className="header-search">
        <span className="material-icon" style={{ color: 'var(--text-muted)' }}>
          search
        </span>
        <input
          type="search"
          placeholder="Search transactions, invoices..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>
      <div className="header-actions">
        <button type="button" className="btn btn-ghost btn-icon" aria-label="Notifications">
          <span className="material-icon">notifications</span>
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={() => dispatch(toggleTheme())}
          aria-label="Toggle theme"
        >
          <span className="material-icon">{theme === 'light' ? 'dark_mode' : 'light_mode'}</span>
        </button>
        <Link to="/settings" className="header-user">
          <div className="avatar">{user?.initials ?? '?'}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{user?.name ?? 'Guest'}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{user?.role ?? ''}</div>
          </div>
        </Link>
      </div>
    </header>
  )
}
