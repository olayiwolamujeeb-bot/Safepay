import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import Navbar from '../components/Navbar'

type Listing = {
  id: number
  title: string
  price: string
  priceValue: number
  location: string
  seller: string
  verified: boolean
  category: 'Fashion' | 'Home' | 'Kids' | 'Electronics'
  distanceKm: number
  escrowAvailable: boolean
}

const PAGE_SIZE = 6

const listings: Listing[] = [
  {
    id: 1,
    title: 'Handmade Ankara Tote',
    price: 'NGN 7,500',
    priceValue: 7500,
    location: 'Ikeja, Lagos',
    seller: 'Aisha Crafts',
    verified: true,
    category: 'Fashion',
    distanceKm: 3,
    escrowAvailable: true,
  },
  {
    id: 2,
    title: 'Phone Stand (Wood)',
    price: 'NGN 2,500',
    priceValue: 2500,
    location: 'Surulere, Lagos',
    seller: 'Kola Woodworks',
    verified: true,
    category: 'Home',
    distanceKm: 7,
    escrowAvailable: false,
  },
  {
    id: 3,
    title: 'Baby Chair - Clean',
    price: 'NGN 18,000',
    priceValue: 18000,
    location: 'Yaba, Lagos',
    seller: 'Mary Shop',
    verified: false,
    category: 'Kids',
    distanceKm: 5,
    escrowAvailable: true,
  },
  {
    id: 4,
    title: 'Bluetooth Speaker',
    price: 'NGN 22,000',
    priceValue: 22000,
    location: 'Lekki, Lagos',
    seller: 'Tech Spot',
    verified: true,
    category: 'Electronics',
    distanceKm: 11,
    escrowAvailable: true,
  },
  {
    id: 5,
    title: 'Table Lamp',
    price: 'NGN 9,500',
    priceValue: 9500,
    location: 'Ojota, Lagos',
    seller: 'Home Decor NG',
    verified: false,
    category: 'Home',
    distanceKm: 2,
    escrowAvailable: false,
  },
  {
    id: 6,
    title: 'Children School Bag',
    price: 'NGN 12,000',
    priceValue: 12000,
    location: 'Mushin, Lagos',
    seller: 'Bright Kids Store',
    verified: true,
    category: 'Kids',
    distanceKm: 9,
    escrowAvailable: true,
  },
  {
    id: 7,
    title: 'Wall Clock',
    price: 'NGN 5,500',
    priceValue: 5500,
    location: 'Agege, Lagos',
    seller: 'Classic Home',
    verified: false,
    category: 'Home',
    distanceKm: 6,
    escrowAvailable: false,
  },
  {
    id: 8,
    title: 'Wireless Earbuds',
    price: 'NGN 30,000',
    priceValue: 30000,
    location: 'Victoria Island, Lagos',
    seller: 'Gadget Pro',
    verified: true,
    category: 'Electronics',
    distanceKm: 14,
    escrowAvailable: true,
  },
]

function Marketplace() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'All' | Listing['category']>('All')
  const [distance, setDistance] = useState(20)
  const [escrowOnly, setEscrowOnly] = useState(false)
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [sortBy, setSortBy] = useState<'distance' | 'price-low' | 'price-high'>('distance')
  const [savedIds, setSavedIds] = useState<number[]>([])
  const [compareIds, setCompareIds] = useState<number[]>([])
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(50000)
  const [page, setPage] = useState(1)
  const [compareNotice, setCompareNotice] = useState('')

  const filteredListings = useMemo(() => {
    const result = listings
      .filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.seller.toLowerCase().includes(query.toLowerCase()),
      )
      .filter((item) => (category === 'All' ? true : item.category === category))
      .filter((item) => item.distanceKm <= distance)
      .filter((item) => (escrowOnly ? item.escrowAvailable : true))
      .filter((item) => (verifiedOnly ? item.verified : true))
      .filter((item) => (savedOnly ? savedIds.includes(item.id) : true))
      .filter((item) => item.priceValue >= minPrice && item.priceValue <= maxPrice)

    if (sortBy === 'price-low') return [...result].sort((a, b) => a.priceValue - b.priceValue)
    if (sortBy === 'price-high') return [...result].sort((a, b) => b.priceValue - a.priceValue)
    return [...result].sort((a, b) => a.distanceKm - b.distanceKm)
  }, [category, distance, escrowOnly, maxPrice, minPrice, query, savedIds, savedOnly, sortBy, verifiedOnly])

  const insights = useMemo(() => {
    const verifiedCount = filteredListings.filter((item) => item.verified).length
    const escrowCount = filteredListings.filter((item) => item.escrowAvailable).length
    const avgPrice =
      filteredListings.length > 0
        ? Math.round(
            filteredListings.reduce((sum, item) => sum + item.priceValue, 0) / filteredListings.length,
          )
        : 0
    return { verifiedCount, escrowCount, avgPrice }
  }, [filteredListings])

  const totalPages = Math.max(1, Math.ceil(filteredListings.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)

  const paginatedListings = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return filteredListings.slice(start, start + PAGE_SIZE)
  }, [currentPage, filteredListings])

  const compareListings = useMemo(
    () => listings.filter((item) => compareIds.includes(item.id)),
    [compareIds],
  )

  const toggleSaved = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    )
  }

  const toggleCompare = (id: number) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((itemId) => itemId !== id)
      if (prev.length >= 3) {
        setCompareNotice('You can compare up to 3 listings at a time.')
        return prev
      }
      setCompareNotice('')
      return [...prev, id]
    })
  }

  const resetFilters = () => {
    setQuery('')
    setCategory('All')
    setDistance(20)
    setEscrowOnly(false)
    setVerifiedOnly(false)
    setSavedOnly(false)
    setSortBy('distance')
    setMinPrice(0)
    setMaxPrice(50000)
    setPage(1)
    setCompareNotice('')
  }

  const openMessageComposer = (listing: Listing) => {
    navigate('/messages', {
      state: {
        seller: listing.seller,
        itemTitle: listing.title,
        location: listing.location,
        verified: listing.verified,
      },
    })
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="font-display font-bold text-3xl text-white">Marketplace</h1>
        <p className="mt-1 text-sm text-white">
          Browse local listings by category, distance, trust level, and price range.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
            <p className="text-slate-500">Verified Listings</p>
            <p className="font-semibold text-safepay-900">{insights.verifiedCount}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
            <p className="text-slate-500">Escrow Ready</p>
            <p className="font-semibold text-safepay-900">{insights.escrowCount}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
            <p className="text-slate-500">Avg Price</p>
            <p className="font-semibold text-safepay-900">NGN {insights.avgPrice.toLocaleString()}</p>
          </div>
        </div>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-6">
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search item or seller"
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
            />
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value as 'All' | Listing['category'])
                setPage(1)
              }}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
            >
              <option value="All">All Categories</option>
              <option value="Fashion">Fashion</option>
              <option value="Home">Home</option>
              <option value="Kids">Kids</option>
              <option value="Electronics">Electronics</option>
            </select>
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value as 'distance' | 'price-low' | 'price-high')
                setPage(1)
              }}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
            >
              <option value="distance">Nearest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <label className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={escrowOnly}
                onChange={(event) => {
                  setEscrowOnly(event.target.checked)
                  setPage(1)
                }}
              />
              Escrow only
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(event) => {
                  setVerifiedOnly(event.target.checked)
                  setPage(1)
                }}
              />
              Verified sellers
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={savedOnly}
                onChange={(event) => {
                  setSavedOnly(event.target.checked)
                  setPage(1)
                }}
              />
              Saved only
            </label>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl border border-safepay-300 px-3 py-2 text-sm font-semibold text-safepay-900 hover:bg-safepay-50"
            >
              Reset Filters
            </button>
          </div>

          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <p className="text-slate-600">Distance: {distance} km</p>
              <input
                type="range"
                min={1}
                max={20}
                value={distance}
                onChange={(event) => {
                  setDistance(Number(event.target.value))
                  setPage(1)
                }}
                className="mt-2 w-full"
              />
            </div>
            <div className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <p className="text-slate-600">Min Price (NGN)</p>
              <input
                type="number"
                min={0}
                value={minPrice}
                onChange={(event) => {
                  setMinPrice(Number(event.target.value) || 0)
                  setPage(1)
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1"
              />
            </div>
            <div className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <p className="text-slate-600">Max Price (NGN)</p>
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={(event) => {
                  setMaxPrice(Number(event.target.value) || 0)
                  setPage(1)
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1"
              />
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            {filteredListings.length} result(s) | Saved: {savedIds.length} | Compare: {compareIds.length}/3
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setQuery('lamp')
                setPage(1)
              }}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 hover:bg-slate-200"
            >
              #lamp
            </button>
            <button
              type="button"
              onClick={() => {
                setQuery('wireless')
                setPage(1)
              }}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 hover:bg-slate-200"
            >
              #wireless
            </button>
            <button
              type="button"
              onClick={() => {
                setEscrowOnly(true)
                setPage(1)
              }}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 hover:bg-slate-200"
            >
              #escrow-ready
            </button>
          </div>
        </section>

        {compareListings.length > 0 && (
          <section className="mt-5 rounded-2xl border border-safepay-200 bg-safepay-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-semibold text-safepay-900">Compare Listings</h2>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="rounded-lg border border-safepay-300 px-2.5 py-1 text-xs font-semibold text-safepay-900 hover:bg-safepay-100"
              >
                Clear Compare
              </button>
            </div>
            <div className="mt-2 grid gap-2 md:grid-cols-3">
              {compareListings.map((item) => (
                <div key={item.id} className="rounded-xl border border-safepay-200 bg-white p-3 text-sm">
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-slate-600">{item.price}</p>
                  <p className="text-slate-600">{item.distanceKm} km</p>
                  <p className="text-slate-600">{item.escrowAvailable ? 'Escrow' : 'No escrow'}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {compareNotice && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">{compareNotice}</p>
        )}

        <section className="mt-5 grid gap-4 md:grid-cols-3">
          {paginatedListings.map((item) => (
            <div key={item.id} className="space-y-2">
              <ListingCard
                title={item.title}
                price={item.price}
                location={item.location}
                seller={item.seller}
                verified={item.verified}
                onMessageSeller={() => openMessageComposer(item)}
              />
              <div className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-700">
                <span>
                  {item.category} | {item.distanceKm} km | {item.escrowAvailable ? 'Escrow' : 'No escrow'}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className="rounded-lg border border-safepay-300 bg-white px-2.5 py-1 text-safepay-900 hover:bg-safepay-50"
                  >
                    {compareIds.includes(item.id) ? 'Comparing' : 'Compare'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaved(item.id)}
                    className="rounded-lg bg-safepay-900 px-2.5 py-1 text-white hover:bg-safepay-700"
                  >
                    {savedIds.includes(item.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredListings.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 md:col-span-3">
              No listings match your filters. Try expanding distance or price range.
            </div>
          )}
          {filteredListings.length > 0 && paginatedListings.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 md:col-span-3">
              No items on this page. Use pagination to go back.
            </div>
          )}
        </section>

        {filteredListings.length > 0 && (
          <section className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-white font-bold"
            >
              Previous
            </button>
            <p className="text-sm text-white font-bold">
              Page {currentPage} of {totalPages}
            </p>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              className="rounded-lg border border-white px-3 py-1.5 text-sm text-white disabled:opacity-50 hover:bg-safepay-500 font-bold"
            >
              Next
            </button>
          </section>
        )}

      </main>
    </div>
  )
}

export default Marketplace
