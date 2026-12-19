import React from 'react'
import { AlertTriangle } from 'lucide-react'
import { PhoneDialog } from './BottomSheet'
import { useCart } from '@/store/useCart'
import { toast } from '@/components/ui/Toast'

export const ReplaceCartDialog: React.FC = () => {
  const { pendingConflict, activeRestaurantName, confirmReplaceCart, cancelReplaceCart } =
    useCart()

  return (
    <PhoneDialog open={Boolean(pendingConflict)} onClose={cancelReplaceCart}>
      <div className="flex flex-col gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-[#1F1F1F]">Replace cart items?</h3>
          <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
            Your cart currently has items from{' '}
            <span className="font-semibold text-[#1F1F1F]">
              {activeRestaurantName || 'another kitchen'}
            </span>
            . Do you want to discard them and add items from{' '}
            <span className="font-semibold text-[#1F1F1F]">
              {pendingConflict?.item.restaurantName}
            </span>
            ?
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 mt-2">
          <button
            type="button"
            onClick={cancelReplaceCart}
            className="py-2.5 rounded-xl border border-black/10 text-xs font-bold text-[#1F1F1F] hover:bg-[#F6F6F8] transition"
          >
            No, keep cart
          </button>
          <button
            type="button"
            onClick={() => {
              confirmReplaceCart()
              toast.success('Cart updated with new restaurant')
            }}
            className="py-2.5 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold hover:bg-[#E8550A] transition"
          >
            Yes, replace
          </button>
        </div>
      </div>
    </PhoneDialog>
  )
}

