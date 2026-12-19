import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  Phone,
  Star,
  Clock,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { useOrders } from '@/store/useOrders'
import { OrderStatus } from '@/types'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

const STEPS: OrderStatus[] = ['Placed', 'Preparing', 'Out for delivery', 'Delivered']

export const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const { orders, updateOrderStatus, rateOrder } = useOrders()

  const order = orders.find((o) => o.id === orderId) || orders[0]
  const [secondsLeft, setSecondsLeft] = useState(order?.etaMins ? order.etaMins * 60 : 720)
  const [rating, setRating] = useState(order?.ratingGiven || 0)
  const [comment, setComment] = useState(order?.ratingComment || '')

  // Auto-advance order status every ~8 seconds for pitch demo
  useEffect(() => {
    if (!order || order.status === 'Delivered') return
    const timer = setInterval(() => {
      const idx = STEPS.indexOf(order.status)
      if (idx >= 0 && idx < STEPS.length - 1) {
        const nextStatus = STEPS[idx + 1]
        updateOrderStatus(order.id, nextStatus)
        toast.info(`Order status: ${nextStatus}`)
      }
    }, 8000)
    return () => clearInterval(timer)
  }, [order, updateOrderStatus])

  // Countdown clock
  useEffect(() => {
    if (!order || order.status === 'Delivered') return
    const tick = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1))
    }, 1000)
    return () => clearInterval(tick)
  }, [order])

  if (!order) {
    return (
      <AppShell hideBottomNav hideFloatingCart>
        <div className="p-6 text-center mt-12 space-y-3">
          <p className="text-sm font-bold">No active order found</p>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="px-4 py-2 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold"
          >
            Go Home
          </button>
        </div>
      </AppShell>
    )
  }

  const currentIdx = STEPS.indexOf(order.status)
  const minsLeft = Math.max(1, Math.ceil(secondsLeft / 60))
  const riderProgress = currentIdx === 0 ? 15 : currentIdx === 1 ? 42 : currentIdx === 2 ? 75 : 92

  const handleSubmitRating = () => {
    if (rating === 0) {
      toast.error('Tap a star rating first')
      return
    }
    rateOrder(order.id, rating, comment)
    toast.success('Thanks for rating! Order saved in Profile.')
    navigate('/profile')
  }

  return (
    <AppShell hideBottomNav hideFloatingCart>
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-black/5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="w-8 h-8 rounded-full bg-[#F6F6F8] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-extrabold text-[#1F1F1F]">Order #{order.id}</h1>
            <p className="text-[11px] text-[#6B7280]">{order.restaurantName}</p>
          </div>
        </div>
        {order.status !== 'Delivered' && (
          <span className="px-2.5 py-1 rounded-full bg-[#FFF4ED] text-[#FF6A1A] text-[11px] font-extrabold inline-flex items-center gap-1">
            <Clock className="w-3 h-3" /> {minsLeft} mins
          </span>
        )}
      </div>

      <div className="p-4 space-y-4 pb-10">
        {/* Map Placeholder with Animated Rider */}
        <div className="relative h-48 rounded-3xl overflow-hidden shadow-card border border-black/10 bg-[#EAEFF2]">
          <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
            <rect width="360" height="190" fill="#EAEFF2" />
            <path
              d="M0 45 H360 M0 120 H360 M65 0 V190 M180 0 V190 M290 0 V190"
              stroke="#FFFFFF"
              strokeWidth="10"
            />
            <rect x="85" y="60" width="75" height="42" rx="6" fill="#D5E8D4" />
            <rect x="200" y="135" width="75" height="38" rx="6" fill="#DCE4EA" />
            {/* Route line */}
            <path
              d="M45 145 Q 150 95, 305 50"
              stroke="#FF6A1A"
              strokeWidth="4"
              strokeDasharray="6 6"
              fill="none"
            />
          </svg>

          {/* Kitchen Pin */}
          <div className="absolute left-6 bottom-8 px-2 py-0.5 rounded-full bg-[#1F1F1F] text-white text-[9px] font-bold shadow">
            Kitchen
          </div>

          {/* Destination Pin */}
          <div className="absolute right-6 top-7 flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-[#1BA672] text-white flex items-center justify-center shadow">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <span className="mt-0.5 px-2 py-0.5 rounded-full bg-white text-[#1F1F1F] text-[9px] font-extrabold shadow">
              {order.address.label}
            </span>
          </div>

          {/* Animated Rider Icon */}
          <motion.div
            animate={{
              left: `${riderProgress}%`,
              top: `${100 - riderProgress * 0.65}%`,
            }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FF6A1A] text-white flex items-center justify-center shadow-float ring-4 ring-white"
          >
            <Bike className="w-5 h-5" />
          </motion.div>

          <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-bold text-[#1F1F1F]">
            Auto-updates every ~8s
          </div>
        </div>

        {/* Status Stepper */}
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-extrabold text-[#1F1F1F]">
              {order.status === 'Delivered'
                ? 'Delivered! Enjoy your meal 🎉'
                : `${order.status}...`}
            </h2>
            {order.status !== 'Delivered' && (
              <button
                type="button"
                onClick={() => {
                  const next = STEPS[Math.min(STEPS.length - 1, currentIdx + 1)]
                  updateOrderStatus(order.id, next)
                }}
                className="text-[11px] font-bold text-[#FF6A1A]"
              >
                Skip step →
              </button>
            )}
          </div>

          <div className="space-y-3">
            {STEPS.map((step, idx) => {
              const done = idx <= currentIdx
              const active = idx === currentIdx
              return (
                <div key={step} className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors',
                      done ? 'bg-[#1BA672] text-white' : 'bg-[#F6F6F8] text-[#9CA3AF]'
                    )}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <span
                      className={cn(
                        'text-xs',
                        active
                          ? 'font-extrabold text-[#1F1F1F]'
                          : done
                          ? 'font-semibold text-[#1F1F1F]'
                          : 'font-medium text-[#9CA3AF]'
                      )}
                    >
                      {step}
                    </span>
                    {active && order.status !== 'Delivered' && (
                      <span className="text-[10px] font-bold text-[#FF6A1A] animate-pulse">
                        Live
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Rider Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center font-extrabold text-sm">
              {order.riderName.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#1F1F1F]">
                {order.riderName} • <span className="text-[#1BA672]">★ {order.riderRating}</span>
              </p>
              <p className="text-[11px] text-[#6B7280]">Your Swiggy delivery partner</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => toast.info(`Calling ${order.riderName} (${order.riderPhone})`)}
            className="w-9 h-9 rounded-xl bg-[#1BA672]/10 text-[#1BA672] flex items-center justify-center"
          >
            <Phone className="w-4 h-4" />
          </button>
        </div>

        {/* Rating Card after Delivery */}
        {order.status === 'Delivered' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-4 shadow-card border border-[#1BA672]/30 space-y-3"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF6A1A]" />
              <h3 className="text-sm font-extrabold text-[#1F1F1F]">Rate your meal &amp; delivery</h3>
            </div>
            <div className="flex items-center justify-center gap-2 py-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 active:scale-90 transition"
                >
                  <Star
                    className={cn(
                      'w-8 h-8 transition',
                      star <= rating
                        ? 'fill-[#FF6A1A] text-[#FF6A1A]'
                        : 'text-[#D1D5DB]'
                    )}
                  />
                </button>
              ))}
            </div>
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Quick feedback (optional)..."
              className="w-full px-3 py-2.5 rounded-xl bg-[#F6F6F8] text-xs font-medium focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSubmitRating}
              className="w-full py-3 rounded-xl bg-[#1BA672] text-white text-xs font-extrabold"
            >
              Submit Rating &amp; View in Profile
            </button>
          </motion.div>
        )}

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-3.5 shadow-card text-xs space-y-1.5">
          <div className="flex justify-between font-extrabold text-[#1F1F1F]">
            <span>Order Summary ({order.items.length} items)</span>
            <span>{formatINR(order.bill.grandTotal)}</span>
          </div>
          <p className="text-[11px] text-[#6B7280]">
            {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
          </p>
          <div className="pt-1.5 border-t border-black/5 flex items-center justify-between text-[10px] text-[#6B7280]">
            <span>
              Paid via <strong className="text-[#1F1F1F]">{order.paymentMethod}</strong>
              {order.paymentDetail ? ` (${order.paymentDetail})` : ''}
            </span>
            {order.transactionId && (
              <span className="font-mono font-bold text-[#1BA672]">{order.transactionId}</span>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

