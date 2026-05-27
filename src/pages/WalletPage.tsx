import { PageHeader } from '../components/ui/PageHeader'
import { Badge } from '../components/ui/Badge'
import { formatCurrency } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectAllAccounts, selectWalletTransactions } from '../store/selectors/financeSelectors'

export function WalletPage() {
  const walletTx = useAppSelector(selectWalletTransactions).slice(0, 4)
  const accounts = useAppSelector(selectAllAccounts)
  const linkedAccounts = accounts.filter((a) => a.type === 'Checking' || a.type === 'Savings').slice(0, 2)

  return (
    <>
      <PageHeader
        title="Wallet"
        description="Personal wallet balance and quick transfers"
        actions={
          <button type="button" className="btn btn-primary">
            <span className="material-icon">send</span>
            Send
          </button>
        }
      />

      <div className="grid-2">
        <div>
          <div className="wallet-card-visual" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ opacity: 0.9, fontSize: 13 }}>IOFinance Wallet</span>
              <span style={{ fontWeight: 600 }}>VISA</span>
            </div>
            <div>
              <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 4 }}>Available balance</div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{formatCurrency(48250.8)}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: 0.9 }}>
              <span>•••• •••• •••• 9034</span>
              <span>Jane Doe</span>
            </div>
          </div>

          <div className="card card-padded">
            <h3 style={{ margin: '0 0 16px', fontSize: 16 }}>Linked accounts</h3>
            {linkedAccounts.map((account) => (
              <div
                key={account.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="material-icon" style={{ color: 'var(--primary)' }}>
                    account_balance
                  </span>
                  {account.name}
                </div>
                <button type="button" className="btn btn-ghost" style={{ fontSize: 13 }}>
                  Transfer
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card card-padded">
          <h3 style={{ margin: '0 0 16px', fontSize: 16 }}>Recent wallet activity</h3>
          {walletTx.map((tx) => (
            <div
              key={tx.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div>
                <div style={{ fontWeight: 500 }}>{tx.description}</div>
                <Badge status={tx.status}>{tx.status}</Badge>
              </div>
              <div
                style={{
                  fontWeight: 600,
                  color: tx.amount >= 0 ? 'var(--success)' : 'var(--text-primary)',
                }}
              >
                {tx.amount >= 0 ? '+' : ''}
                {formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
