import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import {FaBell,FaCalendarCheck,FaChartLine,FaCreditCard,FaEye,
  FaEyeSlash,FaGift,FaLock,FaPiggyBank,FaSearch,FaShieldAlt,FaSyncAlt,
  FaUnlock,FaUserCircle,FaUserShield,FaUsers,FaWifi,FaHandshake,FaCalculator,} from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const initialTransactions = [
  { id: 1, name: 'Amazon', amount: 12000, type: 'Debit', category: 'Shopping', date: 'Feb 10' },
  { id: 2, name: 'Salary', amount: 150000, type: 'Credit', category: 'Income', date: 'Feb 09' },
  { id: 3, name: 'Airtime', amount: 3000, type: 'Debit', category: 'Bills', date: 'Feb 08' },
]

const referralUsers = [
  { name: 'John', bonus: 2000 },
  { name: 'Ada', bonus: 2000 },
]

const budgetByCategory = [
  { name: 'Bills', spent: 18000, cap: 30000 },
  { name: 'Shopping', spent: 25000, cap: 40000 },
  { name: 'Transport', spent: 9000, cap: 15000 },
]

const trustedContacts = [
  { id: 1, name: 'Mama Kemi', phone: '+234 801 111 2233' },
  { id: 2, name: 'Uncle Tade', phone: '+234 809 444 1130' },
  { id: 3, name: 'Aisha Store', phone: '+234 816 992 7781' },
]

const initialScheduledBills = [
  { id: 1, title: 'Electricity', due: 'Feb 18', amount: 6500, paid: false },
  { id: 2, title: 'Internet', due: 'Feb 20', amount: 12000, paid: false },
]

const initialEscrowOrders = [
  { id: 1, item: 'Gas Cooker', buyer: 'Emeka', amount: 45000, status: 'Held' },
  { id: 2, item: 'Ankara Tote', buyer: 'Bisi', amount: 7500, status: 'Released' },
]

function Dashboard() {
  const navigate = useNavigate()
  const [balance, setBalance] = useState(210000)
  const [showBalance, setShowBalance] = useState(true)
  const [transactions] = useState(initialTransactions)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'All' | 'Credit' | 'Debit'>('All')
  const [showNotifications, setShowNotifications] = useState(false)
  const [cardFrozen, setCardFrozen] = useState(false)
  const [scheduledBills, setScheduledBills] = useState(initialScheduledBills)
  const [familyOversight, setFamilyOversight] = useState(true)
  const [lowBandwidthMode, setLowBandwidthMode] = useState(false)
  const [splitAmount, setSplitAmount] = useState(0)
  const [splitCount, setSplitCount] = useState(2)
  const [escrowOrders, setEscrowOrders] = useState(initialEscrowOrders)
  const [walletAction, setWalletAction] = useState<'topup' | 'withdraw' | null>(null)
  const [walletAmount, setWalletAmount] = useState('')
  const [walletNote, setWalletNote] = useState('')
  const [walletMessage, setWalletMessage] = useState('')

  const savingsGoal = 100000
  const currentSavings = 45000

  const cashbackRate = useMemo(() => {
    const totalDebit = transactions.filter((t) => t.type === 'Debit').reduce((sum, t) => sum + t.amount, 0)

    if (totalDebit > 100000) return 0.05
    if (totalDebit > 50000) return 0.03
    return 0.02
  }, [transactions])

  const totalCashback = useMemo(() => {
    const debitTotal = transactions.filter((t) => t.type === 'Debit').reduce((sum, t) => sum + t.amount, 0)
    return debitTotal * cashbackRate
  }, [transactions, cashbackRate])

  const referralTotal = referralUsers.reduce((sum, user) => sum + user.bonus, 0)

  const fraudScore = useMemo(() => {
    const amounts = transactions.map((t) => t.amount)
    const avg = amounts.reduce((a, b) => a + b, 0) / amounts.length
    const latest = transactions[transactions.length - 1]

    let score = 0
    if (latest.amount > avg * 3) score += 40
    if (latest.amount > 100000) score += 30

    const debitCount = transactions.filter((t) => t.type === 'Debit').length
    const creditCount = transactions.filter((t) => t.type === 'Credit').length
    if (debitCount > creditCount * 2) score += 20

    return score
  }, [transactions])

  const roundUpSavings = useMemo(() => {
    const debitTransactions = transactions.filter((t) => t.type === 'Debit')
    return debitTransactions.reduce((sum, t) => {
      const roundUp = Math.ceil(t.amount / 1000) * 1000 - t.amount
      return sum + roundUp
    }, 0)
  }, [transactions])

  const monthlyIncome = transactions.filter((t) => t.type === 'Credit').reduce((sum, t) => sum + t.amount, 0)
  const monthlyExpense = transactions.filter((t) => t.type === 'Debit').reduce((sum, t) => sum + t.amount, 0)
  const spendingRatio = monthlyExpense / (monthlyIncome || 1)

  const spendingInsight =
    spendingRatio > 0.8
      ? 'High spending detected.'
      : spendingRatio > 0.5
        ? 'Moderate spending pattern.'
        : 'Healthy spending habits.'

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = filter === 'All' || t.type === filter
      return matchesSearch && matchesFilter
    })
  }, [search, filter, transactions])

  const remainingBudget = useMemo(() => {
    return budgetByCategory.reduce((sum, item) => sum + Math.max(item.cap - item.spent, 0), 0)
  }, [])

  const splitPerPerson = useMemo(() => {
    if (splitAmount <= 0 || splitCount <= 0) return 0
    return splitAmount / splitCount
  }, [splitAmount, splitCount])

  const safetyLevel = useMemo(() => {
    if (fraudScore > 50) return 'High risk'
    if (fraudScore > 25) return 'Moderate risk'
    return 'Low risk'
  }, [fraudScore])

  const markBillAsPaid = (billId: number) => {
    setScheduledBills((prev) => prev.map((bill) => (bill.id === billId ? { ...bill, paid: true } : bill)))
  }

  const releaseEscrow = (orderId: number) => {
    setEscrowOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: 'Released' } : order)))
  }

  const openWalletAction = (action: 'topup' | 'withdraw') => {
    setWalletAction(action)
    setWalletAmount('')
    setWalletNote('')
    setWalletMessage('')
  }

  const submitWalletAction = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = Number(walletAmount)

    if (value <= 0) {
      setWalletMessage('Enter a valid amount greater than zero.')
      return
    }

    if (walletAction === 'withdraw' && value > balance) {
      setWalletMessage('Insufficient balance for this withdrawal.')
      return
    }

    if (walletAction === 'topup') {
      setBalance((prev) => prev + value)
      setWalletMessage(`Top up successful. NGN ${value.toLocaleString()} added.`)
    }

    if (walletAction === 'withdraw') {
      setBalance((prev) => prev - value)
      setWalletMessage(`Withdrawal successful. NGN ${value.toLocaleString()} sent out.`)
    }

    setWalletAmount('')
    setWalletNote('')
    setTimeout(() => {
      setWalletAction(null)
      setWalletMessage('')
    }, 900)
  }

  return (
    <div className="min-h-screen bg-slate-700 text-white">
      <Navbar />

      <div className="space-y-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1E293B] p-4 shadow-lg">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-gray-400">Dashboard</p>
            <h1 className="text-xl font-semibold text-white">Welcome Back</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-gray-700 bg-[#0F172A] px-3 py-2">
              <FaSearch className="text-gray-400" />
              <input
                type="text"
                placeholder="Quick search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-36 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className="rounded-xl border border-gray-700 bg-[#0F172A] p-2 text-gray-300 hover:text-white"
            >
              <FaBell />
            </button>
            <button
              type="button"
              className="rounded-xl border border-gray-700 bg-[#0F172A] p-2 text-gray-300 hover:text-white"
            >
              <FaUserCircle />
            </button>
          </div>
        </div>

        <div className="relative rounded-3xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-8 shadow-2xl">
          <FaCreditCard className="absolute right-6 top-6 text-3xl text-indigo-500 opacity-40" />

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Main Wallet</p>
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setShowNotifications(!showNotifications)}>
                <FaBell />
              </button>
              <button type="button" onClick={() => setShowBalance(!showBalance)}>
                {showBalance ? <FaEyeSlash /> : <FaEye />}
              </button>
              <button type="button" onClick={() => setCardFrozen(!cardFrozen)}>
                {cardFrozen ? <FaLock className="text-red-400" /> : <FaUnlock className="text-green-400" />}
              </button>
            </div>
          </div>

          <motion.h2
            key={showBalance ? 'visible' : 'hidden'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-4xl font-bold"
          >
            {showBalance ? `NGN ${balance.toLocaleString()}` : '********'}
          </motion.h2>

          <p className="mt-3 text-xs text-gray-500">Card **** 4921</p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openWalletAction('topup')}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm text-white hover:bg-indigo-500"
            >
              Top Up
            </button>
            <button
              type="button"
              onClick={() => openWalletAction('withdraw')}
              className="rounded-lg border border-indigo-400 px-3 py-1.5 text-sm text-indigo-200 hover:bg-indigo-950/40"
            >
              Withdraw
            </button>
          </div>

          {fraudScore > 50 && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-900/40 p-3 text-sm text-red-400">
              <FaShieldAlt /> High Fraud Risk ({fraudScore}/100)
            </div>
          )}

          {showNotifications && (
            <div className="mt-4 rounded-xl bg-indigo-900/30 p-3 text-sm text-indigo-200">
              Alerts: cashback updated, savings round-up applied.
            </div>
          )}
          {walletMessage && (
            <div className="mt-4 rounded-xl bg-emerald-900/30 p-3 text-sm text-emerald-200">
              {walletMessage}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
          <div className="mb-3 flex items-center gap-3">
            <FaChartLine className="text-indigo-400" />
            <p className="font-semibold">AI Spending Insight</p>
          </div>
          <p className="text-cyan-400">{spendingInsight}</p>
        </div>

        <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
          <div className="mb-3 flex items-center gap-3">
            <FaPiggyBank className="text-indigo-400" />
            <p className="font-semibold">Savings Goal</p>
          </div>
          <div className="h-3 w-full rounded-full bg-gray-700">
            <div className="h-3 rounded-full bg-indigo-500" style={{ width: `${(currentSavings / savingsGoal) * 100}%` }} />
          </div>
          <p className="mt-2 text-xs text-gray-400">NGN {currentSavings.toLocaleString()} of NGN {savingsGoal.toLocaleString()}</p>
          <p className="mt-1 text-xs text-cyan-400">Round-up Savings: NGN {roundUpSavings.toLocaleString()}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
            <FaGift className="mb-2 text-2xl text-indigo-400" />
            <p>Cashback ({(cashbackRate * 100).toFixed(0)}%)</p>
            <p className="text-2xl font-bold text-cyan-400">NGN {totalCashback.toLocaleString()}</p>
          </div>

          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
            <FaUsers className="mb-2 text-2xl text-indigo-400" />
            <p>Referral Earnings</p>
            <p className="text-2xl font-bold text-cyan-400">NGN {referralTotal.toLocaleString()}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <FaSearch className="text-gray-400" />
            <input
              type="text"
              placeholder="Search transaction..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border-b border-gray-600 bg-transparent outline-none"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'All' | 'Credit' | 'Debit')}
              className="rounded-md border border-gray-600 bg-[#0F172A] px-2 py-1 text-sm"
            >
              <option value="All">All</option>
              <option value="Credit">Credit</option>
              <option value="Debit">Debit</option>
            </select>
          </div>

          {filteredTransactions.map((tx) => (
            <div key={tx.id} className="flex justify-between border-b border-gray-700 py-2">
              <p>{tx.name}</p>
              <p className={tx.type === 'Credit' ? 'text-green-400' : 'text-red-400'}>NGN {tx.amount.toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FaCalendarCheck className="text-indigo-400" />
                <p className="font-semibold">Scheduled Bills</p>
              </div>
              <span className="text-xs text-gray-400">Auto-pay ready</span>
            </div>

            <div className="space-y-3">
              {scheduledBills.map((bill) => (
                <div key={bill.id} className="flex items-center justify-between rounded-xl border border-gray-700 bg-[#0F172A] p-3">
                  <div>
                    <p className="font-medium">{bill.title}</p>
                    <p className="text-xs text-gray-400">
                      Due {bill.due} | NGN {bill.amount.toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => markBillAsPaid(bill.id)}
                    disabled={bill.paid}
                    className={`rounded-lg px-3 py-1.5 text-sm ${
                      bill.paid ? 'bg-green-900/40 text-green-300' : 'bg-indigo-600 text-white hover:bg-indigo-500'
                    }`}
                  >
                    {bill.paid ? 'Paid' : 'Mark Paid'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
            <div className="mb-4 flex items-center gap-3">
              <FaSyncAlt className="text-indigo-400" />
              <p className="font-semibold">Budget Health</p>
            </div>
            <p className="text-sm text-gray-300">Remaining monthly budget</p>
            <p className="mt-1 text-2xl font-bold text-cyan-400">NGN {remainingBudget.toLocaleString()}</p>

            <div className="mt-4 space-y-3">
              {budgetByCategory.map((item) => (
                <div key={item.name}>
                  <div className="mb-1 flex items-center justify-between text-xs text-gray-300">
                    <span>{item.name}</span>
                    <span>
                      {item.spent.toLocaleString()} / {item.cap.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-700">
                    <div
                      className="h-2 rounded-full bg-indigo-500"
                      style={{ width: `${Math.min((item.spent / item.cap) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <FaUsers className="text-indigo-400" />
            <p className="font-semibold">Trusted Contacts</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {trustedContacts.map((contact) => (
              <div key={contact.id} className="rounded-xl border border-gray-700 bg-[#0F172A] p-3">
                <p className="font-medium">{contact.name}</p>
                <p className="mt-1 text-xs text-gray-400">{contact.phone}</p>
                <button
                  type="button"
                  onClick={() => navigate('/send-money', { state: { recipient: contact.phone } })}
                  className="mt-3 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm hover:bg-indigo-500"
                >
                  Send Money
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
            <div className="mb-3 flex items-center gap-3">
              <FaUserShield className="text-indigo-400" />
              <p className="font-semibold">Family Oversight</p>
            </div>
            <p className="text-sm text-gray-300">Status: {familyOversight ? 'Enabled' : 'Disabled'}</p>
            <p className="mt-1 text-xs text-gray-400">Guardian: +234 803 222 1020</p>
            <button
              type="button"
              onClick={() => setFamilyOversight((prev) => !prev)}
              className="mt-3 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm hover:bg-indigo-500"
            >
              {familyOversight ? 'Disable Oversight' : 'Enable Oversight'}
            </button>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <FaShieldAlt className="text-cyan-400" />
              <span className="text-cyan-300">Current Safety Level: {safetyLevel}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
            <div className="mb-3 flex items-center gap-3">
              <FaWifi className="text-indigo-400" />
              <p className="font-semibold">Network Mode</p>
            </div>
            <p className="text-sm text-gray-300">
              {lowBandwidthMode ? 'Low bandwidth mode is active.' : 'Standard mode is active.'}
            </p>
            <button
              type="button"
              onClick={() => setLowBandwidthMode((prev) => !prev)}
              className="mt-3 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm hover:bg-indigo-500"
            >
              {lowBandwidthMode ? 'Switch to Standard' : 'Enable Low Bandwidth'}
            </button>
            <p className="mt-3 text-xs text-gray-400">Optimizes image quality and reduces background sync usage.</p>
          </div>

          <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
            <div className="mb-3 flex items-center gap-3">
              <FaCalculator className="text-indigo-400" />
              <p className="font-semibold">Quick Bill Split</p>
            </div>
            <div className="space-y-2">
              <input
                type="number"
                min={0}
                value={splitAmount}
                onChange={(e) => setSplitAmount(Number(e.target.value))}
                placeholder="Total amount"
                className="w-full rounded-md border border-gray-700 bg-[#0F172A] px-2 py-1.5 text-sm outline-none"
              />
              <input
                type="number"
                min={1}
                value={splitCount}
                onChange={(e) => setSplitCount(Number(e.target.value))}
                placeholder="Number of people"
                className="w-full rounded-md border border-gray-700 bg-[#0F172A] px-2 py-1.5 text-sm outline-none"
              />
            </div>
            <p className="mt-3 text-sm text-cyan-300">Each person pays: NGN {splitPerPerson.toFixed(2)}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#1E293B] p-6 shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <FaHandshake className="text-indigo-400" />
            <p className="font-semibold">Escrow Orders</p>
          </div>
          <div className="space-y-3">
            {escrowOrders.map((order) => (
              <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-700 bg-[#0F172A] p-3">
                <div>
                  <p className="font-medium">{order.item}</p>
                  <p className="text-xs text-gray-400">
                    Buyer: {order.buyer} | NGN {order.amount.toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={order.status === 'Released'}
                  onClick={() => releaseEscrow(order.id)}
                  className={`rounded-lg px-3 py-1.5 text-sm ${
                    order.status === 'Released' ? 'bg-green-900/40 text-green-300' : 'bg-indigo-600 hover:bg-indigo-500'
                  }`}
                >
                  {order.status === 'Released' ? 'Released' : 'Release Funds'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {walletAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <section className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0F172A] p-5 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-white">
                {walletAction === 'topup' ? 'Top Up Wallet' : 'Withdraw Funds'}
              </h2>
              <button
                type="button"
                onClick={() => setWalletAction(null)}
                className="rounded-md border border-slate-600 px-2 py-1 text-xs text-slate-300"
              >
                Close
              </button>
            </div>

            <form className="mt-4 space-y-3" onSubmit={submitWalletAction}>
              <div>
                <label htmlFor="walletAmount" className="text-sm text-slate-300">
                  Amount (NGN)
                </label>
                <input
                  id="walletAmount"
                  type="number"
                  min={1}
                  value={walletAmount}
                  onChange={(e) => setWalletAmount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-600 bg-[#111827] px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
                  required
                />
              </div>

              <div>
                <label htmlFor="walletNote" className="text-sm text-slate-300">
                  Note (optional)
                </label>
                <input
                  id="walletNote"
                  value={walletNote}
                  onChange={(e) => setWalletNote(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-600 bg-[#111827] px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
                  placeholder={walletAction === 'topup' ? 'e.g. cash deposit' : 'e.g. transfer to bank'}
                />
              </div>

              <div className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-300">
                Available balance: NGN {balance.toLocaleString()}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                {walletAction === 'topup' ? 'Confirm Top Up' : 'Confirm Withdrawal'}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default Dashboard
