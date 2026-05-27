import { PageHeader } from '../components/ui/PageHeader'
import { StatCard } from '../components/ui/StatCard'
import { formatCurrency, formatDate } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectAllAccounts, selectTotalBalance } from '../store/selectors/financeSelectors'

export function AccountsPage() {
  const accounts = useAppSelector(selectAllAccounts)
  const total = useAppSelector(selectTotalBalance)
  const primary = accounts[0]

  return (
    <>
      <PageHeader
        title="Accounts & balance"
        description="Corporate accounts, savings, and multi-currency balances"
        actions={
          <button type="button" className="btn btn-primary">
            <span className="material-icon">add</span>
            Open account
          </button>
        }
      />

      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        <StatCard label="Total assets" value={formatCurrency(total)} trend="Across 4 accounts" />
        <StatCard
          label="Primary checking"
          value={formatCurrency(primary?.balance ?? 0)}
          trend={primary?.name ?? ''}
        />
      </div>

      <div className="grid-2">
        {accounts.map((account) => (
          <div key={account.id} className="card card-padded">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16 }}>{account.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{account.type}</div>
              </div>
              <span className="material-icon" style={{ color: 'var(--primary)' }}>
                account_balance
              </span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
              {formatCurrency(account.balance, account.currency)}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Last activity {formatDate(account.lastActivity)}
            </div>
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1 }}>
                Transfer
              </button>
              <button type="button" className="btn btn-ghost btn-icon">
                <span className="material-icon">more_vert</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
