import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as Tabs from '@radix-ui/react-tabs'
import { Search as SearchIcon, X, TrendingUp, Clock } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { RestaurantCard } from '@/components/cards/RestaurantCard'
import { VegMarker } from '@/components/ui/VegMarker'
import { AddStepper } from '@/components/ui/AddStepper'
import { api } from '@/lib/api'
import { useUser } from '@/store/useUser'
import { useCart } from '@/store/useCart'
import { Dish, Restaurant } from '@/types'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

const POPULAR_SEARCHES = [
  'Dal Makhani',
  'Masala Dosa',
  'Biryani',
  'Rajma Chawal',
  'Momos',
  'Protein Bowl',
  'Cold Coffee',
  'Maggi',
]

export const SearchPage: React.FC = () => {
  const navigate = useNavigate()
  const { recentSearches, addRecentSearch, clearRecentSearches, addresses, selectedAddressId } =
    useUser()
  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]
  const { items: cartItems, addItem, incrementItem, decrementItem } = useCart()

  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<'restaurants' | 'dishes'>('restaurants')
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [dishes, setDishes] = useState<Dish[]>([])

  useEffect(() => {
    Promise.all([api.fetchRestaurants(currentAddress), api.fetchAllDishes()]).then(([r, d]) => {
      setRestaurants(r)
      setDishes(d)
    })
  }, [currentAddress])

  const restaurantMap = useMemo(() => {
    const m = new Map<string, Restaurant>()
    restaurants.forEach((r) => m.set(r.id, r))
    return m
  }, [restaurants])

  const trimmed = query.trim().toLowerCase()

  const matchingRestaurants = useMemo(() => {
    if (!trimmed) return []
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(trimmed) ||
        r.cuisines.some((c) => c.toLowerCase().includes(trimmed)) ||
        r.area.toLowerCase().includes(trimmed)
    )
  }, [restaurants, trimmed])

  const matchingDishes = useMemo(() => {
    if (!trimmed) return []
    return dishes.filter(
      (d) =>
        d.name.toLowerCase().includes(trimmed) ||
        d.category.toLowerCase().includes(trimmed) ||
        d.description.toLowerCase().includes(trimmed)
    )
  }, [dishes, trimmed])

  const triggerSearch = (term: string) => {
    setQuery(term)
    addRecentSearch(term)
  }

  return (
    <AppShell>
      {/* Search Bar Header */}
      <div className="sticky top-0 z-20 bg-white px-4 py-3 border-b border-black/5">
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-[#F6F6F8] border border-black/10 focus-within:border-[#FF6A1A]">
          <SearchIcon className="w-4 h-4 text-[#FF6A1A] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) addRecentSearch(query)
            }}
            placeholder="Search for restaurants, dishes, bowls..."
            className="flex-1 bg-transparent text-xs font-semibold focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-5">
        {!trimmed ? (
          <>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xs font-extrabold text-[#1F1F1F] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#6B7280]" /> Recent Searches
                  </h2>
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="text-[11px] font-bold text-[#FF6A1A]"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => triggerSearch(term)}
                      className="px-3 py-1.5 rounded-full bg-white border border-black/10 text-xs font-semibold text-[#1F1F1F] hover:border-[#FF6A1A]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            <div>
              <h2 className="text-xs font-extrabold text-[#1F1F1F] flex items-center gap-1.5 mb-2.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#FF6A1A]" /> Popular on Campus
              </h2>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => triggerSearch(term)}
                    className="px-3 py-1.5 rounded-full bg-[#FFF4ED] text-[#FF6A1A] text-xs font-bold"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <Tabs.Root value={tab} onValueChange={(v) => setTab(v as 'restaurants' | 'dishes')}>
            <Tabs.List className="grid grid-cols-2 gap-1.5 p-1 bg-white rounded-2xl shadow-card border border-black/5">
              <Tabs.Trigger
                value="restaurants"
                className={cn(
                  'py-2 rounded-xl text-xs font-extrabold transition',
                  tab === 'restaurants' ? 'bg-[#1F1F1F] text-white' : 'text-[#6B7280]'
                )}
              >
                Restaurants ({matchingRestaurants.length})
              </Tabs.Trigger>
              <Tabs.Trigger
                value="dishes"
                className={cn(
                  'py-2 rounded-xl text-xs font-extrabold transition',
                  tab === 'dishes' ? 'bg-[#FF6A1A] text-white' : 'text-[#6B7280]'
                )}
              >
                Dishes ({matchingDishes.length})
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="restaurants" className="mt-3 space-y-3">
              {matchingRestaurants.length === 0 ? (
                <SearchEmptyState query={query} onClear={() => setQuery('')} />
              ) : (
                matchingRestaurants.map((r) => <RestaurantCard key={r.id} restaurant={r} />)
              )}
            </Tabs.Content>

            <Tabs.Content value="dishes" className="mt-3 space-y-3">
              {matchingDishes.length === 0 ? (
                <SearchEmptyState query={query} onClear={() => setQuery('')} />
              ) : (
                matchingDishes.map((dish) => {
                  const rest = restaurantMap.get(dish.restaurantId)
                  const qty = cartItems
                    .filter((i) => i.itemId === dish.id)
                    .reduce((s, i) => s + i.quantity, 0)
                  const cartKey =
                    cartItems.find((i) => i.itemId === dish.id)?.cartKey ?? dish.id

                  return (
                    <div
                      key={dish.id}
                      onClick={() => rest && navigate(`/restaurant/${rest.id}`)}
                      className="bg-white rounded-2xl p-3 shadow-card border border-black/[0.04] flex justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-[#6B7280] truncate">
                          {rest?.name} • {rest?.etaMins} mins
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <VegMarker type={dish.vegType} />
                          <h3 className="text-xs font-extrabold text-[#1F1F1F] truncate">
                            {dish.name}
                          </h3>
                        </div>
                        <p className="text-xs font-extrabold text-[#1F1F1F] mt-1">
                          {formatINR(dish.studentPrice ?? dish.price)}
                        </p>
                        <p className="text-[11px] text-[#6B7280] line-clamp-1 mt-0.5">
                          {dish.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-center shrink-0">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-20 h-16 rounded-xl object-cover mb-1.5"
                        />
                        <AddStepper
                          size="sm"
                          quantity={qty}
                          onAdd={() => {
                            if (!rest) return
                            const res = addItem({
                              cartKey: dish.id,
                              itemId: dish.id,
                              source: 'restaurant',
                              restaurantId: rest.id,
                              restaurantName: rest.name,
                              name: dish.name,
                              image: dish.image,
                              vegType: dish.vegType,
                              unitPrice: dish.studentPrice ?? dish.price,
                              originalPrice: dish.price,
                            })
                            if (res === 'added') toast.success(`Added ${dish.name}`)
                          }}
                          onIncrement={() => incrementItem(cartKey)}
                          onDecrement={() => decrementItem(cartKey)}
                        />
                      </div>
                    </div>
                  )
                })
              )}
            </Tabs.Content>
          </Tabs.Root>
        )}
      </div>
    </AppShell>
  )
}

const SearchEmptyState: React.FC<{ query: string; onClear: () => void }> = ({ query, onClear }) => (
  <div className="bg-white rounded-2xl p-6 text-center shadow-card">
    <p className="text-sm font-extrabold text-[#1F1F1F]">No results for &quot;{query}&quot;</p>
    <p className="text-xs text-[#6B7280] mt-1">Try searching Biryani, Dosa, Rajma or Momos.</p>
    <button
      type="button"
      onClick={onClear}
      className="mt-3 px-4 py-2 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold"
    >
      Clear Search
    </button>
  </div>
)

