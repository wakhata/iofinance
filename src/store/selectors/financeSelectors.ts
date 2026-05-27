import type { RootState } from '../index'

export const selectAllTransactions = (state: RootState) => state.finance.transactions
export const selectTransactionById = (id: string) => (state: RootState) =>
  state.finance.transactions.find((t) => t.id === id)
export const selectRecentTransactions = (limit: number) => (state: RootState) =>
  state.finance.transactions.slice(0, limit)
export const selectAllInvoices = (state: RootState) => state.finance.invoices
export const selectInvoiceById = (id: string) => (state: RootState) =>
  state.finance.invoices.find((i) => i.id === id)
export const selectAllAccounts = (state: RootState) => state.finance.accounts
export const selectAllCards = (state: RootState) => state.finance.cards
export const selectRevenueChart = (state: RootState) => state.finance.revenueChart
export const selectCategorySpend = (state: RootState) => state.finance.categorySpend
export const selectTotalBalance = (state: RootState) =>
  state.finance.accounts.reduce((sum, a) => sum + a.balance, 0)
export const selectOutstandingInvoices = (state: RootState) =>
  state.finance.invoices
    .filter((i) => i.status === 'pending' || i.status === 'overdue')
    .reduce((sum, i) => sum + i.amount, 0)
export const selectOverdueInvoices = (state: RootState) =>
  state.finance.invoices.filter((i) => i.status === 'overdue').reduce((sum, i) => sum + i.amount, 0)
export const selectPaidInvoicesThisMonth = (state: RootState) =>
  state.finance.invoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0)
export const selectWalletTransactions = (state: RootState) =>
  state.finance.transactions.filter(
    (t) => t.account.includes('Checking') || t.category === 'FX',
  )
