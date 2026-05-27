import { createSlice } from '@reduxjs/toolkit'
import {
  accounts as initialAccounts,
  cards as initialCards,
  categorySpend,
  invoices as initialInvoices,
  revenueChart,
  transactions as initialTransactions,
  type Account,
  type Card,
  type Invoice,
  type Transaction,
} from '../../data/mockData'

interface FinanceState {
  transactions: Transaction[]
  invoices: Invoice[]
  accounts: Account[]
  cards: Card[]
  revenueChart: typeof revenueChart
  categorySpend: typeof categorySpend
}

const initialState: FinanceState = {
  transactions: initialTransactions,
  invoices: initialInvoices,
  accounts: initialAccounts,
  cards: initialCards,
  revenueChart,
  categorySpend,
}

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {},
})

export default financeSlice.reducer
