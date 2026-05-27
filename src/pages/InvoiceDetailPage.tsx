import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../components/ui/PageHeader'
import { Badge } from '../components/ui/Badge'
import { formatCurrency, formatDate } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectInvoiceById } from '../store/selectors/financeSelectors'

export function InvoiceDetailPage() {
  const { id } = useParams()
  const invoice = useAppSelector(selectInvoiceById(id ?? ''))

  if (!invoice) {
    return (
      <>
        <PageHeader title="Invoice not found" />
        <Link to="/invoices" className="btn btn-secondary">
          Back to invoices
        </Link>
      </>
    )
  }

  const lineItems = [
    { desc: 'Professional services — May 2026', qty: 1, rate: invoice.amount * 0.7 },
    { desc: 'Platform subscription', qty: 1, rate: invoice.amount * 0.2 },
    { desc: 'Support retainer', qty: 1, rate: invoice.amount * 0.1 },
  ]

  return (
    <>
      <PageHeader
        title={invoice.number}
        description={`Invoice for ${invoice.client}`}
        actions={
          <>
            <button type="button" className="btn btn-secondary">
              <span className="material-icon">download</span>
              PDF
            </button>
            <button type="button" className="btn btn-primary">
              Send reminder
            </button>
          </>
        }
      />

      <div className="card card-padded">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>IOFinance Inc.</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>1200 Market St, San Francisco, CA</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Badge status={invoice.status}>{invoice.status}</Badge>
            <div style={{ marginTop: 12, fontSize: 13, color: 'var(--text-secondary)' }}>
              Due {formatDate(invoice.dueDate)}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>Bill to</div>
          <div style={{ fontWeight: 600 }}>{invoice.client}</div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Qty</th>
              <th style={{ textAlign: 'right' }}>Rate</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item) => (
              <tr key={item.desc} style={{ cursor: 'default' }}>
                <td>{item.desc}</td>
                <td>{item.qty}</td>
                <td style={{ textAlign: 'right' }}>{formatCurrency(item.rate)}</td>
                <td style={{ textAlign: 'right' }}>{formatCurrency(item.rate * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 24, textAlign: 'right' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Total due</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{formatCurrency(invoice.amount)}</div>
        </div>
      </div>
    </>
  )
}
