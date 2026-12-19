import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import * as Slider from '@radix-ui/react-slider'
import * as Tabs from '@radix-ui/react-tabs'
import * as Tooltip from '@radix-ui/react-tooltip'
import {
  Flame,
  Clock,
  ShieldCheck,
  Info,
  Sparkles,
  GraduationCap,
  Leaf,
  BadgeCheck,
  CupSoda,
} from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { VegMarker } from '@/components/ui/VegMarker'
import { AddStepper } from '@/components/ui/AddStepper'
import { RestaurantCard } from '@/components/cards/RestaurantCard'
import { StudentMealCardSkeleton } from '@/components/ui/Skeleton'
import { useUser } from '@/store/useUser'
import { useCart } from '@/store/useCart'
import { api } from '@/lib/api'
import { getStudentGreeting } from '@/lib/time'
import { resolveCityProfile } from '@/lib/cityLocalizer'
import { cn, formatINR, getBestBeforeDate } from '@/lib/utils'
import { InstantMeal, Restaurant, SmartSaverCombo } from '@/types'
import { toast } from '@/components/ui/Toast'

type SaverCategory = 'All' | 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'

export const StudentMealsPage: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTab = searchParams.get('tab') || 'instant'

  const { name, isStudentVerified, mealsRescued, moneySaved, verifyStudent, addresses, selectedAddressId } =
    useUser()
  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]
  const cityProfile = useMemo(() => resolveCityProfile(currentAddress), [currentAddress])
  const { items, addItem, incrementItem, decrementItem } = useCart()

  const [tab, setTab] = useState<string>(
    ['instant', 'smart-saver', 'budget'].includes(initialTab) ? initialTab : 'instant'
  )
  const [maxBudget, setMaxBudget] = useState<number>(250)
  const [vegOnly, setVegOnly] = useState(false)
  const [highProtein, setHighProtein] = useState(false)
  const [sortMode, setSortMode] = useState<'default' | 'fastest' | 'lowest'>('default')
  const [saverCategory, setSaverCategory] = useState<SaverCategory>('All')
  const [hotWaterSelected, setHotWaterSelected] = useState<Record<string, boolean>>({})
  const [openTooltipId, setOpenTooltipId] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  const [instantMeals, setInstantMeals] = useState<InstantMeal[]>([])
  const [smartCombos, setSmartCombos] = useState<SmartSaverCombo[]>([])
  const [budgetKitchens, setBudgetKitchens] = useState<Restaurant[]>([])

  useEffect(() => {
    let mounted = true
    api.fetchStudentMeals(currentAddress).then((res) => {
      if (mounted) {
        setInstantMeals(res.instantMeals)
        setSmartCombos(res.smartSaverCombos)
        setBudgetKitchens(res.budgetKitchens)
        setLoading(false)
      }
    })
    return () => {
      mounted = false
    }
  }, [currentAddress])

  const greeting = useMemo(() => getStudentGreeting(name), [name])

  const filteredInstant = useMemo(() => {
    const list = instantMeals.filter((m) => {
      const effective = m.price + (hotWaterSelected[m.id] ? m.hotWaterAddonPrice : 0)
      if (effective > maxBudget) return false
      if (vegOnly && m.vegType !== 'veg') return false
      if (highProtein && !m.isHighProtein) return false
      return true
    })
    if (sortMode === 'fastest') return [...list].sort((a, b) => a.deliveryEtaMins - b.deliveryEtaMins)
    if (sortMode === 'lowest') return [...list].sort((a, b) => a.price - b.price)
    return list
  }, [instantMeals, maxBudget, vegOnly, highProtein, sortMode, hotWaterSelected])

  const filteredCombos = useMemo(() => {
    const list = smartCombos.filter((c) => {
      if (c.price > maxBudget) return false
      if (vegOnly && c.vegType !== 'veg') return false
      if (highProtein && c.proteinGrams < 15) return false
      if (saverCategory !== 'All' && c.category !== saverCategory) return false
      return true
    })
    if (sortMode === 'fastest') return [...list].sort((a, b) => a.deliveryEtaMins - b.deliveryEtaMins)
    if (sortMode === 'lowest') return [...list].sort((a, b) => a.price - b.price)
    return list
  }, [smartCombos, maxBudget, vegOnly, highProtein, saverCategory, sortMode])

  const filteredKitchens = useMemo(() => {
    const list = budgetKitchens.filter((r) => {
      if (r.budgetMealStartingAt && r.budgetMealStartingAt > maxBudget) return false
      if (vegOnly && !r.isPureVeg) return false
      return true
    })
    if (sortMode === 'fastest') return [...list].sort((a, b) => a.etaMins - b.etaMins)
    if (sortMode === 'lowest')
      return [...list].sort(
        (a, b) => (a.budgetMealStartingAt ?? 99) - (b.budgetMealStartingAt ?? 99)
      )
    return list
  }, [budgetKitchens, maxBudget, vegOnly, sortMode])

  const getCartQty = (cartKey: string) =>
    items.find((i) => i.cartKey === cartKey)?.quantity ?? 0

  const handleInstantAdd = (meal: InstantMeal) => {
    const withKit = Boolean(hotWaterSelected[meal.id])
    const cartKey = `${meal.id}${withKit ? '__kit' : ''}`
    const unitPrice = meal.price + (withKit ? meal.hotWaterAddonPrice : 0)

    addItem({
      cartKey,
      itemId: meal.id,
      source: 'instant-meal',
      name: withKit ? `${meal.name} + Hot Water Kit` : meal.name,
      image: meal.image,
      vegType: meal.vegType,
      unitPrice,
      originalPrice: meal.mrp + (withKit ? meal.hotWaterAddonPrice : 0),
      customizationSummary: withKit ? 'Includes hot water flask + bowl + spoon' : 'Pack only',
      isRescuedMeal: true,
    })
    toast.success(`Added ${meal.name}`)
  }

  const handleComboAdd = (combo: SmartSaverCombo) => {
    addItem({
      cartKey: combo.id,
      itemId: combo.id,
      source: 'smart-saver',
      name: combo.title,
      image: combo.image,
      vegType: combo.vegType,
      unitPrice: combo.price,
      originalPrice: combo.mrp,
      customizationSummary: `Best before ${getBestBeforeDate(combo.monthsToBestBefore)}`,
      isRescuedMeal: true,
    })
    toast.success(`Rescued ${combo.title}! Saved ${formatINR(combo.mrp - combo.price)}`)
  }

  return (
    <Tooltip.Provider delayDuration={150}>
      <AppShell>
        {/* Hero Header */}
        <div className="bg-gradient-to-br from-[#1F1F1F] via-[#2B221E] to-[#FF6A1A] text-white px-4 pt-4 pb-5 rounded-b-3xl shadow-card">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-extrabold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5 text-[#FFE6D5]" /> Missed a Meal?
            </span>

            {isStudentVerified ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1BA672] text-white text-[10px] font-extrabold">
                <BadgeCheck className="w-3 h-3" /> Free Delivery &gt;₹99
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  verifyStudent({ email: 'student@campus.edu.in' })
                  toast.success('Student Verified! Free delivery above ₹99 unlocked.')
                }}
                className="px-2.5 py-1 rounded-full bg-white text-[#FF6A1A] text-[10px] font-extrabold"
              >
                Verify Student ID
              </button>
            )}
          </div>

          <h1 className="mt-2.5 text-lg font-extrabold leading-snug">{greeting}</h1>
          <p className="text-[11px] text-white/80 mt-0.5">
            Hot meals in 10–15 mins, 55% off Smart Saver packs &amp; campus kitchens under ₹99.
          </p>

          {/* Student Rescue Trackers */}
          <div className="grid grid-cols-2 gap-2.5 mt-3.5">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm px-3 py-2 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-white/75 font-semibold">Meals Rescued</p>
                <p className="text-base font-extrabold">{mealsRescued} bowls</p>
              </div>
              <Leaf className="w-5 h-5 text-[#1BA672]" />
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm px-3 py-2 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-white/75 font-semibold">Money Saved</p>
                <p className="text-base font-extrabold">{formatINR(moneySaved)}</p>
              </div>
              <Sparkles className="w-5 h-5 text-[#FFE6D5]" />
            </div>
          </div>
        </div>

        {/* Budget Slider & Filter Chips */}
        <div className="px-4 pt-3.5 space-y-3">
          <div className="bg-white rounded-2xl p-3.5 shadow-card border border-black/[0.04]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-[#1F1F1F]">Max Budget Filter</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4ED] text-[#FF6A1A] text-xs font-extrabold">
                Up to {formatINR(maxBudget)}
              </span>
            </div>

            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={[maxBudget]}
              min={50}
              max={250}
              step={10}
              onValueChange={([val]) => setMaxBudget(val)}
            >
              <Slider.Track className="bg-[#ECECEF] relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-[#FF6A1A] rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb
                aria-label="Max budget"
                className="block w-5 h-5 bg-white border-2 border-[#FF6A1A] rounded-full shadow focus:outline-none cursor-grab active:cursor-grabbing"
              />
            </Slider.Root>

            <div className="flex justify-between text-[10px] text-[#6B7280] font-semibold mt-1">
              <span>₹50</span>
              <span>₹150</span>
              <span>₹250</span>
            </div>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border flex items-center gap-1.5 transition',
                vegOnly
                  ? 'bg-[#1BA672] text-white border-[#1BA672]'
                  : 'bg-white text-[#1F1F1F] border-black/10'
              )}
            >
              Veg only
            </button>
            <button
              type="button"
              onClick={() => setHighProtein((p) => !p)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition',
                highProtein
                  ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                  : 'bg-white text-[#1F1F1F] border-black/10'
              )}
            >
              High protein
            </button>
            <button
              type="button"
              onClick={() => setSortMode((s) => (s === 'fastest' ? 'default' : 'fastest'))}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition',
                sortMode === 'fastest'
                  ? 'bg-[#FF6A1A] text-white border-[#FF6A1A]'
                  : 'bg-white text-[#1F1F1F] border-black/10'
              )}
            >
              Fastest delivery
            </button>
            <button
              type="button"
              onClick={() => setSortMode((s) => (s === 'lowest' ? 'default' : 'lowest'))}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition',
                sortMode === 'lowest'
                  ? 'bg-[#FF6A1A] text-white border-[#FF6A1A]'
                  : 'bg-white text-[#1F1F1F] border-black/10'
              )}
            >
              Lowest price
            </button>
          </div>

          {/* 3 Hero Tabs */}
          <Tabs.Root
            value={tab}
            onValueChange={(val) => {
              setTab(val)
              setSearchParams({ tab: val }, { replace: true })
            }}
          >
            <Tabs.List className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-2xl shadow-card border border-black/5">
              <Tabs.Trigger
                value="instant"
                className={cn(
                  'py-2 px-1.5 rounded-xl text-[11px] font-extrabold text-center transition leading-tight',
                  tab === 'instant'
                    ? 'bg-[#FF6A1A] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F1F1F]'
                )}
              >
                Instant Hot Meals
              </Tabs.Trigger>
              <Tabs.Trigger
                value="smart-saver"
                className={cn(
                  'py-2 px-1.5 rounded-xl text-[11px] font-extrabold text-center transition leading-tight',
                  tab === 'smart-saver'
                    ? 'bg-[#1BA672] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F1F1F]'
                )}
              >
                Smart Saver Combos
              </Tabs.Trigger>
              <Tabs.Trigger
                value="budget"
                className={cn(
                  'py-2 px-1.5 rounded-xl text-[11px] font-extrabold text-center transition leading-tight',
                  tab === 'budget'
                    ? 'bg-[#1F1F1F] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F1F1F]'
                )}
              >
                Budget Kitchens
              </Tabs.Trigger>
            </Tabs.List>

            {/* TAB 1: INSTANT HOT MEALS */}
            <Tabs.Content value="instant" className="mt-3.5 space-y-3 pb-4">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <StudentMealCardSkeleton key={i} />)
              ) : filteredInstant.length === 0 ? (
                <EmptyFilterState onReset={() => setMaxBudget(250)} />
              ) : (
                filteredInstant.map((meal) => {
                  const withKit = Boolean(hotWaterSelected[meal.id])
                  const cartKey = `${meal.id}${withKit ? '__kit' : ''}`
                  const qty = getCartQty(cartKey)
                  const finalPrice = meal.price + (withKit ? meal.hotWaterAddonPrice : 0)

                  return (
                    <div
                      key={meal.id}
                      className="bg-white rounded-2xl p-3 shadow-card border border-black/[0.04] space-y-2.5"
                    >
                      <div className="flex gap-3">
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-[#ECECEF] shrink-0">
                          <img
                            src={meal.image}
                            alt={meal.name}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-[#1F1F1F]/85 text-white text-[9px] font-extrabold flex items-center gap-0.5">
                            <Flame className="w-2.5 h-2.5 text-[#FF6A1A]" /> Ready in{' '}
                            {meal.readyTimeMins} mins
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1.5">
                              <VegMarker type={meal.vegType} />
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6A1A]">
                                {meal.brand}
                              </span>
                            </div>
                            <span className="px-1.5 py-0.5 rounded-md bg-[#1BA672]/10 text-[#1BA672] text-[9px] font-extrabold">
                              10–15 min delivery
                            </span>
                          </div>

                          <h3 className="text-sm font-extrabold text-[#1F1F1F] mt-1 leading-snug">
                            {meal.name}
                          </h3>

                          <p className="text-[10px] text-[#6B7280] font-semibold mt-1">
                            {meal.weightGrams}g • {meal.calories} kcal •{' '}
                            <span className="text-[#1F1F1F] font-bold">{meal.proteinGrams}g protein</span>
                          </p>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm font-extrabold text-[#1F1F1F]">
                                {formatINR(finalPrice)}
                              </span>
                              <span className="text-[11px] text-[#9CA3AF] line-through">
                                {formatINR(meal.mrp)}
                              </span>
                            </div>

                            <AddStepper
                              size="sm"
                              quantity={qty}
                              onAdd={() => handleInstantAdd(meal)}
                              onIncrement={() => incrementItem(cartKey)}
                              onDecrement={() => decrementItem(cartKey)}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Hot water + bowl + spoon add-on */}
                      <button
                        type="button"
                        onClick={() =>
                          setHotWaterSelected((prev) => ({
                            ...prev,
                            [meal.id]: !prev[meal.id],
                          }))
                        }
                        className={cn(
                          'w-full px-3 py-2 rounded-xl border text-[11px] font-bold flex items-center justify-between transition',
                          withKit
                            ? 'bg-[#FFF4ED] border-[#FF6A1A] text-[#FF6A1A]'
                            : 'bg-[#F6F6F8] border-transparent text-[#4B5563]'
                        )}
                      >
                        <span className="flex items-center gap-1.5">
                          <CupSoda className="w-3.5 h-3.5" />
                          Hot water + bowl + spoon
                        </span>
                        <span>{withKit ? 'Added (+₹10)' : '+₹10'}</span>
                      </button>
                    </div>
                  )
                })
              )}
            </Tabs.Content>

            {/* TAB 2: SMART SAVER COMBOS */}
            <Tabs.Content value="smart-saver" className="mt-3.5 space-y-3 pb-4">
              {/* Meal type filter */}
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {(['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks'] as SaverCategory[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSaverCategory(cat)}
                      className={cn(
                        'px-3 py-1.5 rounded-xl text-[11px] font-extrabold border transition shrink-0',
                        saverCategory === cat
                          ? 'bg-[#1BA672] text-white border-[#1BA672]'
                          : 'bg-white text-[#1F1F1F] border-black/10'
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <StudentMealCardSkeleton key={i} />)
              ) : filteredCombos.length === 0 ? (
                <EmptyFilterState onReset={() => {
                  setMaxBudget(250)
                  setSaverCategory('All')
                }} />
              ) : (
                filteredCombos.map((combo) => {
                  const qty = getCartQty(combo.id)
                  const bestBeforeStr = getBestBeforeDate(combo.monthsToBestBefore)
                  const tooltipOpen = openTooltipId === combo.id

                  return (
                    <div
                      key={combo.id}
                      className="bg-white rounded-2xl p-3 shadow-card border border-black/[0.04] space-y-2.5"
                    >
                      <div className="flex gap-3">
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-[#ECECEF] shrink-0">
                          <img
                            src={combo.image}
                            alt={combo.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-[#1BA672] text-white text-[10px] font-extrabold">
                            {combo.discountPercent}% OFF
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1.5">
                              <VegMarker type={combo.vegType} />
                              <span className="text-[10px] font-bold text-[#6B7280] truncate">
                                {combo.brand}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-[#FF6A1A] flex items-center gap-0.5 shrink-0">
                              <Clock className="w-3 h-3" /> {combo.deliveryEtaMins}m
                            </span>
                          </div>

                          <h3 className="text-sm font-extrabold text-[#1F1F1F] mt-0.5 leading-snug">
                            {combo.title}
                          </h3>
                          <p className="text-[11px] text-[#6B7280] mt-0.5 line-clamp-2">
                            {combo.itemsIncluded.join(' + ')}
                          </p>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm font-extrabold text-[#1F1F1F]">
                                {formatINR(combo.price)}
                              </span>
                              <span className="text-[11px] text-[#9CA3AF] line-through">
                                {formatINR(combo.mrp)}
                              </span>
                            </div>

                            <AddStepper
                              size="sm"
                              quantity={qty}
                              onAdd={() => handleComboAdd(combo)}
                              onIncrement={() => incrementItem(combo.id)}
                              onDecrement={() => decrementItem(combo.id)}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Best Before & Quality Checked + Tooltip */}
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/5">
                        <span className="text-[10px] font-extrabold text-[#1F1F1F] bg-[#F6F6F8] px-2 py-1 rounded-lg">
                          Best before: {bestBeforeStr}
                        </span>

                        <Tooltip.Root
                          open={tooltipOpen}
                          onOpenChange={(open) => setOpenTooltipId(open ? combo.id : null)}
                        >
                          <Tooltip.Trigger asChild>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenTooltipId((cur) => (cur === combo.id ? null : combo.id))
                              }
                              className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#1BA672] bg-[#1BA672]/10 px-2 py-1 rounded-lg"
                            >
                              <ShieldCheck className="w-3 h-3" />
                              Quality checked • Safe to eat
                              <Info className="w-3 h-3" />
                            </button>
                          </Tooltip.Trigger>
                          <Tooltip.Portal>
                            <Tooltip.Content
                              side="top"
                              sideOffset={6}
                              className="z-[90] max-w-[240px] rounded-xl bg-[#1F1F1F] text-white p-2.5 text-[11px] leading-relaxed shadow-float"
                            >
                              Sealed surplus inventory with 1–2 months remaining before best-before
                              date. Lab-sealed &amp; safe to eat — discounted 30–60% to stop food
                              waste.
                              <Tooltip.Arrow className="fill-[#1F1F1F]" />
                            </Tooltip.Content>
                          </Tooltip.Portal>
                        </Tooltip.Root>
                      </div>
                    </div>
                  )
                })
              )}
            </Tabs.Content>

            {/* TAB 3: BUDGET KITCHENS */}
            <Tabs.Content value="budget" className="mt-3.5 space-y-3 pb-4">
              <div className="rounded-2xl bg-[#FFF4ED] border border-[#FF6A1A]/20 p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold text-[#1F1F1F]">
                    Budget Kitchens in {cityProfile.cityName} ({filteredKitchens.length})
                  </p>
                  <p className="text-[11px] text-[#6B7280]">
                    Tap any kitchen to unlock its Student Menu (meals from ₹49–₹99)
                  </p>
                </div>
                <GraduationCap className="w-6 h-6 text-[#FF6A1A] shrink-0" />
              </div>

              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <StudentMealCardSkeleton key={i} />)
              ) : filteredKitchens.length === 0 ? (
                <EmptyFilterState onReset={() => setMaxBudget(250)} />
              ) : (
                filteredKitchens.map((kitchen) => (
                  <RestaurantCard key={kitchen.id} restaurant={kitchen} studentMode />
                ))
              )}

              <button
                type="button"
                onClick={() => navigate('/home')}
                className="w-full py-2.5 rounded-xl bg-white border border-black/10 text-xs font-bold text-[#1F1F1F]"
              >
                Explore all 22 restaurants on Home →
              </button>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </AppShell>
    </Tooltip.Provider>
  )
}

const EmptyFilterState: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <div className="bg-white rounded-2xl p-6 text-center shadow-card">
    <p className="text-sm font-extrabold text-[#1F1F1F]">No meals fit this budget/filter</p>
    <p className="text-xs text-[#6B7280] mt-1">Try increasing the budget slider up to ₹250.</p>
    <button
      type="button"
      onClick={onReset}
      className="mt-3 px-4 py-2 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold"
    >
      Reset Budget to ₹250
    </button>
  </div>
)

