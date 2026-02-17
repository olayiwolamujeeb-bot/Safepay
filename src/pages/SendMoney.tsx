import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'

type SendMoneyLocationState = {
  recipient?: string
}

type TransferMode = 'instant' | 'scheduled'

const quickRecipients = [
  '+234 801 111 2233',
  '+234 809 444 1130',
  '+234 816 992 7781',
]

function SendMoney() {
  const location = useLocation()
  const state = location.state as SendMoneyLocationState | null

  const [recipient, setRecipient] = useState(state?.recipient ?? '')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [pin, setPin] = useState('')
  const [mode, setMode] = useState<TransferMode>('instant')
  const [scheduledDate, setScheduledDate] = useState('')
  const [saveRecipient, setSaveRecipient] = useState(false)
  const [status, setStatus] = useState('')

  const numericAmount = Number(amount) || 0

  const fee = useMemo(() => {
    if (numericAmount <= 0) return 0
    return Math.min(Math.round(numericAmount * 0.005), 500)
  }, [numericAmount])

  const totalDebit = numericAmount + fee

  const riskMessage = useMemo(() => {
    if (numericAmount >= 200000) return 'Large transfer detected. Confirm recipient identity before sending.'
    if (!recipient.startsWith('+234') && recipient.length > 0) return 'Recipient format looks unusual. Recheck before confirming.'
    return ''
  }, [numericAmount, recipient])

  const canSubmit =
    recipient.trim().length > 0 &&
    numericAmount > 0 &&
    pin.trim().length === 4 &&
    (mode === 'instant' || scheduledDate.trim().length > 0)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) return

    const whenText = mode === 'instant' ? 'now' : `for ${scheduledDate}`
    const saveText = saveRecipient ? ' Recipient saved.' : ''
    setStatus(`Transfer scheduled ${whenText}. Total debit: NGN ${totalDebit.toLocaleString()}.${saveText}`)

    setAmount('')
    setNote('')
    setPin('')
    setScheduledDate('')
    setSaveRecipient(false)
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:grid lg:grid-cols-[1fr_0.85fr] lg:gap-6 lg:space-y-0">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="font-display text-3xl text-safepay-900">Send Money</h1>
          <p className="mt-1 text-sm text-slate-600">Fast transfers with fee preview, fraud checks, and schedule options.</p>

          {status && <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{status}</p>}

          <div className="mt-4 flex flex-wrap gap-2">
            {quickRecipients.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRecipient(item)}
                className="rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs text-slate-700 hover:bg-slate-200"
              >
                {item}
              </button>
            ))}
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="recipient" className="block text-sm font-medium text-slate-700">Recipient</label>
              <input
                id="recipient"
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                placeholder="Phone number or SafePay ID"
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-slate-700">Amount</label>
                <input
                  id="amount"
                  type="number"
                  min={1}
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="e.g. 5000"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                  required
                />
              </div>

              <div>
                <label htmlFor="pin" className="block text-sm font-medium text-slate-700">4-digit PIN</label>
                <input
                  id="pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={pin}
                  onChange={(event) => setPin(event.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="0000"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="note" className="block text-sm font-medium text-slate-700">Transfer Note (optional)</label>
              <input
                id="note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="e.g. rent contribution"
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
              />
            </div>

            <div className="rounded-xl border border-slate-300 p-3">
              <p className="text-sm font-medium text-slate-700">Transfer Mode</p>
              <div className="mt-2 flex gap-3">
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="radio" checked={mode === 'instant'} onChange={() => setMode('instant')} />
                  Instant
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="radio" checked={mode === 'scheduled'} onChange={() => setMode('scheduled')} />
                  Schedule
                </label>
              </div>
              {mode === 'scheduled' && (
                <input
                  type="date"
                  value={scheduledDate}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(event) => setScheduledDate(event.target.value)}
                  className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" checked={saveRecipient} onChange={(event) => setSaveRecipient(event.target.checked)} />
              Save recipient for quick transfers
            </label>

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full rounded-xl bg-safepay-900 px-4 py-3 font-semibold text-white hover:bg-safepay-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm Transfer
            </button>
          </form>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl text-safepay-900">Transfer Summary</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Recipient</span>
              <span className="font-medium text-slate-900">{recipient || '--'}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Amount</span>
              <span className="font-medium text-slate-900">NGN {numericAmount.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Fee (0.5%, max NGN 500)</span>
              <span className="font-medium text-slate-900">NGN {fee.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-slate-600">
              <span>Total Debit</span>
              <span className="text-base font-semibold text-safepay-900">NGN {totalDebit.toLocaleString()}</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              Mode: {mode === 'instant' ? 'Instant' : `Scheduled (${scheduledDate || 'Date not selected'})`}
              {note ? ` | Note: ${note}` : ''}
            </div>
            {riskMessage && <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-700">{riskMessage}</div>}
          </div>
        </aside>
      </main>
    </div>
  )
}

export default SendMoney