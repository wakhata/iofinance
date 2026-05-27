import { PageHeader } from '../components/ui/PageHeader'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleTheme } from '../store/slices/themeSlice'
import { setSettingsTab, type SettingsTab } from '../store/slices/uiSlice'

const tabs: SettingsTab[] = ['Profile', 'Security', 'Notifications', 'Billing']

export function SettingsPage() {
  const dispatch = useAppDispatch()
  const activeTab = useAppSelector((state) => state.ui.settingsTab)
  const theme = useAppSelector((state) => state.theme.mode)
  const user = useAppSelector((state) => state.auth.user)

  return (
    <>
      <PageHeader title="Profile settings" description="Manage your account and preferences" />

      <div className="grid-2" style={{ gridTemplateColumns: '240px 1fr' }}>
        <div className="card card-padded">
          <nav className="settings-nav">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={activeTab === tab ? 'active' : ''}
                onClick={() => dispatch(setSettingsTab(tab))}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="card card-padded">
          {activeTab === 'Profile' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
                <div className="avatar" style={{ width: 64, height: 64, fontSize: 22 }}>
                  {user?.initials ?? '?'}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 18 }}>{user?.name ?? 'Guest'}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    {user?.email ?? ''} · {user?.role ?? ''}
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="fullName">Full name</label>
                <input id="fullName" className="form-input" defaultValue={user?.name} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" className="form-input" type="email" defaultValue={user?.email} />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input id="company" className="form-input" defaultValue={user?.company} />
              </div>
              <div className="form-group">
                <label>Appearance</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
                    Current: {theme === 'light' ? 'Light' : 'Dark'} theme
                  </span>
                  <button type="button" className="btn btn-secondary" onClick={() => dispatch(toggleTheme())}>
                    <span className="material-icon">{theme === 'light' ? 'dark_mode' : 'light_mode'}</span>
                    Switch to {theme === 'light' ? 'dark' : 'light'}
                  </button>
                </div>
              </div>
              <button type="button" className="btn btn-primary">
                Save changes
              </button>
            </>
          )}

          {activeTab === 'Security' && (
            <>
              <div className="form-group">
                <label htmlFor="currentPw">Current password</label>
                <input id="currentPw" className="form-input" type="password" />
              </div>
              <div className="form-group">
                <label htmlFor="newPw">New password</label>
                <input id="newPw" className="form-input" type="password" />
              </div>
              <div className="form-group">
                <label>Two-factor authentication</label>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Authenticator app enabled</span>
                  <button type="button" className="btn btn-secondary">
                    Manage 2FA
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Notifications' && (
            <>
              {['Transaction alerts', 'Invoice reminders', 'Weekly summary', 'Security alerts'].map((item) => (
                <label
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 0',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <span>{item}</span>
                  <input type="checkbox" defaultChecked={item !== 'Weekly summary'} />
                </label>
              ))}
            </>
          )}

          {activeTab === 'Billing' && (
            <>
              <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
                IOFinance Pro — $99/month · Renews Jun 1, 2026
              </p>
              <button type="button" className="btn btn-secondary">
                Update payment method
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}
