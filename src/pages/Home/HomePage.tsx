import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  ChevronDown,
  Search,
  GraduationCap,
  Utensils,
  ShoppingBag,
  Sparkles,
  BadgeCheck,
  ArrowRight,
  Clock,
  Star,
} from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { RestaurantCard } from '@/components/cards/RestaurantCard'
import { RestaurantCardSkeleton } from '@/components/ui/Skeleton'
import { AddressSheet } from '@/components/sheets/AddressSheet'
import { useUser } from '@/store/useUser'
import { api } from '@/lib/api'
import { getTimeAwareHomeBanner } from '@/lib/time'
import { resolveCityProfile } from '@/lib/cityLocalizer'
import { Restaurant } from '@/types'
import { cn } from '@/lib/utils'

const OFFERS_CAROUSEL = [
  {
    id: 'o1',
    tag: 'STUDENT SPECIAL',
    title: '50% OFF with STUDENT50',
    subtitle: 'Free delivery above ₹99 for verified students',
    bg: 'from-[#FF6A1A] to-[#FF8E47]',
    to: '/student-meals',
  },
  {
    id: 'o2',
    tag: 'INSTAMART 10 MINS',
    title: 'Hostel Late-Night Munchies',
    subtitle: 'Cup noodles, cold coffee & snacks from ₹29',
    bg: 'from-[#1F1F1F] to-[#3A3A3A]',
    to: '/instamart',
  },
  {
    id: 'o3',
    tag: 'ZERO WASTE SAVER',
    title: 'Smart Saver Combos @ 55% OFF',
    subtitle: 'Quality-checked boxes near best-before date',
    bg: 'from-[#1BA672] to-[#13855A]',
    to: '/student-meals?tab=smart-saver',
  },
]

const CUISINES = [
  {
    label: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Dosa',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Thalis',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Rolls',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Noodles',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=200&q=80',
  },
  {
    label: 'Desserts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=200&q=80',
  },
]

const FILTERS = [
  { id: 'fast', label: 'Fast Delivery' },
  { id: 'rating', label: '4.0+' },
  { id: 'veg', label: 'Pure Veg' },
  { id: 'offers', label: 'Offers' },
  { id: 'mid', label: '₹150–300' },
  { id: 'budget', label: '<₹150' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

export const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const { name, addresses, selectedAddressId, isStudentVerified } = useUser()
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)
  const [addressOpen, setAddressOpen] = useState(false)
  const [activeFilters, setActiveFilters] = useState<FilterId[]>([])
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null)

  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]
  const cityProfile = useMemo(() => resolveCityProfile(currentAddress), [currentAddress])
  const banner = useMemo(() => getTimeAwareHomeBanner(), [])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    api.fetchRestaurants(currentAddress).then((data) => {
      if (mounted) {
        setRestaurants(data)
        setLoading(false)
      }
    })
    return () => {
      mounted = false
    }
  }, [currentAddress])

  const toggleFilter = (id: FilterId) => {
    setActiveFilters((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  const topChains = useMemo(() => restaurants.filter((r) => r.isTopChain), [restaurants])

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      if (selectedCuisine) {
        const q = selectedCuisine.toLowerCase()
        const match =
          r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
          r.name.toLowerCase().includes(q)
        if (!match) return false
      }
      if (activeFilters.includes('fast') && r.etaMins > 18) return false
      if (activeFilters.includes('rating') && r.rating < 4.0) return false
      if (activeFilters.includes('veg') && !r.isPureVeg) return false
      if (activeFilters.includes('offers') && !r.offerTag) return false
      if (activeFilters.includes('mid') && (r.priceForTwo < 150 || r.priceForTwo > 300))
        return false
      if (activeFilters.includes('budget') && r.priceForTwo >= 150) return false
      return true
    })
  }, [restaurants, activeFilters, selectedCuisine])

  return (
    <AppShell>
      {/* Top sticky header */}
      <div className="bg-white px-4 pt-3 pb-3.5 rounded-b-3xl shadow-card">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setAddressOpen(true)}
            className="flex items-center gap-2 min-w-0 text-left group"
          >
            <div className="w-8 h-8 rounded-xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-sm font-extrabold text-[#1F1F1F] truncate">
                  {currentAddress?.label || 'Hostel'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#FF6A1A] shrink-0" />
              </div>
              <p className="text-[11px] text-[#6B7280] truncate">
                {currentAddress?.line1}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="relative flex items-center gap-1.5 shrink-0"
            aria-label="Open profile"
          >
            <div className="w-9 h-9 rounded-full bg-[#1F1F1F] text-white font-extrabold text-xs flex items-center justify-center">
              {(name || 'A').charAt(0).toUpperCase()}
            </div>
            {isStudentVerified && (
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#1BA672] text-white flex items-center justify-center ring-2 ring-white">
                <BadgeCheck className="w-2.5 h-2.5" />
              </span>
            )}
          </button>
        </div>

        {/* Search bar */}
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="mt-3 w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-[#F6F6F8] border border-black/5 text-left"
        >
          <span className="text-xs text-[#6B7280] font-medium">
            Search &quot;Dal Makhani&quot;, &quot;Dosa&quot;, &quot;Biryani&quot;...
          </span>
          <Search className="w-4 h-4 text-[#FF6A1A]" />
        </button>

        {/* Service tiles: Food, Instamart, Dineout, Student Meals (NEW) */}
        <div className="grid grid-cols-4 gap-2 mt-3.5">
          <button
            type="button"
            onClick={() => {
              document.getElementById('restaurants-section')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="flex flex-col items-center p-2 rounded-2xl bg-[#FFF4ED]/70 border border-[#FF6A1A]/15 active:scale-95 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FF6A1A] text-white flex items-center justify-center">
              <Utensils className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-[#1F1F1F] mt-1.5">Food</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/instamart')}
            className="flex flex-col items-center p-2 rounded-2xl bg-[#F6F6F8] border border-black/5 active:scale-95 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1BA672] text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-[#1F1F1F] mt-1.5">Instamart</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/dineout')}
            className="flex flex-col items-center p-2 rounded-2xl bg-[#F6F6F8] border border-black/5 active:scale-95 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1F1F1F] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-[#1F1F1F] mt-1.5">Dineout</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/student-meals')}
            className="relative flex flex-col items-center p-2 rounded-2xl bg-gradient-to-br from-[#FFF4ED] to-[#FFE6D5] border border-[#FF6A1A]/30 active:scale-95 transition"
          >
            <span className="absolute -top-1.5 right-1 px-1.5 py-0.2 rounded-full bg-[#FF6A1A] text-white text-[8px] font-extrabold">
              NEW
            </span>
            <div className="w-9 h-9 rounded-xl bg-white text-[#FF6A1A] flex items-center justify-center shadow-sm">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-extrabold text-[#1F1F1F] mt-1.5 leading-tight text-center">
              Student Meals
            </span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 pt-4 space-y-5">
        {/* Time-aware Student Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate('/student-meals')}
          className="relative rounded-2xl bg-gradient-to-r from-[#1F1F1F] via-[#2D2622] to-[#FF6A1A] text-white p-4 shadow-card cursor-pointer overflow-hidden active:scale-[0.99] transition"
        >
          <div className="relative z-10 pr-16">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold uppercase tracking-wider">
              <GraduationCap className="w-3 h-3 text-[#FFE6D5]" /> Missed a Meal?
            </span>
            <h2 className="mt-1.5 text-base font-extrabold leading-snug">{banner.headline}</h2>
            <p className="mt-1 text-[11px] text-white/80 leading-snug">{banner.subtext}</p>
            <div className="mt-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white text-[#FF6A1A] text-xs font-extrabold">
              <span>{banner.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/10" />
          <div className="absolute right-3 top-3 w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
            <Clock className="w-6 h-6 text-[#FFE6D5]" />
          </div>
        </motion.div>

        {/* Offers Carousel */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4">
          {OFFERS_CAROUSEL.map((offer) => (
            <div
              key={offer.id}
              onClick={() => navigate(offer.to)}
              className={cn(
                'min-w-[260px] rounded-2xl p-3.5 text-white bg-gradient-to-br shadow-card cursor-pointer shrink-0 active:scale-[0.98] transition',
                offer.bg
              )}
            >
              <span className="text-[9px] font-extrabold tracking-widest uppercase bg-white/20 px-2 py-0.5 rounded-full">
                {offer.tag}
              </span>
              <p className="mt-2 text-sm font-extrabold">{offer.title}</p>
              <p className="text-[11px] text-white/85 mt-0.5">{offer.subtitle}</p>
            </div>
          ))}
        </div>

        {/* What's on your mind? */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-extrabold text-[#1F1F1F]">What&apos;s on your mind?</h3>
            {selectedCuisine && (
              <button
                type="button"
                onClick={() => setSelectedCuisine(null)}
                className="text-[11px] font-bold text-[#FF6A1A]"
              >
                Clear ({selectedCuisine})
              </button>
            )}
          </div>
          <div className="flex gap-3.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
            {CUISINES.map((c) => {
              const active = selectedCuisine === c.label
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setSelectedCuisine(active ? null : c.label)}
                  className="flex flex-col items-center shrink-0 group"
                >
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full overflow-hidden border-2 transition shadow-sm',
                      active ? 'border-[#FF6A1A] scale-105' : 'border-white'
                    )}
                  >
                    <img src={c.image} alt={c.label} className="w-full h-full object-cover" />
                  </div>
                  <span
                    className={cn(
                      'mt-1.5 text-[11px] font-bold',
                      active ? 'text-[#FF6A1A]' : 'text-[#1F1F1F]'
                    )}
                  >
                    {c.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Top chains row */}
        <div>
          <h3 className="text-sm font-extrabold text-[#1F1F1F] mb-2.5">
            Top chains in {cityProfile.cityName}
          </h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
            {topChains.map((r) => (
              <div
                key={r.id}
                onClick={() => navigate(`/restaurant/${r.id}`)}
                className="w-36 shrink-0 bg-white rounded-2xl p-2 shadow-card border border-black/[0.04] cursor-pointer active:scale-95 transition"
              >
                <div className="relative h-24 rounded-xl overflow-hidden bg-[#ECECEF]">
                  <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                  {r.offerTag && (
                    <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-md truncate">
                      {r.offerTag}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs font-extrabold text-[#1F1F1F] truncate">{r.name}</p>
                <div className="flex items-center gap-1 text-[10px] text-[#6B7280] font-semibold mt-0.5">
                  <Star className="w-3 h-3 fill-[#1BA672] text-[#1BA672]" />
                  <span>{r.rating}</span>
                  <span>•</span>
                  <span>{r.etaMins}m</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter chips + Restaurant list */}
        <div id="restaurants-section" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#1F1F1F]">
              Restaurants in {cityProfile.cityName} ({filteredRestaurants.length})
            </h3>
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveFilters([])}
                className="text-[11px] font-bold text-[#FF6A1A]"
              >
                Reset
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
            {FILTERS.map((f) => {
              const active = activeFilters.includes(f.id)
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleFilter(f.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition',
                    active
                      ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                      : 'bg-white text-[#1F1F1F] border-black/10 hover:border-[#FF6A1A]'
                  )}
                >
                  {f.label}
                </button>
              )
            })}
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredRestaurants.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center shadow-card">
              <p className="text-sm font-extrabold text-[#1F1F1F]">No matching restaurants</p>
              <p className="text-xs text-[#6B7280] mt-1">
                Try clearing some filters or switching cuisines.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilters([])
                  setSelectedCuisine(null)
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold"
              >
                Show All Restaurants ({restaurants.length})
              </button>
            </div>
          ) : (
            <div className="space-y-3 pb-4">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  studentMode={Boolean(restaurant.isBudgetKitchen)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <AddressSheet open={addressOpen} onClose={() => setAddressOpen(false)} />
    </AppShell>
  )
}
