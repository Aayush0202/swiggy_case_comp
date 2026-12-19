import { RESTAURANTS, DINEOUT_RESTAURANTS } from '@/data/restaurants'
import { DISHES } from '@/data/dishes'
import { GROCERY_ITEMS } from '@/data/groceries'
import { INSTANT_MEALS, SMART_SAVER_COMBOS } from '@/data/studentMeals'
import { COUPONS } from '@/data/coupons'
import { localizeDineout, localizeRestaurants } from '@/lib/cityLocalizer'
import { useUser } from '@/store/useUser'
import {
  Address,
  Restaurant,
  Dish,
  GroceryItem,
  InstantMeal,
  SmartSaverCombo,
  Coupon,
  DineoutRestaurant,
} from '@/types'

function delay(ms?: number): Promise<void> {
  const duration = ms ?? 320 + Math.floor(Math.random() * 380) // 320-700ms simulated network latency
  return new Promise((resolve) => setTimeout(resolve, duration))
}

function getActiveAddress(override?: Address): Address | undefined {
  if (override) return override
  const state = useUser.getState()
  return state.addresses.find((a) => a.id === state.selectedAddressId) || state.addresses[0]
}

export const api = {
  async sendOtp(_phone: string): Promise<{ success: boolean }> {
    await delay(400)
    return { success: true }
  },

  async verifyOtp(_phone: string, otp: string): Promise<{ success: boolean }> {
    await delay(450)
    return { success: otp.trim().length === 4 }
  },

  async verifyStudentStatus(_payload: {
    email?: string
    idUploaded?: boolean
  }): Promise<{ verified: boolean }> {
    await delay(650)
    return { verified: true }
  },

  async fetchRestaurants(address?: Address): Promise<Restaurant[]> {
    await delay(420)
    return localizeRestaurants(RESTAURANTS, getActiveAddress(address))
  },

  async fetchRestaurantById(
    id: string,
    address?: Address
  ): Promise<{ restaurant: Restaurant | undefined; dishes: Dish[] }> {
    await delay(360)
    const localized = localizeRestaurants(RESTAURANTS, getActiveAddress(address))
    const restaurant = localized.find((r) => r.id === id)
    const dishes = DISHES.filter((d) => d.restaurantId === id)
    return { restaurant, dishes }
  },

  async fetchAllDishes(): Promise<Dish[]> {
    await delay(320)
    return DISHES
  },

  async fetchStudentMeals(address?: Address): Promise<{
    instantMeals: InstantMeal[]
    smartSaverCombos: SmartSaverCombo[]
    budgetKitchens: Restaurant[]
  }> {
    await delay(450)
    const localized = localizeRestaurants(RESTAURANTS, getActiveAddress(address))
    return {
      instantMeals: INSTANT_MEALS,
      smartSaverCombos: SMART_SAVER_COMBOS,
      budgetKitchens: localized.filter((r) => r.isBudgetKitchen),
    }
  },

  async fetchGroceries(): Promise<GroceryItem[]> {
    await delay(380)
    return GROCERY_ITEMS
  },

  async fetchDineoutRestaurants(address?: Address): Promise<DineoutRestaurant[]> {
    await delay(360)
    return localizeDineout(DINEOUT_RESTAURANTS, getActiveAddress(address))
  },

  async fetchCoupons(): Promise<Coupon[]> {
    await delay(300)
    return COUPONS
  },

  async placeOrder(): Promise<{ orderId: string; transactionId: string }> {
    await delay(650)
    const num = Math.floor(100000 + Math.random() * 899999)
    return {
      orderId: `SWG${num}`,
      transactionId: `TXN_SWG_${num}`,
    }
  },
}
