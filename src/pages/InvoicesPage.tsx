import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../components/ui/PageHeader'
import { Badge } from '../components/ui/Badge'
import { formatCurrency, formatDate } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import {
  selectAllInvoices,
  selectOutstandingInvoices,
  selectOverdueInvoices,
  selectPaidInvoicesThisMonth,
} from '../store/selectors/financeSelectors'

export function InvoicesPage() {
  const navigate = useNavigate()
  const invoices = useAppSelector(selectAllInvoices)
  const outstanding = useAppSelector(selectOutstandingInvoices)
  const overdue = useAppSelector(selectOverdueInvoices)
  const paid = useAppSelector(selectPaidInvoicesThisMonth)

  return (
    <>
      <PageHeader
        title="Invoices"
        description="Manage billing and client invoices"
        actions={
          <button type="button" className="btn btn-primary">
            <span className="material-icon">add</span>
            New invoice
          </button>
        }
      />

      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="card stat-card">
          <div className="stat-card-label">Outstanding</div>
          <div className="stat-card-value">{formatCurrency(outstanding)}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-card-label">Overdue</div>
          <div className="stat-card-value" style={{ color: 'var(--danger)' }}>
            {formatCurrency(overdue)}
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-card-label">Paid this month</div>
          <div className="stat-card-value">{formatCurrency(paid)}</div>
        </div>
      </div>

      <div className="card">
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Client</th>
                <th>Due date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} onClick={() => navigate(`/invoices/${inv.id}`)}>
                  <td style={{ fontWeight: 500 }}>{inv.number}</td>
                  <td>{inv.client}</td>
                  <td>{formatDate(inv.dueDate)}</td>
                  <td>
                    <Badge status={inv.status}>{inv.status}</Badge>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatCurrency(inv.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
