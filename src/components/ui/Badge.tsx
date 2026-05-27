import type { ReactNode } from 'react'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'primary'

const statusMap: Record<string, BadgeVariant> = {
  completed: 'success',
  paid: 'success',
  pending: 'warning',
  overdue: 'danger',
  failed: 'danger',
  draft: 'neutral',
}

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  status?: string
}

export function Badge({ children, variant, status }: BadgeProps) {
  const resolved = variant ?? (status ? statusMap[status] : 'neutral') ?? 'neutral'
  return <span className={`badge badge-${resolved}`}>{children}</span>
}
