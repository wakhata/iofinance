import { Link, useNavigate } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageHeader } from '../components/ui/PageHeader'
import { StatCard } from '../components/ui/StatCard'
import { Badge } from '../components/ui/Badge'
import { formatCurrency, formatDate } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import {
  selectOutstandingInvoices,
  selectRecentTransactions,
  selectRevenueChart,
  selectTotalBalance,
} from '../store/selectors/financeSelectors'

export function DashboardPage() {
  const navigate = useNavigate()
  const recent = useAppSelector(selectRecentTransactions(5))
  const revenueChart = useAppSelector(selectRevenueChart)
  const totalBalance = useAppSelector(selectTotalBalance)
  const outstandingInvoices = useAppSelector(selectOutstandingInvoices)
  const latestRevenue = revenueChart[revenueChart.length - 1]

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview of balances, cash flow, and recent activity"
        actions={
          <button type="button" className="btn btn-primary">
            <span className="material-icon">add</span>
            New transfer
          </button>
        }
      />

      <div className="stat-grid">
        <StatCard label="Total balance" value={formatCurrency(totalBalance)} trend="+12.4% vs last month" />
        <StatCard
          label="Monthly revenue"
          value={formatCurrency(latestRevenue?.revenue ?? 0)}
          trend="+8.2%"
          trendDirection="up"
        />
        <StatCard
          label="Monthly expenses"
          value={formatCurrency(latestRevenue?.expenses ?? 0)}
          trend="-3.1%"
          trendDirection="down"
        />
        <StatCard label="Pending invoices" value={formatCurrency(outstandingInvoices)} trend="4 awaiting payment" />
      </div>

      <div className="grid-2">
        <div className="card card-padded chart-card">
          <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>Revenue vs expenses</h3>
          <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)', fontSize: 13 }}>
            Last 6 months
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueChart}>
              <defs>
                <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="var(--primary)" fill="url(#revenue)" />
              <Area type="monotone" dataKey="expenses" stroke="var(--danger)" fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card card-padded">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>Quick actions</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: 'send', label: 'Send money', to: '/transactions' },
              { icon: 'receipt_long', label: 'Create invoice', to: '/invoices' },
              { icon: 'credit_card', label: 'Manage cards', to: '/cards' },
              { icon: 'bar_chart', label: 'View reports', to: '/reports' },
            ].map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="btn btn-secondary"
                style={{ flexDirection: 'column', padding: 16, height: 'auto' }}
              >
                <span className="material-icon">{action.icon}</span>
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-padded" style={{ paddingBottom: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>Recent transactions</h3>
            <Link to="/transactions" className="btn btn-ghost" style={{ fontSize: 13 }}>
              View all
            </Link>
          </div>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((tx) => (
                <tr key={tx.id} onClick={() => navigate(`/transactions/${tx.id}`)}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{tx.description}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{tx.category}</div>
                  </td>
                  <td>{formatDate(tx.date)}</td>
                  <td>
                    <Badge status={tx.status}>{tx.status}</Badge>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: tx.amount >= 0 ? 'var(--success)' : 'var(--text-primary)' }}>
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
