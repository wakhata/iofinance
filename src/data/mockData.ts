export interface Transaction {
  id: string
  date: string
  description: string
  category: string
  amount: number
  status: 'completed' | 'pending' | 'failed'
  account: string
  merchant?: string
}

export interface Invoice {
  id: string
  number: string
  client: string
  amount: number
  dueDate: string
  status: 'paid' | 'pending' | 'overdue' | 'draft'
}

export interface Account {
  id: string
  name: string
  type: string
  balance: number
  currency: string
  lastActivity: string
}

export interface Card {
  id: string
  label: string
  last4: string
  expiry: string
  type: 'visa' | 'mastercard'
  variant: 'standard' | 'platinum' | 'gold'
  limit: number
  spent: number
}

export const transactions: Transaction[] = [
  { id: 'tx-001', date: '2026-05-27', description: 'Stripe payout', category: 'Transfer', amount: 4250.0, status: 'completed', account: 'Business Checking', merchant: 'Stripe' },
  { id: 'tx-002', date: '2026-05-26', description: 'AWS Infrastructure', category: 'Software', amount: -892.4, status: 'completed', account: 'Business Checking', merchant: 'Amazon Web Services' },
  { id: 'tx-003', date: '2026-05-26', description: 'Payroll — May', category: 'Payroll', amount: -18420.0, status: 'completed', account: 'Business Checking' },
  { id: 'tx-004', date: '2026-05-25', description: 'Client wire — Acme Corp', category: 'Income', amount: 12000.0, status: 'completed', account: 'Business Checking', merchant: 'Acme Corp' },
  { id: 'tx-005', date: '2026-05-25', description: 'Office lease', category: 'Rent', amount: -3200.0, status: 'pending', account: 'Business Checking' },
  { id: 'tx-006', date: '2026-05-24', description: 'Card payment failed', category: 'Payment', amount: -450.0, status: 'failed', account: 'Corporate Card' },
  { id: 'tx-007', date: '2026-05-24', description: 'FX conversion EUR→USD', category: 'FX', amount: 5600.0, status: 'completed', account: 'FX Reserve' },
  { id: 'tx-008', date: '2026-05-23', description: 'HubSpot subscription', category: 'Software', amount: -890.0, status: 'completed', account: 'Business Checking', merchant: 'HubSpot' },
]

export const invoices: Invoice[] = [
  { id: 'inv-101', number: 'INV-2026-0142', client: 'Acme Corporation', amount: 12400, dueDate: '2026-06-15', status: 'pending' },
  { id: 'inv-102', number: 'INV-2026-0141', client: 'Northwind Traders', amount: 8750, dueDate: '2026-05-20', status: 'overdue' },
  { id: 'inv-103', number: 'INV-2026-0140', client: 'Globex LLC', amount: 3200, dueDate: '2026-05-10', status: 'paid' },
  { id: 'inv-104', number: 'INV-2026-0139', client: 'Initech', amount: 15600, dueDate: '2026-06-01', status: 'pending' },
  { id: 'inv-105', number: 'INV-2026-0138', client: 'Umbrella Inc', amount: 4900, dueDate: '2026-05-28', status: 'draft' },
]

export const accounts: Account[] = [
  { id: 'acc-1', name: 'Business Checking', type: 'Checking', balance: 284920.45, currency: 'USD', lastActivity: '2026-05-27' },
  { id: 'acc-2', name: 'Savings Reserve', type: 'Savings', balance: 150000.0, currency: 'USD', lastActivity: '2026-05-20' },
  { id: 'acc-3', name: 'FX Reserve', type: 'Multi-currency', balance: 45200.0, currency: 'EUR', lastActivity: '2026-05-24' },
  { id: 'acc-4', name: 'Payroll Account', type: 'Checking', balance: 42180.0, currency: 'USD', lastActivity: '2026-05-26' },
]

export const cards: Card[] = [
  { id: 'card-1', label: 'Corporate Card', last4: '4821', expiry: '09/28', type: 'visa', variant: 'platinum', limit: 50000, spent: 18420 },
  { id: 'card-2', label: 'Team Expenses', last4: '9034', expiry: '03/27', type: 'mastercard', variant: 'standard', limit: 15000, spent: 6240 },
  { id: 'card-3', label: 'Executive Card', last4: '7712', expiry: '11/29', type: 'visa', variant: 'gold', limit: 100000, spent: 32100 },
]

export const revenueChart = [
  { month: 'Jan', revenue: 42000, expenses: 28000 },
  { month: 'Feb', revenue: 48000, expenses: 31000 },
  { month: 'Mar', revenue: 52000, expenses: 29500 },
  { month: 'Apr', revenue: 61000, expenses: 34000 },
  { month: 'May', revenue: 58000, expenses: 32000 },
  { month: 'Jun', revenue: 67000, expenses: 35500 },
]

export const categorySpend = [
  { name: 'Payroll', value: 42 },
  { name: 'Software', value: 18 },
  { name: 'Rent', value: 15 },
  { name: 'Marketing', value: 12 },
  { name: 'Other', value: 13 },
]

export function formatCurrency(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
