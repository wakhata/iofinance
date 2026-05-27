import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../components/ui/PageHeader'
import { Badge } from '../components/ui/Badge'
import { formatCurrency, formatDate } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectTransactionById } from '../store/selectors/financeSelectors'

export function TransactionDetailPage() {
  const { id } = useParams()
  const tx = useAppSelector(selectTransactionById(id ?? ''))

  if (!tx) {
    return (
      <>
        <PageHeader title="Payment not found" />
        <Link to="/transactions" className="btn btn-secondary">
          Back to transactions
        </Link>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Payment details"
        description={tx.id}
        actions={
          <Link to="/transactions" className="btn btn-secondary">
            <span className="material-icon">arrow_back</span>
            Back
          </Link>
        }
      />

      <div className="grid-2">
        <div className="card card-padded">
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: tx.amount >= 0 ? 'var(--success)' : 'var(--text-primary)',
              }}
            >
              {tx.amount >= 0 ? '+' : ''}
              {formatCurrency(tx.amount)}
            </div>
            <Badge status={tx.status}>{tx.status}</Badge>
          </div>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '20px 0' }} />
          {[
            ['Description', tx.description],
            ['Category', tx.category],
            ['Account', tx.account],
            ['Date', formatDate(tx.date)],
            ['Merchant', tx.merchant ?? '—'],
            ['Reference', tx.id.toUpperCase()],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
              <span style={{ fontWeight: 500 }}>{value}</span>
            </div>
          ))}
        </div>

        <div className="card card-padded">
          <h3 style={{ margin: '0 0 16px', fontSize: 16 }}>Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className="btn btn-secondary">
              <span className="material-icon">receipt</span>
              Download receipt
            </button>
            <button type="button" className="btn btn-secondary">
              <span className="material-icon">flag</span>
              Report issue
            </button>
            <button type="button" className="btn btn-secondary">
              <span className="material-icon">content_copy</span>
              Copy reference
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
