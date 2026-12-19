import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DineoutBooking, Order, OrderStatus } from '@/types'

interface OrdersState {
  orders: Order[]
  dineoutBookings: DineoutBooking[]
  addOrder: (order: Order) => void
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  rateOrder: (orderId: string, rating: number, comment?: string) => void
  addDineoutBooking: (booking: DineoutBooking) => void
}

const SAMPLE_PAST_ORDER: Order = {
  id: 'SWG842190',
  createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  restaurantName: 'DesiBowl • Swiggy Student Meals',
  items: [
    {
      cartKey: 'im1',
      itemId: 'im1',
      source: 'instant-meal',
      name: 'Dal Makhani & Jeera Rice Bowl',
      image:
        'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      vegType: 'veg',
      unitPrice: 89,
      originalPrice: 115,
      quantity: 1,
      isRescuedMeal: true,
    },
    {
      cartKey: 'im3',
      itemId: 'im3',
      source: 'instant-meal',
      name: 'Classic Tadka Upma Cup',
      image:
        'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80',
      vegType: 'veg',
      unitPrice: 49,
      originalPrice: 65,
      quantity: 1,
      isRescuedMeal: true,
    },
  ],
  address: {
    id: 'addr-hostel',
    label: 'Hostel',
    line1: 'Block B, Room 308, Crescent Student Hostel',
    landmark: 'Opposite Tech Park Gate 2',
    area: 'Koramangala 4th Block',
    pincode: '560034',
  },
  paymentMethod: 'UPI',
  paymentDetail: 'aarav@okicici',
  transactionId: 'TXN_SWG_842190',
  bill: {
    itemTotal: 138,
    deliveryFee: 0,
    platformFee: 6,
    gst: 7,
    studentDiscount: 7,
    couponDiscount: 0,
    tip: 0,
    grandTotal: 144,
    totalSaved: 74,
  },
  status: 'Delivered',
  etaMins: 12,
  riderName: 'Karthik M.',
  riderPhone: '+91 98450 22190',
  riderRating: 4.9,
  ratingGiven: 5,
  mealsRescuedCount: 2,
  mealPeriodAtOrder: 'lunch',
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [SAMPLE_PAST_ORDER],
      dineoutBookings: [],

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        })),

      rateOrder: (orderId, rating, comment) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, ratingGiven: rating, ratingComment: comment } : o
          ),
        })),

      addDineoutBooking: (booking) =>
        set((state) => ({
          dineoutBookings: [booking, ...state.dineoutBookings],
        })),
    }),
    {
      name: 'swiggy-orders-storage',
    }
  )
)

