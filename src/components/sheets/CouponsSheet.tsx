import React, { useEffect, useState } from 'react'
import { Tag, Check, BadgeCheck } from 'lucide-react'
import { BottomSheet } from './BottomSheet'
import { api } from '@/lib/api'
import { Coupon } from '@/types'
import { useCart } from '@/store/useCart'
import { useUser } from '@/store/useUser'
import { useOrders } from '@/store/useOrders'
import { toast } from '@/components/ui/Toast'
import { cn, formatINR } from '@/lib/utils'

interface CouponsSheetProps {
  open: boolean
  onClose: () => void
  itemTotal: number
}

export const CouponsSheet: React.FC<CouponsSheetProps> = ({ open, onClose, itemTotal }) => {
  const [coupons, setCoupons] = useState<Coupon[]>([])
  const [manualCode, setManualCode] = useState('')
  const { appliedCoupon, applyCoupon } = useCart()
  const isStudentVerified = useUser((s) => s.isStudentVerified)
  const orders = useOrders((s) => s.orders)
  const isFirstOrder = orders.length <= 1

  useEffect(() => {
    if (open) {
      api.fetchCoupons().then(setCoupons)
    }
  }, [open])

  const getEligibilityError = (coupon: Coupon): string | null => {
    if (coupon.studentOnly && !isStudentVerified) return 'Requires Student Verification'
    if (coupon.firstOrderOnly && !isFirstOrder) return 'Only valid on your first order'
    if (itemTotal < coupon.minOrder)
      return `Add ${formatINR(coupon.minOrder - itemTotal)} more to unlock`
    return null
  }

  const handleApplyCoupon = (coupon: Coupon) => {
    const err = getEligibilityError(coupon)
    if (err) {
      toast.error(err)
      return
    }
    applyCoupon(coupon)
    toast.success(`Coupon ${coupon.code} applied!`)
    onClose()
  }

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const match = coupons.find((c) => c.code.toLowerCase() === manualCode.trim().toLowerCase())
    if (!match) {
      toast.error('Invalid coupon code')
      return
    }
    handleApplyCoupon(match)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Apply Coupon">
      <div className="space-y-4">
        <form onSubmit={handleManualSubmit} className="flex gap-2">
          <input
            type="text"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value.toUpperCase())}
            placeholder="Enter coupon code (e.g. STUDENT50)"
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs font-bold uppercase focus:outline-none focus:border-[#FF6A1A]"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#FF6A1A] text-white text-xs font-extrabold"
          >
            APPLY
          </button>
        </form>

        <div className="space-y-2.5">
          {coupons.map((coupon) => {
            const error = getEligibilityError(coupon)
            const isApplied = appliedCoupon?.code === coupon.code
            return (
              <div
                key={coupon.code}
                className={cn(
                  'p-3.5 rounded-2xl border bg-white transition',
                  isApplied ? 'border-[#1BA672] bg-[#1BA672]/5' : 'border-black/10',
                  error && 'opacity-70'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF4ED] border border-dashed border-[#FF6A1A] text-[#FF6A1A] text-xs font-extrabold">
                      <Tag className="w-3 h-3" /> {coupon.code}
                    </span>
                    {coupon.studentOnly && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#1BA672]">
                        <BadgeCheck className="w-3 h-3" /> Student
                      </span>
                    )}
                  </div>

                  {isApplied ? (
                    <button
                      type="button"
                      onClick={() => {
                        applyCoupon(null)
                        toast.info(`Removed ${coupon.code}`)
                      }}
                      className="text-xs font-extrabold text-[#1BA672] flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Applied (Remove)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon(coupon)}
                      className={cn(
                        'text-xs font-extrabold px-2.5 py-1 rounded-lg',
                        error ? 'text-[#6B7280]' : 'text-[#FF6A1A] bg-[#FFF4ED]'
                      )}
                    >
                      APPLY
                    </button>
                  )}
                </div>

                <p className="text-xs font-extrabold text-[#1F1F1F] mt-2">{coupon.title}</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5">{coupon.description}</p>
                {error && <p className="text-[11px] font-bold text-[#FF6A1A] mt-1.5">{error}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </BottomSheet>
  )
}

