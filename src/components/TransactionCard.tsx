type TransactionCardProps = {
  title: string
  amount: string
  date: string
  status: 'Successful' | 'Pending' | 'Failed'
}

const statusClasses = {
  Successful: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Failed: 'bg-rose-100 text-rose-700',
}

function TransactionCard({ title, amount, date, status }: TransactionCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{date}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>
          {status}
        </span>
      </div>
      <p className="mt-3 font-display text-2xl text-safepay-900">{amount}</p>
    </article>
  )
}

export default TransactionCard