import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Star,
  Clock,
  Heart,
  Search,
  ChevronDown,
  ChevronUp,
  Tag,
  GraduationCap,
} from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { VegMarker } from '@/components/ui/VegMarker'
import { AddStepper } from '@/components/ui/AddStepper'
import { Skeleton } from '@/components/ui/Skeleton'
import { DishCustomizationSheet } from '@/components/sheets/DishCustomizationSheet'
import { api } from '@/lib/api'
import { useCart } from '@/store/useCart'
import { useUser } from '@/store/useUser'
import { Dish, Restaurant } from '@/types'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

export const RestaurantPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [dishes, setDishes] = useState<Dish[]>([])
  const [loading, setLoading] = useState(true)
  const [vegOnly, setVegOnly] = useState(false)
  const [query, setQuery] = useState('')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const [customizingDish, setCustomizingDish] = useState<Dish | null>(null)

  const { items, addItem, incrementItem, decrementItem } = useCart()
  const { favoriteRestaurantIds, toggleFavorite } = useUser()

  const highlightStudent = searchParams.get('tab') === 'student'

  useEffect(() => {
    if (!id) return
    let mounted = true
    setLoading(true)
    api.fetchRestaurantById(id).then((res) => {
      if (mounted) {
        setRestaurant(res.restaurant ?? null)
        setDishes(res.dishes)
        setLoading(false)
      }
    })
    return () => {
      mounted = false
    }
  }, [id])

  const groupedCategories = useMemo(() => {
    const filtered = dishes.filter((d) => {
      if (vegOnly && d.vegType !== 'veg') return false
      if (query.trim()) {
        const q = query.toLowerCase()
        return (
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
        )
      }
      return true
    })

    const map = new Map<string, Dish[]>()
    filtered.forEach((dish) => {
      const arr = map.get(dish.category) ?? []
      arr.push(dish)
      map.set(dish.category, arr)
    })

    // Ensure "Student Menu" appears first if present
    const entries = Array.from(map.entries())
    entries.sort((a, b) => {
      if (a[0] === 'Student Menu') return -1
      if (b[0] === 'Student Menu') return 1
      return 0
    })
    return entries
  }, [dishes, vegOnly, query])

  const getDishQty = (dishId: string) =>
    items.filter((i) => i.itemId === dishId).reduce((acc, i) => acc + i.quantity, 0)

  const getFirstCartKeyForDish = (dishId: string) =>
    items.find((i) => i.itemId === dishId)?.cartKey ?? dishId

  const handleQuickAdd = (dish: Dish) => {
    if (!restaurant) return
    const hasOptions =
      (dish.sizes && dish.sizes.length > 0) ||
      (dish.addons && dish.addons.length > 0) ||
      (dish.spiceLevels && dish.spiceLevels.length > 0)

    if (hasOptions) {
      setCustomizingDish(dish)
      return
    }

    const res = addItem({
      cartKey: dish.id,
      itemId: dish.id,
      source: 'restaurant',
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      name: dish.name,
      image: dish.image,
      vegType: dish.vegType,
      unitPrice: dish.studentPrice ?? dish.price,
      originalPrice: dish.price,
      isRescuedMeal: Boolean(dish.studentPrice),
    })

    if (res === 'added') toast.success(`Added ${dish.name}`)
  }

  if (loading) {
    return (
      <AppShell hideBottomNav>
        <div className="p-4 space-y-4">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-16 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
      </AppShell>
    )
  }

  if (!restaurant) {
    return (
      <AppShell hideBottomNav>
        <div className="p-6 text-center space-y-3 mt-12">
          <p className="text-base font-extrabold text-[#1F1F1F]">Restaurant not found</p>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="px-4 py-2 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold"
          >
            Back to Home
          </button>
        </div>
      </AppShell>
    )
  }

  const isFav = favoriteRestaurantIds.includes(restaurant.id)

  return (
    <AppShell hideBottomNav>
      {/* Hero Banner */}
      <div className="relative h-48 bg-[#1F1F1F]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-white/95 text-[#1F1F1F] flex items-center justify-center shadow"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(restaurant.id)}
            aria-label="Favorite restaurant"
            className="w-9 h-9 rounded-full bg-white/95 text-[#1F1F1F] flex items-center justify-center shadow"
          >
            <Heart
              className={cn(
                'w-4 h-4',
                isFav ? 'fill-[#FF6A1A] text-[#FF6A1A]' : 'text-[#1F1F1F]'
              )}
            />
          </button>
        </div>

        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-center gap-2">
            {restaurant.isBudgetKitchen && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF6A1A] text-[10px] font-extrabold">
                <GraduationCap className="w-3 h-3" /> Budget Kitchen
              </span>
            )}
            {restaurant.isPureVeg && (
              <span className="px-2 py-0.5 rounded-full bg-[#1BA672] text-[10px] font-extrabold">
                PURE VEG
              </span>
            )}
          </div>
          <h1 className="text-xl font-extrabold mt-1 leading-tight">{restaurant.name}</h1>
          <p className="text-xs text-white/80 mt-0.5">
            {restaurant.cuisines.join(', ')} • {restaurant.area}
          </p>
        </div>
      </div>

      {/* Info + Offers Strip */}
      <div className="px-4 -mt-2 relative z-10 space-y-3">
        <div className="bg-white rounded-2xl p-3 shadow-card flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 font-extrabold">
            <span className="px-1.5 py-0.5 rounded-lg bg-[#1BA672] text-white inline-flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-white" /> {restaurant.rating.toFixed(1)}
            </span>
            <span className="text-[#6B7280] font-medium">({restaurant.ratingCount} ratings)</span>
          </div>
          <div className="flex items-center gap-1 font-bold text-[#1F1F1F]">
            <Clock className="w-3.5 h-3.5 text-[#FF6A1A]" />
            {restaurant.etaMins} mins
          </div>
          <div className="font-bold text-[#6B7280]">{formatINR(restaurant.priceForTwo)} for 2</div>
        </div>

        {/* Offers Strip */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {restaurant.offerTag && (
            <div className="min-w-[210px] px-3 py-2 rounded-xl bg-[#FFF4ED] border border-[#FF6A1A]/25 flex items-center gap-2 shrink-0">
              <Tag className="w-4 h-4 text-[#FF6A1A] shrink-0" />
              <div>
                <p className="text-[11px] font-extrabold text-[#1F1F1F]">{restaurant.offerTag}</p>
                <p className="text-[10px] text-[#6B7280]">Use code SAVE20 at checkout</p>
              </div>
            </div>
          )}
          <div className="min-w-[210px] px-3 py-2 rounded-xl bg-[#1BA672]/10 border border-[#1BA672]/25 flex items-center gap-2 shrink-0">
            <GraduationCap className="w-4 h-4 text-[#1BA672] shrink-0" />
            <div>
              <p className="text-[11px] font-extrabold text-[#1F1F1F]">Student Perk Active</p>
              <p className="text-[10px] text-[#6B7280]">Free delivery above ₹99</p>
            </div>
          </div>
        </div>

        {/* Menu Search + Veg Toggle */}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-black/10">
            <Search className="w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search in menu..."
              className="flex-1 bg-transparent text-xs font-medium focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            className={cn(
              'px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition shrink-0',
              vegOnly
                ? 'bg-[#1BA672]/10 border-[#1BA672] text-[#1BA672]'
                : 'bg-white border-black/10 text-[#1F1F1F]'
            )}
          >
            <VegMarker type="veg" />
            <span>Veg Only</span>
          </button>
        </div>

        {/* Collapsible Categories */}
        <div className="space-y-3 pb-6">
          {groupedCategories.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center shadow-card">
              <p className="text-sm font-bold text-[#1F1F1F]">No dishes match your filter</p>
              <button
                type="button"
                onClick={() => {
                  setVegOnly(false)
                  setQuery('')
                }}
                className="mt-2 text-xs font-bold text-[#FF6A1A]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            groupedCategories.map(([category, categoryDishes]) => {
              const isCollapsed = collapsed[category] ?? false
              const isStudentCat = category === 'Student Menu'
              return (
                <div
                  key={category}
                  className={cn(
                    'bg-white rounded-2xl shadow-card overflow-hidden border',
                    isStudentCat && highlightStudent
                      ? 'border-[#FF6A1A]'
                      : 'border-black/[0.04]'
                  )}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsed((prev) => ({ ...prev, [category]: !isCollapsed }))
                    }
                    className={cn(
                      'w-full px-4 py-3 flex items-center justify-between text-left',
                      isStudentCat ? 'bg-[#FFF4ED]/70' : 'bg-white'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {isStudentCat && <GraduationCap className="w-4 h-4 text-[#FF6A1A]" />}
                      <span className="text-sm font-extrabold text-[#1F1F1F]">
                        {category} ({categoryDishes.length})
                      </span>
                      {isStudentCat && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#FF6A1A] text-white text-[9px] font-extrabold">
                          STUDENT PRICE
                        </span>
                      )}
                    </div>
                    {isCollapsed ? (
                      <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                    ) : (
                      <ChevronUp className="w-4 h-4 text-[#6B7280]" />
                    )}
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-black/5">
                      {categoryDishes.map((dish) => {
                        const qty = getDishQty(dish.id)
                        const hasOptions = Boolean(
                          dish.sizes?.length || dish.addons?.length || dish.spiceLevels?.length
                        )
                        const effectivePrice = dish.studentPrice ?? dish.price

                        return (
                          <div key={dish.id} className="p-3.5 flex gap-3 justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <VegMarker type={dish.vegType} />
                                {dish.isBestseller && (
                                  <span className="text-[10px] font-extrabold text-[#FF6A1A]">
                                    ★ Bestseller
                                  </span>
                                )}
                              </div>
                              <h4 className="text-sm font-bold text-[#1F1F1F] mt-1 leading-snug">
                                {dish.name}
                              </h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm font-extrabold text-[#1F1F1F]">
                                  {formatINR(effectivePrice)}
                                </span>
                                {dish.studentPrice && dish.studentPrice < dish.price && (
                                  <>
                                    <span className="text-xs text-[#9CA3AF] line-through">
                                      {formatINR(dish.price)}
                                    </span>
                                    <span className="text-[10px] font-extrabold text-[#1BA672] bg-[#1BA672]/10 px-1.5 py-0.5 rounded">
                                      Student Deal
                                    </span>
                                  </>
                                )}
                              </div>
                              <p className="text-[11px] text-[#6B7280] mt-1.5 line-clamp-2 leading-relaxed">
                                {dish.description}
                              </p>
                            </div>

                            <div className="flex flex-col items-center shrink-0">
                              <div className="w-24 h-20 rounded-xl overflow-hidden bg-[#ECECEF] mb-1.5">
                                <img
                                  src={dish.image}
                                  alt={dish.name}
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <AddStepper
                                size="sm"
                                quantity={qty}
                                customizable={hasOptions}
                                onAdd={() => handleQuickAdd(dish)}
                                onIncrement={() => {
                                  if (hasOptions) setCustomizingDish(dish)
                                  else incrementItem(getFirstCartKeyForDish(dish.id))
                                }}
                                onDecrement={() => decrementItem(getFirstCartKeyForDish(dish.id))}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </div>

      <DishCustomizationSheet
        dish={customizingDish}
        open={Boolean(customizingDish)}
        onClose={() => setCustomizingDish(null)}
        onConfirm={({ unitPrice, originalPrice, summary, cartKey }) => {
          if (!customizingDish || !restaurant) return
          const res = addItem({
            cartKey,
            itemId: customizingDish.id,
            source: 'restaurant',
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            name: customizingDish.name,
            image: customizingDish.image,
            vegType: customizingDish.vegType,
            unitPrice,
            originalPrice,
            customizationSummary: summary,
            isRescuedMeal: Boolean(customizingDish.studentPrice),
          })
          if (res === 'added') toast.success(`Added ${customizingDish.name}`)
        }}
      />
    </AppShell>
  )
}

