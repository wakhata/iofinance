import { PageHeader } from '../components/ui/PageHeader'
import { formatCurrency } from '../data/mockData'
import { useAppSelector } from '../store/hooks'
import { selectAllCards } from '../store/selectors/financeSelectors'

export function CardsPage() {
  const cards = useAppSelector(selectAllCards)

  return (
    <>
      <PageHeader
        title="Card management"
        description="Corporate cards, limits, and spending controls"
        actions={
          <button type="button" className="btn btn-primary">
            <span className="material-icon">add_card</span>
            Issue card
          </button>
        }
      />

      <div className="grid-3">
        {cards.map((card) => {
          const usage = Math.round((card.spent / card.limit) * 100)
          return (
            <div key={card.id}>
              <div className={`wallet-card-visual ${card.variant}`} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, opacity: 0.9, textTransform: 'capitalize' }}>
                    {card.variant}
                  </span>
                  <span style={{ fontWeight: 600 }}>{card.type.toUpperCase()}</span>
                </div>
                <div style={{ fontSize: 18, letterSpacing: 2 }}>•••• •••• •••• {card.last4}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: 0.9 }}>
                  <span>{card.label}</span>
                  <span>Exp {card.expiry}</span>
                </div>
              </div>
              <div className="card card-padded">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Spent</span>
                  <span style={{ fontWeight: 600 }}>{formatCurrency(card.spent)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Limit</span>
                  <span>{formatCurrency(card.limit)}</span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: 'var(--bg-app)',
                    borderRadius: 999,
                    overflow: 'hidden',
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${usage}%`,
                      background: usage > 80 ? 'var(--danger)' : 'var(--primary)',
                      borderRadius: 999,
                    }}
                  />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{usage}% of limit used</div>
                <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-secondary" style={{ flex: 1, fontSize: 13 }}>
                    Freeze
                  </button>
                  <button type="button" className="btn btn-ghost btn-icon">
                    <span className="material-icon">settings</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
