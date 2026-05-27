import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../components/ui/PageHeader'
import { Badge } from '../components/ui/Badge'
import { formatCurrency, formatDate } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectAllTransactions } from '../store/selectors/financeSelectors'

export function TransactionsPage() {
  const navigate = useNavigate()
  const transactions = useAppSelector(selectAllTransactions)
  const searchQuery = useAppSelector((state) => state.ui.searchQuery)

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return transactions
    return transactions.filter(
      (tx) =>
        tx.description.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.account.toLowerCase().includes(q) ||
        tx.merchant?.toLowerCase().includes(q),
    )
  }, [transactions, searchQuery])

  return (
    <>
      <PageHeader
        title="Transactions"
        description="Full ledger of payments, transfers, and activity"
        actions={
          <>
            <button type="button" className="btn btn-secondary">
              <span className="material-icon">filter_list</span>
              Filter
            </button>
            <button type="button" className="btn btn-secondary">
              <span className="material-icon">download</span>
              Export
            </button>
          </>
        }
      />

      <div className="card">
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Account</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} onClick={() => navigate(`/transactions/${tx.id}`)}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{tx.description}</div>
                    {tx.merchant && (
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{tx.merchant}</div>
                    )}
                  </td>
                  <td>{tx.category}</td>
                  <td>{tx.account}</td>
                  <td>{formatDate(tx.date)}</td>
                  <td>
                    <Badge status={tx.status}>{tx.status}</Badge>
                  </td>
                  <td
                    style={{
                      textAlign: 'right',
                      fontWeight: 600,
                      color: tx.amount >= 0 ? 'var(--success)' : 'var(--text-primary)',
                    }}
                  >
                    {tx.amount >= 0 ? '+' : ''}
                    {formatCurrency(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
