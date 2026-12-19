import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Coupon, OrderBill } from '@/types'

interface PendingConflict {
  item: Omit<CartItem, 'quantity'>
  quantity: number
}

interface CartState {
  items: CartItem[]
  activeRestaurantId: string | null
  activeRestaurantName: string | null
  appliedCoupon: Coupon | null
  tip: number
  cookingInstructions: string
  pendingConflict: PendingConflict | null

  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => 'added' | 'conflict'
  confirmReplaceCart: () => void
  cancelReplaceCart: () => void
  incrementItem: (cartKey: string) => void
  decrementItem: (cartKey: string) => void
  removeItem: (cartKey: string) => void
  clearCart: () => void
  applyCoupon: (coupon: Coupon | null) => void
  setTip: (tip: number) => void
  setCookingInstructions: (text: string) => void
  loadItemsForReorder: (items: CartItem[], restaurantName: string) => void
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      activeRestaurantId: null,
      activeRestaurantName: null,
      appliedCoupon: null,
      tip: 0,
      cookingInstructions: '',
      pendingConflict: null,

      addItem: (item, quantity = 1) => {
        const state = get()

        // Restaurant conflict check: only when adding a restaurant dish and cart already holds items from another restaurant
        if (
          item.source === 'restaurant' &&
          state.items.length > 0 &&
          state.activeRestaurantId &&
          item.restaurantId &&
          state.activeRestaurantId !== item.restaurantId
        ) {
          set({ pendingConflict: { item, quantity } })
          return 'conflict'
        }

        const existing = state.items.find((i) => i.cartKey === item.cartKey)
        const nextItems = existing
          ? state.items.map((i) =>
              i.cartKey === item.cartKey ? { ...i, quantity: i.quantity + quantity } : i
            )
          : [...state.items, { ...item, quantity }]

        set({
          items: nextItems,
          activeRestaurantId:
            item.source === 'restaurant'
              ? item.restaurantId ?? state.activeRestaurantId
              : state.activeRestaurantId,
          activeRestaurantName:
            item.source === 'restaurant'
              ? item.restaurantName ?? state.activeRestaurantName
              : state.activeRestaurantName,
        })
        return 'added'
      },

      confirmReplaceCart: () => {
        const conflict = get().pendingConflict
        if (!conflict) return
        set({
          items: [{ ...conflict.item, quantity: conflict.quantity }],
          activeRestaurantId: conflict.item.restaurantId ?? null,
          activeRestaurantName: conflict.item.restaurantName ?? null,
          appliedCoupon: null,
          pendingConflict: null,
        })
      },

      cancelReplaceCart: () => set({ pendingConflict: null }),

      incrementItem: (cartKey) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),

      decrementItem: (cartKey) =>
        set((state) => {
          const updated = state.items
            .map((i) => (i.cartKey === cartKey ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0)
          const hasRestaurantItem = updated.some((i) => i.source === 'restaurant')
          return {
            items: updated,
            activeRestaurantId: hasRestaurantItem ? state.activeRestaurantId : null,
            activeRestaurantName: hasRestaurantItem ? state.activeRestaurantName : null,
            appliedCoupon: updated.length === 0 ? null : state.appliedCoupon,
          }
        }),

      removeItem: (cartKey) =>
        set((state) => {
          const updated = state.items.filter((i) => i.cartKey !== cartKey)
          const hasRestaurantItem = updated.some((i) => i.source === 'restaurant')
          return {
            items: updated,
            activeRestaurantId: hasRestaurantItem ? state.activeRestaurantId : null,
            activeRestaurantName: hasRestaurantItem ? state.activeRestaurantName : null,
            appliedCoupon: updated.length === 0 ? null : state.appliedCoupon,
          }
        }),

      clearCart: () =>
        set({
          items: [],
          activeRestaurantId: null,
          activeRestaurantName: null,
          appliedCoupon: null,
          tip: 0,
          cookingInstructions: '',
          pendingConflict: null,
        }),

      applyCoupon: (coupon) => set({ appliedCoupon: coupon }),

      setTip: (tip) => set({ tip }),

      setCookingInstructions: (text) => set({ cookingInstructions: text }),

      loadItemsForReorder: (items, restaurantName) => {
        const firstRestItem = items.find((i) => i.source === 'restaurant')
        set({
          items: items.map((i) => ({ ...i })),
          activeRestaurantId: firstRestItem?.restaurantId ?? null,
          activeRestaurantName: firstRestItem ? restaurantName : null,
          appliedCoupon: null,
          tip: 0,
        })
      },
    }),
    {
      name: 'swiggy-cart-storage',
      partialize: (state) => ({
        items: state.items,
        activeRestaurantId: state.activeRestaurantId,
        activeRestaurantName: state.activeRestaurantName,
        appliedCoupon: state.appliedCoupon,
        tip: state.tip,
        cookingInstructions: state.cookingInstructions,
      }),
    }
  )
)

/**
 * Pure computed bill calculator — every line item derived dynamically.
 */
export function computeBill(params: {
  items: CartItem[]
  isStudentVerified: boolean
  appliedCoupon: Coupon | null
  tip: number
  isFirstOrder: boolean
}): { bill: OrderBill; couponError: string | null } {
  const { items, isStudentVerified, appliedCoupon, tip, isFirstOrder } = params

  const itemTotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
  const mrpSavings = items.reduce((sum, i) => {
    const orig = i.originalPrice && i.originalPrice > i.unitPrice ? i.originalPrice : i.unitPrice
    return sum + (orig - i.unitPrice) * i.quantity
  }, 0)

  if (items.length === 0) {
    return {
      bill: {
        itemTotal: 0,
        deliveryFee: 0,
        platformFee: 0,
        gst: 0,
        studentDiscount: 0,
        couponDiscount: 0,
        tip: 0,
        grandTotal: 0,
        totalSaved: 0,
      },
      couponError: null,
    }
  }

  // Student perk: free delivery above ₹99 when verified
  const freeStudentDelivery = isStudentVerified && itemTotal >= 99
  const deliveryFee = freeStudentDelivery ? 0 : itemTotal >= 299 ? 0 : 25
  const platformFee = 6
  const gst = Math.round(itemTotal * 0.05)

  // Automatic 5% verified student perk discount (up to ₹30)
  const studentDiscount = isStudentVerified ? Math.min(30, Math.round(itemTotal * 0.05)) : 0

  let couponDiscount = 0
  let couponError: string | null = null

  if (appliedCoupon) {
    if (appliedCoupon.studentOnly && !isStudentVerified) {
      couponError = 'Verify student status to use this coupon'
    } else if (appliedCoupon.firstOrderOnly && !isFirstOrder) {
      couponError = 'Valid only on your first Swiggy order'
    } else if (itemTotal < appliedCoupon.minOrder) {
      couponError = `Add ₹${appliedCoupon.minOrder - itemTotal} more to apply ${appliedCoupon.code}`
    } else if (appliedCoupon.discountType === 'flat') {
      couponDiscount = appliedCoupon.discountValue
    } else {
      const raw = Math.round((itemTotal * appliedCoupon.discountValue) / 100)
      couponDiscount = appliedCoupon.maxDiscount ? Math.min(appliedCoupon.maxDiscount, raw) : raw
    }
  }

  const grandTotal = Math.max(
    0,
    itemTotal + deliveryFee + platformFee + gst + tip - studentDiscount - couponDiscount
  )
  const deliverySaved = freeStudentDelivery ? 25 : 0
  const totalSaved = mrpSavings + studentDiscount + couponDiscount + deliverySaved

  return {
    bill: {
      itemTotal,
      deliveryFee,
      platformFee,
      gst,
      studentDiscount,
      couponDiscount,
      tip,
      grandTotal,
      totalSaved,
    },
    couponError,
  }
}

