import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Tag,
  ChevronRight,
  MapPin,
  Clock,
  ShieldCheck,
  Wallet,
  CreditCard,
  Smartphone,
  Banknote,
  Sparkles,
  X,
} from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { VegMarker } from '@/components/ui/VegMarker'
import { AddStepper } from '@/components/ui/AddStepper'
import { AddressSheet } from '@/components/sheets/AddressSheet'
import { CouponsSheet } from '@/components/sheets/CouponsSheet'
import { PaymentSheet } from '@/components/sheets/PaymentSheet'
import { computeBill, useCart } from '@/store/useCart'
import { useUser } from '@/store/useUser'
import { useOrders } from '@/store/useOrders'
import { api } from '@/lib/api'
import { getMealPeriod } from '@/lib/time'
import { PaymentMethod } from '@/types'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; sub: string; icon: React.ElementType }[] = [
  { id: 'UPI', label: 'UPI (GPay / PhonePe)', sub: 'Instant zero-fee mock pay', icon: Smartphone },
  { id: 'Card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'Wallet', label: 'Swiggy Money Wallet', sub: '1-tap instant wallet pay', icon: Wallet },
  { id: 'COD', label: 'Cash on Delivery', sub: 'Pay at hostel gate', icon: Banknote },
]

export const CartPage: React.FC = () => {
  const navigate = useNavigate()
  const {
    items,
    activeRestaurantName,
    appliedCoupon,
    tip,
    cookingInstructions,
    incrementItem,
    decrementItem,
    applyCoupon,
    setTip,
    setCookingInstructions,
    clearCart,
  } = useCart()
  const { addresses, selectedAddressId, isStudentVerified, walletBalance, recordRescueStats } =
    useUser()
  const { orders, addOrder } = useOrders()

  const [addressOpen, setAddressOpen] = useState(false)
  const [couponsOpen, setCouponsOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI')

  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]
  const isFirstOrder = orders.length <= 1

  const { bill, couponError } = useMemo(
    () =>
      computeBill({
        items,
        isStudentVerified,
        appliedCoupon,
        tip,
        isFirstOrder,
      }),
    [items, isStudentVerified, appliedCoupon, tip, isFirstOrder]
  )

  const handlePaymentComplete = async (paymentResult: {
    method: PaymentMethod
    detail: string
    transactionId: string
  }) => {
    if (items.length === 0 || !currentAddress) return
    const { orderId } = await api.placeOrder()

    const rescuedCount = items
      .filter((i) => i.isRescuedMeal || i.source === 'instant-meal' || i.source === 'smart-saver')
      .reduce((sum, i) => sum + i.quantity, 0)

    const restaurantTitle =
      activeRestaurantName ||
      (items[0]?.source === 'instamart'
        ? 'Swiggy Instamart'
        : 'Swiggy Student Meals')

    const period = getMealPeriod()
    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({ ...i })),
      restaurantName: restaurantTitle,
      address: currentAddress,
      paymentMethod: paymentResult.method,
      paymentDetail: paymentResult.detail,
      transactionId: paymentResult.transactionId,
      couponCode: couponError ? undefined : appliedCoupon?.code,
      instructions: cookingInstructions.trim() || undefined,
      bill,
      status: 'Placed' as const,
      etaMins: items.some((i) => i.source === 'instamart' || i.source === 'instant-meal') ? 12 : 20,
      riderName: 'Rohan Verma',
      riderPhone: '+91 98801 44312',
      riderRating: 4.8,
      mealsRescuedCount: rescuedCount,
      mealPeriodAtOrder: period,
    }

    addOrder(newOrder)
    if (rescuedCount > 0 || bill.totalSaved > 0) {
      recordRescueStats(rescuedCount, bill.totalSaved, period)
    }
    setPaymentOpen(false)
    clearCart()
    toast.success(`Order ${orderId} placed!`)
    navigate(`/tracking/${orderId}`, { replace: true })
  }

  if (items.length === 0) {
    return (
      <AppShell hideBottomNav hideFloatingCart>
        <div className="bg-white px-4 py-3.5 border-b border-black/5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-[#F6F6F8] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-base font-extrabold">Your Cart</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center mt-12">
          <div className="w-20 h-20 rounded-3xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center mb-4">
            <Sparkles className="w-9 h-9" />
          </div>
          <h2 className="text-lg font-extrabold text-[#1F1F1F]">Your cart is empty</h2>
          <p className="text-xs text-[#6B7280] mt-1.5 max-w-[250px]">
            Grab a 3-min hot bowl from Student Meals or explore campus kitchens near you.
          </p>
          <div className="flex gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => navigate('/student-meals')}
              className="px-4 py-2.5 rounded-xl bg-[#FF6A1A] text-white text-xs font-extrabold"
            >
              Student Meals
            </button>
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="px-4 py-2.5 rounded-xl bg-[#1F1F1F] text-white text-xs font-extrabold"
            >
              Browse Food
            </button>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell hideBottomNav hideFloatingCart>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white px-4 py-3 border-b border-black/5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-[#F6F6F8] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-extrabold text-[#1F1F1F]">
              {activeRestaurantName || 'Checkout'}
            </h1>
            <p className="text-[11px] text-[#6B7280] flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#1BA672]" /> Delivery in ~14 mins to{' '}
              {currentAddress?.label}
            </p>
          </div>
        </div>
        {bill.totalSaved > 0 && (
          <span className="px-2.5 py-1 rounded-full bg-[#1BA672]/10 text-[#1BA672] text-[10px] font-extrabold">
            Saving {formatINR(bill.totalSaved)}
          </span>
        )}
      </div>

      <div className="p-4 space-y-3.5 pb-28">
        {/* Items Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card space-y-3">
          {items.map((item) => (
            <div key={item.cartKey} className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 min-w-0">
                <VegMarker type={item.vegType} className="mt-1" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1F1F1F] leading-snug">{item.name}</p>
                  {item.customizationSummary && (
                    <p className="text-[10px] text-[#6B7280] mt-0.5">{item.customizationSummary}</p>
                  )}
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs font-extrabold text-[#1F1F1F]">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                    {item.originalPrice && item.originalPrice > item.unitPrice && (
                      <span className="text-[10px] text-[#9CA3AF] line-through">
                        {formatINR(item.originalPrice * item.quantity)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <AddStepper
                size="sm"
                quantity={item.quantity}
                onAdd={() => incrementItem(item.cartKey)}
                onIncrement={() => incrementItem(item.cartKey)}
                onDecrement={() => decrementItem(item.cartKey)}
              />
            </div>
          ))}

          <input
            type="text"
            value={cookingInstructions}
            onChange={(e) => setCookingInstructions(e.target.value)}
            placeholder="Add cooking / hostel gate instructions..."
            className="w-full px-3 py-2 rounded-xl bg-[#F6F6F8] text-xs font-medium placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FF6A1A]"
          />
        </div>

        {/* Coupon Section */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card">
          {appliedCoupon ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#1BA672]/10 text-[#1BA672] flex items-center justify-center">
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#1F1F1F]">
                    {appliedCoupon.code} applied
                  </p>
                  <p className="text-[11px] text-[#1BA672] font-semibold">
                    {couponError ? couponError : `Saving ${formatINR(bill.couponDiscount)}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCouponsOpen(true)}
                  className="text-[11px] font-bold text-[#FF6A1A]"
                >
                  Change
                </button>
                <button
                  type="button"
                  aria-label="Remove coupon"
                  onClick={() => applyCoupon(null)}
                  className="w-6 h-6 rounded-full bg-[#F6F6F8] flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setCouponsOpen(true)}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center">
                  <Tag className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold text-[#1F1F1F]">Apply Coupon</p>
                  <p className="text-[11px] text-[#6B7280]">
                    Try STUDENT50, FIRSTBITE or SAVE20
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6B7280]" />
            </button>
          )}
        </div>

        {/* Tip Your Rider */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card">
          <p className="text-xs font-extrabold text-[#1F1F1F]">Tip your delivery partner</p>
          <p className="text-[11px] text-[#6B7280] mt-0.5">
            100% of your tip goes directly to your rider.
          </p>
          <div className="grid grid-cols-4 gap-2 mt-2.5">
            {[0, 20, 30, 50].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setTip(amt)}
                className={cn(
                  'py-2 rounded-xl text-xs font-extrabold border transition',
                  tip === amt
                    ? 'bg-[#FFF4ED] border-[#FF6A1A] text-[#FF6A1A]'
                    : 'bg-[#F6F6F8] border-transparent text-[#1F1F1F]'
                )}
              >
                {amt === 0 ? 'No Tip' : `₹${amt}`}
              </button>
            ))}
          </div>
        </div>

        {/* Bill Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-card space-y-2 text-xs">
          <p className="text-xs font-extrabold text-[#1F1F1F] mb-1">Bill Details</p>
          <div className="flex justify-between text-[#4B5563]">
            <span>Item Total</span>
            <span className="font-bold text-[#1F1F1F]">{formatINR(bill.itemTotal)}</span>
          </div>
          <div className="flex justify-between text-[#4B5563]">
            <span>
              Delivery Fee{' '}
              {isStudentVerified && bill.itemTotal >= 99 && (
                <span className="text-[10px] font-bold text-[#1BA672]">(Student Free!)</span>
              )}
            </span>
            <span className={cn('font-bold', bill.deliveryFee === 0 && 'text-[#1BA672]')}>
              {bill.deliveryFee === 0 ? 'FREE' : formatINR(bill.deliveryFee)}
            </span>
          </div>
          <div className="flex justify-between text-[#4B5563]">
            <span>Platform Fee</span>
            <span className="font-bold text-[#1F1F1F]">{formatINR(bill.platformFee)}</span>
          </div>
          <div className="flex justify-between text-[#4B5563]">
            <span>GST &amp; Packaging (5%)</span>
            <span className="font-bold text-[#1F1F1F]">{formatINR(bill.gst)}</span>
          </div>
          {bill.studentDiscount > 0 && (
            <div className="flex justify-between text-[#1BA672] font-bold">
              <span>Verified Student Perk (5%)</span>
              <span>-{formatINR(bill.studentDiscount)}</span>
            </div>
          )}
          {bill.couponDiscount > 0 && (
            <div className="flex justify-between text-[#1BA672] font-bold">
              <span>Coupon ({appliedCoupon?.code})</span>
              <span>-{formatINR(bill.couponDiscount)}</span>
            </div>
          )}
          {bill.tip > 0 && (
            <div className="flex justify-between text-[#4B5563]">
              <span>Rider Tip</span>
              <span className="font-bold text-[#1F1F1F]">{formatINR(bill.tip)}</span>
            </div>
          )}
          <div className="border-t border-black/10 pt-2.5 mt-2 flex justify-between text-sm font-extrabold text-[#1F1F1F]">
            <span>To Pay</span>
            <span>{formatINR(bill.grandTotal)}</span>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card flex items-center justify-between gap-2">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#1F1F1F]">
                Delivering to {currentAddress?.label}
              </p>
              <p className="text-[11px] text-[#6B7280] truncate">{currentAddress?.line1}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAddressOpen(true)}
            className="text-xs font-extrabold text-[#FF6A1A] shrink-0"
          >
            Change
          </button>
        </div>

        {/* Mock Payment Selection */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card space-y-2">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs font-extrabold text-[#1F1F1F]">Payment Method (Mock)</p>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1BA672]">
              <ShieldCheck className="w-3 h-3" /> Safe Demo
            </span>
          </div>
          {PAYMENT_OPTIONS.map((opt) => {
            const Icon = opt.icon
            const active = paymentMethod === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPaymentMethod(opt.id)}
                className={cn(
                  'w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition',
                  active ? 'border-[#FF6A1A] bg-[#FFF4ED]/50' : 'border-black/10'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center',
                      active ? 'bg-[#FF6A1A] text-white' : 'bg-[#F6F6F8] text-[#1F1F1F]'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1F1F1F]">{opt.label}</p>
                    <p className="text-[10px] text-[#6B7280]">
                      {opt.id === 'Wallet'
                        ? `Balance ${formatINR(walletBalance)} available`
                        : opt.sub}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                    active ? 'border-[#FF6A1A]' : 'border-black/20'
                  )}
                >
                  {active && <span className="w-2 h-2 rounded-full bg-[#FF6A1A]" />}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Sticky Place Order Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-black/5 px-4 py-3 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={() => setPaymentOpen(true)}
          className="w-full py-3.5 rounded-2xl bg-[#FF6A1A] text-white font-extrabold text-sm flex items-center justify-between px-5 shadow-card active:scale-[0.99] transition"
        >
          <span>Total {formatINR(bill.grandTotal)}</span>
          <span>Proceed to Pay →</span>
        </button>
      </div>

      <AddressSheet open={addressOpen} onClose={() => setAddressOpen(false)} />
      <CouponsSheet
        open={couponsOpen}
        onClose={() => setCouponsOpen(false)}
        itemTotal={bill.itemTotal}
      />
      <PaymentSheet
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        amount={bill.grandTotal}
        initialMethod={paymentMethod}
        onPaymentComplete={handlePaymentComplete}
      />
    </AppShell>
  )
}

