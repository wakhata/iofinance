import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageHeader } from '../components/ui/PageHeader'
import { StatCard } from '../components/ui/StatCard'
import { formatCurrency } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectCategorySpend, selectRevenueChart } from '../store/selectors/financeSelectors'

const COLORS = ['#1a56db', '#7c3aed', '#057a55', '#c27803', '#6b7280']

export function ReportsPage() {
  const revenueChart = useAppSelector(selectRevenueChart)
  const categorySpend = useAppSelector(selectCategorySpend)

  return (
    <>
      <PageHeader
        title="Reports & metrics"
        description="Financial performance, spend breakdown, and KPIs"
        actions={
          <button type="button" className="btn btn-secondary">
            <span className="material-icon">calendar_today</span>
            May 2026
          </button>
        }
      />

      <div className="stat-grid">
        <StatCard label="Net income (YTD)" value={formatCurrency(186400)} trend="+18.2% YoY" />
        <StatCard label="Burn rate" value={formatCurrency(32000)} trend="Monthly avg" trendDirection="down" />
        <StatCard label="Runway" value="14 mo" trend="At current burn" />
        <StatCard label="Gross margin" value="44.8%" trend="+2.1 pts" />
      </div>

      <div className="grid-2">
        <div className="card card-padded chart-card">
          <h3 style={{ margin: '0 0 20px', fontSize: 16 }}>Monthly revenue</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="revenue" fill="var(--primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card card-padded chart-card">
          <h3 style={{ margin: '0 0 20px', fontSize: 16 }}>Spend by category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={categorySpend}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
              >
                {categorySpend.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 8 }}>
            {categorySpend.map((cat, i) => (
              <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: COLORS[i % COLORS.length],
                  }}
                />
                {cat.name} ({cat.value}%)
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
