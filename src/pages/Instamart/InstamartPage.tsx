import React, { useEffect, useMemo, useState } from 'react'
import { Zap, Search } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { VegMarker } from '@/components/ui/VegMarker'
import { AddStepper } from '@/components/ui/AddStepper'
import { Skeleton } from '@/components/ui/Skeleton'
import { GROCERY_CATEGORIES } from '@/data/groceries'
import { api } from '@/lib/api'
import { useCart } from '@/store/useCart'
import { GroceryItem } from '@/types'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

export const InstamartPage: React.FC = () => {
  const [items, setItems] = useState<GroceryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCat, setSelectedCat] = useState<string>('All')
  const [query, setQuery] = useState('')

  const { items: cartItems, addItem, incrementItem, decrementItem } = useCart()

  useEffect(() => {
    let mounted = true
    api.fetchGroceries().then((data) => {
      if (mounted) {
        setItems(data)
        setLoading(false)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  const filtered = useMemo(() => {
    return items.filter((g) => {
      if (selectedCat !== 'All' && g.category !== selectedCat) return false
      if (query.trim()) {
        const q = query.toLowerCase()
        return (
          g.name.toLowerCase().includes(q) ||
          g.brand.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [items, selectedCat, query])

  const getQty = (id: string) => cartItems.find((i) => i.cartKey === id)?.quantity ?? 0

  return (
    <AppShell>
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1BA672] to-[#13855A] text-white px-4 pt-4 pb-4 rounded-b-3xl shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-extrabold uppercase tracking-wider">
              <Zap className="w-3 h-3 fill-white" /> Swiggy Instamart
            </div>
            <h1 className="text-lg font-extrabold mt-1">Delivery in 10 minutes</h1>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-white text-[#1BA672] text-[11px] font-extrabold">
            42 items
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white text-[#1F1F1F]">
          <Search className="w-4 h-4 text-[#6B7280]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search milk, noodles, cold coffee, chips..."
            className="flex-1 bg-transparent text-xs font-medium focus:outline-none"
          />
        </div>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Category Grid */}
        <div className="grid grid-cols-3 gap-2">
          {GROCERY_CATEGORIES.map((cat) => {
            const active = selectedCat === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={cn(
                  'p-2.5 rounded-2xl text-[11px] font-extrabold text-center border transition leading-tight',
                  active
                    ? 'bg-[#1F1F1F] text-white border-[#1F1F1F] shadow-sm'
                    : 'bg-white text-[#1F1F1F] border-black/5 hover:border-[#1BA672]'
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Products 2-col Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center shadow-card">
            <p className="text-sm font-extrabold">No groceries match your search</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat('All')
                setQuery('')
              }}
              className="mt-2 text-xs font-bold text-[#FF6A1A]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {filtered.map((item) => {
              const qty = getQty(item.id)
              const discountPct = Math.round(((item.mrp - item.price) / item.mrp) * 100)
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-2.5 shadow-card border border-black/[0.04] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-28 rounded-xl overflow-hidden bg-[#F6F6F8]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      {discountPct > 0 && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-[#FF6A1A] text-white text-[9px] font-extrabold">
                          {discountPct}% OFF
                        </span>
                      )}
                      {item.vegType && (
                        <span className="absolute bottom-1.5 right-1.5">
                          <VegMarker type={item.vegType} />
                        </span>
                      )}
                    </div>

                    <p className="text-[10px] font-bold text-[#6B7280] mt-2">{item.unit}</p>
                    <h3 className="text-xs font-extrabold text-[#1F1F1F] leading-snug line-clamp-2 mt-0.5">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-1 mt-2.5 pt-2 border-t border-black/5">
                    <div>
                      <span className="text-xs font-extrabold text-[#1F1F1F] block">
                        {formatINR(item.price)}
                      </span>
                      {item.mrp > item.price && (
                        <span className="text-[10px] text-[#9CA3AF] line-through">
                          {formatINR(item.mrp)}
                        </span>
                      )}
                    </div>

                    <AddStepper
                      size="sm"
                      quantity={qty}
                      onAdd={() => {
                        addItem({
                          cartKey: item.id,
                          itemId: item.id,
                          source: 'instamart',
                          name: `${item.name} (${item.unit})`,
                          image: item.image,
                          vegType: item.vegType ?? 'veg',
                          unitPrice: item.price,
                          originalPrice: item.mrp,
                        })
                        toast.success(`Added ${item.name}`)
                      }}
                      onIncrement={() => incrementItem(item.id)}
                      onDecrement={() => decrementItem(item.id)}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AppShell>
  )
}

