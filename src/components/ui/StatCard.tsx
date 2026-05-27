interface StatCardProps {
  label: string
  value: string
  trend?: string
  trendDirection?: 'up' | 'down'
}

export function StatCard({ label, value, trend, trendDirection }: StatCardProps) {
  return (
    <div className="card stat-card">
      <div className="stat-card-label">{label}</div>
      <div className="stat-card-value">{value}</div>
      {trend && (
        <div className={`stat-card-trend ${trendDirection ?? 'up'}`}>
          <span className="material-icon" style={{ fontSize: 16 }}>
            {trendDirection === 'down' ? 'trending_down' : 'trending_up'}
          </span>
          {trend}
        </div>
      )}
    </div>
  )
}
