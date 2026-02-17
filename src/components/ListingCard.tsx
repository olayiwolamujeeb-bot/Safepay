import { useNavigate } from 'react-router-dom'

type ListingCardProps = {
  title: string
  price: string
  location: string
  seller: string
  verified?: boolean
  onMessageSeller?: () => void
}

function ListingCard({ title, price, location, seller, verified = false, onMessageSeller }: ListingCardProps) {
  const navigate = useNavigate()

  const handleMessageSeller = () => {
    if (onMessageSeller) {
      onMessageSeller()
      return
    }

    navigate('/messages', {
      state: {
        seller,
        itemTitle: title,
        location,
        verified,
      },
    })
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-36 rounded-xl bg-gradient-to-br from-safepay-100 to-blue-100" />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{location}</p>
          <p className="mt-1 text-xs text-slate-500">
            Seller: {seller} {verified ? '(Verified)' : ''}
          </p>
        </div>
        <p className="font-display text-xl text-safepay-900">{price}</p>
      </div>
      <button
        type="button"
        onClick={handleMessageSeller}
        className="mt-4 w-full rounded-xl bg-safepay-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-safepay-700"
      >
        Message Seller
      </button>
    </article>
  )
}

export default ListingCard
