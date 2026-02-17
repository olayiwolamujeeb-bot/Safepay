import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import TransactionCard from '../components/TransactionCard'

type TransactionStatus = 'Successful' | 'Pending' | 'Failed'
type TransactionType = 'Credit' | 'Debit'

type TransactionItem = {
  id: number
  title: string
  amount: number
  date: string
  status: TransactionStatus
  type: TransactionType
  channel: 'Wallet' | 'Escrow' | 'Bank Transfer'
}

const transactions: TransactionItem[] = [
  { id: 1, title: 'Transfer to Mama Kemi', amount: 12000, date: '2026-02-13T10:45:00', status: 'Successful', type: 'Debit', channel: 'Wallet' },
  { id: 2, title: 'Escrow Payment - Gas Cooker', amount: 45000, date: '2026-02-12T15:10:00', status: 'Pending', type: 'Debit', channel: 'Escrow' },
  { id: 3, title: 'Received from Tunde', amount: 20000, date: '2026-02-12T09:32:00', status: 'Successful', type: 'Credit', channel: 'Bank Transfer' },
  { id: 4, title: 'Transfer Reversal', amount: 6500, date: '2026-02-11T13:22:00', status: 'Failed', type: 'Credit', channel: 'Wallet' },
  { id: 5, title: 'Utility Bill Payment', amount: 9500, date: '2026-02-10T19:10:00', status: 'Successful', type: 'Debit', channel: 'Wallet' },
  { id: 6, title: 'Escrow Refund - Chair', amount: 17000, date: '2026-02-09T11:05:00', status: 'Successful', type: 'Credit', channel: 'Escrow' },
]

const formatCurrency = (amount: number) => `NGN ${amount.toLocaleString()}`
const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

function Transactions() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | TransactionStatus>('All')
  const [typeFilter, setTypeFilter] = useState<'All' | TransactionType>('All')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [exportMessage, setExportMessage] = useState('')

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const q = search.trim().toLowerCase()
      const searchMatch =
        q.length === 0 ||
        item.title.toLowerCase().includes(q) ||
        item.channel.toLowerCase().includes(q)
      const statusMatch = statusFilter === 'All' || item.status === statusFilter
      const typeMatch = typeFilter === 'All' || item.type === typeFilter
      const txDate = new Date(item.date)
      const fromMatch = fromDate ? txDate >= new Date(`${fromDate}T00:00:00`) : true
      const toMatch = toDate ? txDate <= new Date(`${toDate}T23:59:59`) : true
      return searchMatch && statusMatch && typeMatch && fromMatch && toMatch
    })
  }, [fromDate, search, statusFilter, toDate, typeFilter])

  const totals = useMemo(() => {
    const credits = filteredTransactions
      .filter((item) => item.type === 'Credit')
      .reduce((sum, item) => sum + item.amount, 0)
    const debits = filteredTransactions
      .filter((item) => item.type === 'Debit')
      .reduce((sum, item) => sum + item.amount, 0)
    const pending = filteredTransactions.filter((item) => item.status === 'Pending').length
    return { credits, debits, pending }
  }, [filteredTransactions])

  const selectedTransaction = useMemo(
    () => filteredTransactions.find((item) => item.id === selectedId) ?? null,
    [filteredTransactions, selectedId],
  )

  const resetFilters = () => {
    setSearch('')
    setStatusFilter('All')
    setTypeFilter('All')
    setFromDate('')
    setToDate('')
  }

  const exportStatement = () => {
    setExportMessage(`Statement prepared for ${filteredTransactions.length} transaction(s).`)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl text-white font-bold">Transactions</h1>
            <p className="mt-1 text-sm text-white font-bold">Clear receipts and history for every payment action.</p>
          </div>
          <button
            type="button"
            onClick={exportStatement}
            className="rounded-xl bg-safepay-900 px-4 py-2 text-sm font-semibold text-white hover:bg-safepay-700"
          >
            Export Statement
          </button>
        </div>

        {exportMessage && (
          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {exportMessage}
          </p>
        )}

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-6">
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title or channel"
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as 'All' | TransactionStatus)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="All">All Status</option>
              <option value="Successful">Successful</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value as 'All' | TransactionType)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="All">All Types</option>
              <option value="Credit">Credit</option>
              <option value="Debit">Debit</option>
            </select>
            <input
              type="date"
              value={fromDate}
              onChange={(event) => setFromDate(event.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="date"
              value={toDate}
              onChange={(event) => setToDate(event.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Reset
            </button>
          </div>
        </section>

        <section className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
            <p className="text-slate-500">Total Credits</p>
            <p className="mt-1 text-lg font-semibold text-emerald-700">{formatCurrency(totals.credits)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
            <p className="text-slate-500">Total Debits</p>
            <p className="mt-1 text-lg font-semibold text-rose-700">{formatCurrency(totals.debits)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
            <p className="text-slate-500">Pending Count</p>
            <p className="mt-1 text-lg font-semibold text-amber-700">{totals.pending}</p>
          </div>
        </section>

        <section className="mt-5 grid gap-3 md:grid-cols-2">
          {filteredTransactions.map((item) => (
            <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className="text-left">
              <TransactionCard
                title={item.title}
                amount={`${item.type === 'Credit' ? '+' : '-'} ${formatCurrency(item.amount)}`}
                date={formatDate(item.date)}
                status={item.status}
              />
            </button>
          ))}
          {filteredTransactions.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 md:col-span-2">
              No transactions found with the current filters.
            </div>
          )}
        </section>

        {selectedTransaction && (
          <section className="mt-5 rounded-2xl border border-safepay-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-safepay-900">Transaction Details</h2>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-md border border-slate-300 px-2 py-1 text-xs text-slate-700"
              >
                Close
              </button>
            </div>
            <div className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              <p>Title: <span className="font-medium">{selectedTransaction.title}</span></p>
              <p>Amount: <span className="font-medium">{formatCurrency(selectedTransaction.amount)}</span></p>
              <p>Status: <span className="font-medium">{selectedTransaction.status}</span></p>
              <p>Type: <span className="font-medium">{selectedTransaction.type}</span></p>
              <p>Channel: <span className="font-medium">{selectedTransaction.channel}</span></p>
              <p>Date: <span className="font-medium">{formatDate(selectedTransaction.date)}</span></p>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default Transactions
