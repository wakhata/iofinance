import { NavLink, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../store/hooks'
import { logout } from '../../store/slices/authSlice'

const navSections = [
  {
    title: 'Overview',
    links: [
      { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
      { to: '/accounts', icon: 'account_balance', label: 'Accounts' },
      { to: '/wallet', icon: 'account_balance_wallet', label: 'Wallet' },
    ],
  },
  {
    title: 'Money',
    links: [
      { to: '/transactions', icon: 'swap_horiz', label: 'Transactions' },
      { to: '/invoices', icon: 'receipt_long', label: 'Invoices' },
      { to: '/cards', icon: 'credit_card', label: 'Cards' },
    ],
  },
  {
    title: 'Insights',
    links: [{ to: '/reports', icon: 'bar_chart', label: 'Reports' }],
  },
  {
    title: 'Account',
    links: [{ to: '/settings', icon: 'settings', label: 'Settings' }],
  },
]

export function Sidebar() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">IO</div>
        <span>IOFinance</span>
      </div>
      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div key={section.title}>
            <div className="sidebar-section">{section.title}</div>
            {section.links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              >
                <span className="material-icon">{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button type="button" className="sidebar-link" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}>
          <span className="material-icon">logout</span>
          Sign out
        </button>
      </div>
    </aside>
  )
}
