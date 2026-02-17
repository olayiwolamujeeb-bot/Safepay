import { useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react'
import Navbar from '../components/Navbar'

type Condition = 'New' | 'Like New' | 'Used'
type Category = 'Fashion' | 'Home' | 'Kids' | 'Electronics'

type ListingDraft = {
  title: string
  category: Category
  condition: Condition
  price: number
  quantity: number
  description: string
  tags: string[]
  pickup: boolean
  delivery: boolean
  escrow: boolean
  negotiable: boolean
  meetPoint: string
}

const DRAFT_KEY = 'safepay_post_item_draft'

const basePrices: Record<Category, number> = {
  Fashion: 9000,
  Home: 12000,
  Kids: 10000,
  Electronics: 28000,
}

const conditionFactor: Record<Condition, number> = {
  New: 1,
  'Like New': 0.85,
  Used: 0.65,
}

const defaultDraft: ListingDraft = {
  title: '',
  category: 'Home',
  condition: 'Like New',
  price: 0,
  quantity: 1,
  description: '',
  tags: [],
  pickup: true,
  delivery: false,
  escrow: true,
  negotiable: false,
  meetPoint: '',
}

function PostItem() {
  const [form, setForm] = useState<ListingDraft>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY)
      return saved ? (JSON.parse(saved) as ListingDraft) : defaultDraft
    } catch {
      return defaultDraft
    }
  })
  const [tagInput, setTagInput] = useState('')
  const [photoPreview, setPhotoPreview] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    return () => {
      if (photoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreview)
      }
    }
  }, [photoPreview])

  const suggestion = useMemo(() => {
    const base = basePrices[form.category] * conditionFactor[form.condition]
    const min = Math.round(base * 0.9)
    const max = Math.round(base * 1.1)
    return { min, max }
  }, [form.category, form.condition])

  const qualityScore = useMemo(() => {
    let score = 0
    if (form.title.trim().length >= 6) score += 20
    if (form.price > 0) score += 20
    if (form.description.trim().length >= 20) score += 20
    if (form.tags.length >= 2) score += 15
    if (form.pickup || form.delivery) score += 15
    if (form.escrow) score += 10
    return score
  }, [form])

  const updateForm = <K extends keyof ListingDraft>(key: K, value: ListingDraft[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handlePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview)
    }

    setPhotoPreview(URL.createObjectURL(file))
  }

  const addTag = () => {
    const clean = tagInput.trim().toLowerCase()
    if (!clean || form.tags.includes(clean)) return
    updateForm('tags', [...form.tags, clean])
    setTagInput('')
  }

  const handleTagKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault()
      addTag()
    }
  }

  const saveDraft = () => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form))
    setStatus('Draft saved.')
  }

  const clearAll = () => {
    setForm(defaultDraft)
    setTagInput('')
    if (photoPreview.startsWith('blob:')) URL.revokeObjectURL(photoPreview)
    setPhotoPreview('')
    localStorage.removeItem(DRAFT_KEY)
    setStatus('Draft cleared.')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    localStorage.removeItem(DRAFT_KEY)
    setStatus('Listing posted successfully and sent to marketplace review.')
    setForm(defaultDraft)
    setTagInput('')
    if (photoPreview.startsWith('blob:')) URL.revokeObjectURL(photoPreview)
    setPhotoPreview('')
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.2fr_0.8fr] sm:px-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl text-safepay-900">Seller Studio</h1>
              <p className="mt-1 text-sm text-slate-600">Post faster with smart pricing, trust settings, and draft memory tools.</p>
            </div>
            <div className="rounded-full bg-safepay-50 px-4 py-2 text-xs font-semibold text-safepay-900">
              Listing Quality: {qualityScore}%
            </div>
          </div>

          {status && <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{status}</p>}

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-slate-700">Item Title</label>
                <input
                  id="title"
                  value={form.title}
                  onChange={(event) => updateForm('title', event.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                  placeholder="e.g. Vintage Table Lamp"
                  required
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-slate-700">Category</label>
                <select
                  id="category"
                  value={form.category}
                  onChange={(event) => updateForm('category', event.target.value as Category)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                >
                  <option>Fashion</option>
                  <option>Home</option>
                  <option>Kids</option>
                  <option>Electronics</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="condition" className="block text-sm font-medium text-slate-700">Condition</label>
                <select
                  id="condition"
                  value={form.condition}
                  onChange={(event) => updateForm('condition', event.target.value as Condition)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                >
                  <option>New</option>
                  <option>Like New</option>
                  <option>Used</option>
                </select>
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-slate-700">Price (NGN)</label>
                <input
                  id="price"
                  type="number"
                  min={0}
                  value={form.price || ''}
                  onChange={(event) => updateForm('price', Number(event.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                  required
                />
              </div>

              <div>
                <label htmlFor="quantity" className="block text-sm font-medium text-slate-700">Quantity</label>
                <input
                  id="quantity"
                  type="number"
                  min={1}
                  value={form.quantity}
                  onChange={(event) => updateForm('quantity', Number(event.target.value) || 1)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                />
              </div>
            </div>

            <p className="rounded-xl bg-safepay-50 px-3 py-2 text-xs text-safepay-900">
              Smart price range for this item: NGN {suggestion.min.toLocaleString()} - NGN {suggestion.max.toLocaleString()}
            </p>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
              <textarea
                id="description"
                value={form.description}
                onChange={(event) => updateForm('description', event.target.value)}
                rows={4}
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                placeholder="Add details buyers should know."
              />
            </div>

            <div>
              <label htmlFor="tagInput" className="block text-sm font-medium text-slate-700">Tags</label>
              <div className="mt-1 flex gap-2">
                <input
                  id="tagInput"
                  value={tagInput}
                  onChange={(event) => setTagInput(event.target.value)}
                  onKeyDown={handleTagKey}
                  placeholder="type and press Enter"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-safepay-500 focus:ring-2 focus:ring-safepay-100"
                />
                <button type="button" onClick={addTag} className="rounded-xl bg-slate-200 px-4 text-sm font-semibold text-slate-700">
                  Add
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {form.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => updateForm('tags', form.tags.filter((item) => item !== tag))}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
                  >
                    #{tag} x
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-300 p-3">
                <p className="text-sm font-medium text-slate-700">Fulfillment</p>
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={form.pickup} onChange={(event) => updateForm('pickup', event.target.checked)} />
                  Pickup available
                </label>
                <label className="mt-1 flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={form.delivery} onChange={(event) => updateForm('delivery', event.target.checked)} />
                  Delivery available
                </label>
                <input
                  value={form.meetPoint}
                  onChange={(event) => updateForm('meetPoint', event.target.value)}
                  placeholder="Meet-up point (optional)"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="rounded-xl border border-slate-300 p-3">
                <p className="text-sm font-medium text-slate-700">Trust Controls</p>
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={form.escrow} onChange={(event) => updateForm('escrow', event.target.checked)} />
                  Escrow protected payment
                </label>
                <label className="mt-1 flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={form.negotiable} onChange={(event) => updateForm('negotiable', event.target.checked)} />
                  Price negotiable
                </label>
                <p className="mt-2 text-xs text-slate-500">
                  Escrow increases buyer trust and can improve conversion.
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="photo" className="block text-sm font-medium text-slate-700">Item Photo</label>
              <input id="photo" type="file" accept="image/*" onChange={handlePhoto} className="mt-1 block w-full text-sm text-slate-700" />
            </div>

            <div className="flex flex-wrap gap-3">
              <button type="submit" className="rounded-xl bg-safepay-900 px-5 py-3 font-semibold text-white hover:bg-safepay-700">
                Post Listing
              </button>
              <button type="button" onClick={saveDraft} className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700">
                Save Draft
              </button>
              <button type="button" onClick={clearAll} className="rounded-xl border border-rose-300 px-5 py-3 font-semibold text-rose-700">
                Clear
              </button>
            </div>
          </form>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl text-safepay-900">Live Preview</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            {photoPreview ? (
              <img src={photoPreview} alt="Preview" className="h-48 w-full object-cover" />
            ) : (
              <div className="grid h-48 place-items-center bg-slate-100 text-sm text-slate-500">No photo selected</div>
            )}
            <div className="p-4">
              <p className="text-xs text-slate-500">{form.category} � {form.condition}</p>
              <h3 className="mt-1 font-semibold text-slate-900">{form.title || 'Your item title'}</h3>
              <p className="mt-1 text-lg font-bold text-safepay-900">
                {form.price > 0 ? `NGN ${form.price.toLocaleString()}` : 'NGN --'}
              </p>
              <p className="mt-2 text-sm text-slate-600">{form.description || 'Your item description will show here.'}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {form.tags.length > 0 ? (
                  form.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-safepay-50 px-2.5 py-1 text-xs text-safepay-900">
                      #{tag}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">No tags yet</span>
                )}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {form.pickup ? 'Pickup' : 'No pickup'} � {form.delivery ? 'Delivery' : 'No delivery'} � {form.escrow ? 'Escrow' : 'No escrow'}
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default PostItem
