import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as Accordion from '@radix-ui/react-accordion'
import {
  BadgeCheck,
  GraduationCap,
  MapPin,
  Tag,
  Heart,
  HelpCircle,
  LogOut,
  RotateCcw,
  ChevronDown,
  Sparkles,
  Leaf,
  Clock,
  Star,
  Wallet,
  Plus,
} from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { AddressSheet } from '@/components/sheets/AddressSheet'
import { CouponsSheet } from '@/components/sheets/CouponsSheet'
import { BottomSheet } from '@/components/sheets/BottomSheet'
import { RestaurantCard } from '@/components/cards/RestaurantCard'
import { useUser } from '@/store/useUser'
import { useOrders } from '@/store/useOrders'
import { useCart } from '@/store/useCart'
import { RESTAURANTS } from '@/data/restaurants'
import { localizeRestaurants } from '@/lib/cityLocalizer'
import { formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

const FAQS = [
  {
    q: 'What are Smart Saver Combos and why are they 30–60% off?',
    a: 'They are sealed, lab-checked surplus snack and meal boxes with 1–2 months remaining before their best-before date. Completely safe to eat while cutting down campus food waste.',
  },
  {
    q: 'How does the "Hot water + bowl + spoon" add-on work?',
    a: 'If you are in a hostel room without a kettle, add +₹10 on any Instant Hot Meal and we send an insulated hot-water flask, disposable bowl, and spoon.',
  },
  {
    q: 'What perks do Verified Students get?',
    a: 'Free delivery above ₹99, automatic 5% student perk discount, and access to the STUDENT50 coupon.',
  },
]

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate()
  const {
    name,
    phone,
    isStudentVerified,
    studentEmail,
    walletBalance,
    mealsRescued,
    moneySaved,
    missedMealsLog,
    favoriteRestaurantIds,
    addresses,
    selectedAddressId,
    verifyStudent,
    topUpWallet,
    logout,
  } = useUser()
  const { orders } = useOrders()
  const { loadItemsForReorder } = useCart()

  const [addressOpen, setAddressOpen] = useState(false)
  const [couponsOpen, setCouponsOpen] = useState(false)
  const [favsOpen, setFavsOpen] = useState(false)

  const mostMissedMeal = useMemo(() => {
    const entries = Object.entries(missedMealsLog) as [string, number][]
    entries.sort((a, b) => b[1] - a[1])
    return entries[0]?.[0] ?? 'lunch'
  }, [missedMealsLog])

  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]

  const favoriteRestaurants = useMemo(
    () =>
      localizeRestaurants(RESTAURANTS, currentAddress).filter((r) =>
        favoriteRestaurantIds.includes(r.id)
      ),
    [favoriteRestaurantIds, currentAddress]
  )

  const handleReorder = (orderIdx: number) => {
    const order = orders[orderIdx]
    if (!order) return
    loadItemsForReorder(order.items, order.restaurantName)
    toast.success('Items added to cart!')
    navigate('/cart')
  }

  const handleLogout = () => {
    logout()
    toast.info('Signed out of Swiggy')
    navigate('/', { replace: true })
  }

  return (
    <AppShell>
      {/* Profile Header */}
      <div className="bg-white px-4 pt-5 pb-4 rounded-b-3xl shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-[#FF6A1A] text-white font-extrabold text-xl flex items-center justify-center shadow-sm">
              {(name || 'A').charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#1F1F1F]">{name || 'Aarav Sharma'}</h1>
              <p className="text-xs text-[#6B7280]">+91 {phone || '9876543210'}</p>
              {isStudentVerified ? (
                <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1BA672]/15 text-[#1BA672] text-[10px] font-extrabold">
                  <BadgeCheck className="w-3 h-3" /> Student Verified
                  {studentEmail ? ` • ${studentEmail}` : ''}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    verifyStudent({ email: 'student@campus.edu.in' })
                    toast.success('Student Verified badge unlocked!')
                  }}
                  className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFF4ED] text-[#FF6A1A] text-[10px] font-extrabold"
                >
                  <GraduationCap className="w-3 h-3" /> Tap to Verify Student ID
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4 pb-6">
        {/* Student Dashboard Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1F1F1F] to-[#322925] text-white p-4 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#FF6A1A]" /> Student Impact Dashboard
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15">
              Live Store
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/10 rounded-xl p-2.5">
              <Leaf className="w-4 h-4 text-[#1BA672] mx-auto" />
              <p className="text-sm font-extrabold mt-1">{mealsRescued}</p>
              <p className="text-[10px] text-white/75">Meals rescued</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5">
              <Sparkles className="w-4 h-4 text-[#FFE6D5] mx-auto" />
              <p className="text-sm font-extrabold mt-1">{formatINR(moneySaved)}</p>
              <p className="text-[10px] text-white/75">Money saved</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5">
              <Clock className="w-4 h-4 text-[#FF6A1A] mx-auto" />
              <p className="text-sm font-extrabold mt-1 capitalize">{mostMissedMeal}</p>
              <p className="text-[10px] text-white/75">Most missed</p>
            </div>
          </div>
        </div>

        {/* Swiggy Money Fake Wallet Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card flex items-center justify-between border border-black/[0.04]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#6B7280]">Swiggy Money (Mock Wallet)</p>
              <p className="text-base font-extrabold text-[#1F1F1F]">{formatINR(walletBalance)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              topUpWallet(500)
              toast.success('Added ₹500 to Swiggy Money (Mock)')
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#1F1F1F] text-white text-xs font-extrabold"
          >
            <Plus className="w-3.5 h-3.5" /> Add ₹500
          </button>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-card divide-y divide-black/5 overflow-hidden">
          <button
            type="button"
            onClick={() => setAddressOpen(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-[#1F1F1F] hover:bg-[#F6F6F8]"
          >
            <span className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#FF6A1A]" /> Saved Addresses
            </span>
            <span className="text-[#6B7280]">Manage →</span>
          </button>

          <button
            type="button"
            onClick={() => setCouponsOpen(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-[#1F1F1F] hover:bg-[#F6F6F8]"
          >
            <span className="flex items-center gap-2.5">
              <Tag className="w-4 h-4 text-[#1BA672]" /> Available Coupons (STUDENT50, FIRSTBITE)
            </span>
            <span className="text-[#6B7280]">View →</span>
          </button>

          <button
            type="button"
            onClick={() => setFavsOpen(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-[#1F1F1F] hover:bg-[#F6F6F8]"
          >
            <span className="flex items-center gap-2.5">
              <Heart className="w-4 h-4 text-[#FF6A1A]" /> Favourite Restaurants (
              {favoriteRestaurants.length})
            </span>
            <span className="text-[#6B7280]">Open →</span>
          </button>
        </div>

        {/* Order History with Reorder */}
        <div className="space-y-2.5">
          <h2 className="text-sm font-extrabold text-[#1F1F1F]">
            Order History ({orders.length})
          </h2>
          {orders.map((order, idx) => (
            <div key={order.id} className="bg-white rounded-2xl p-3.5 shadow-card space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-[#1F1F1F]">{order.restaurantName}</p>
                  <p className="text-[10px] text-[#6B7280]">
                    #{order.id} • {new Date(order.createdAt).toLocaleDateString()} •{' '}
                    {order.paymentMethod}
                    {order.transactionId ? ` (${order.transactionId})` : ''}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#1BA672]/10 text-[#1BA672] text-[10px] font-extrabold">
                  {order.status}
                </span>
              </div>

              <p className="text-[11px] text-[#4B5563] line-clamp-2">
                {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-black/5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[#1F1F1F]">
                    {formatINR(order.bill.grandTotal)}
                  </span>
                  {order.ratingGiven && (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#FF6A1A]">
                      <Star className="w-3 h-3 fill-[#FF6A1A]" /> {order.ratingGiven}/5
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {order.status !== 'Delivered' && (
                    <button
                      type="button"
                      onClick={() => navigate(`/tracking/${order.id}`)}
                      className="px-2.5 py-1.5 rounded-xl bg-[#FFF4ED] text-[#FF6A1A] text-[11px] font-extrabold"
                    >
                      Track Live
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleReorder(idx)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1F1F1F] text-white text-[11px] font-extrabold"
                  >
                    <RotateCcw className="w-3 h-3" /> Reorder
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Help FAQ Accordion */}
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <h2 className="text-xs font-extrabold text-[#1F1F1F] flex items-center gap-1.5 mb-2">
            <HelpCircle className="w-4 h-4 text-[#FF6A1A]" /> Help &amp; FAQs
          </h2>
          <Accordion.Root type="single" collapsible className="divide-y divide-black/5">
            {FAQS.map((item, i) => (
              <Accordion.Item key={i} value={`faq-${i}`} className="py-2">
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between text-left text-xs font-bold text-[#1F1F1F] py-1 group">
                    <span>{item.q}</span>
                    <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0 transition-transform group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="text-[11px] text-[#6B7280] leading-relaxed pt-1 pb-2">
                  {item.a}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full py-3 rounded-2xl bg-white border border-black/10 text-xs font-extrabold text-[#E23744] flex items-center justify-center gap-2 shadow-card"
        >
          <LogOut className="w-4 h-4" /> Log out &amp; Reset Demo
        </button>
      </div>

      <AddressSheet open={addressOpen} onClose={() => setAddressOpen(false)} />
      <CouponsSheet open={couponsOpen} onClose={() => setCouponsOpen(false)} itemTotal={200} />

      <BottomSheet
        open={favsOpen}
        onClose={() => setFavsOpen(false)}
        title="Favourite Restaurants"
      >
        {favoriteRestaurants.length === 0 ? (
          <p className="text-xs text-[#6B7280] text-center py-6">
            Tap the heart icon on any restaurant to save it here.
          </p>
        ) : (
          <div className="space-y-3">
            {favoriteRestaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </BottomSheet>
    </AppShell>
  )
}

