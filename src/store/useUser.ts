import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Address, UserProfile } from '@/types'
import { MealPeriod } from '@/lib/time'

interface UserState extends UserProfile {
  login: (phone: string, name?: string) => void
  completeOnboarding: () => void
  setName: (name: string) => void
  verifyStudent: (info: { email?: string; idUploaded?: boolean }) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  selectAddress: (id: string) => void
  deleteAddress: (id: string) => void
  toggleFavorite: (restaurantId: string) => void
  addRecentSearch: (query: string) => void
  clearRecentSearches: () => void
  recordRescueStats: (mealsRescued: number, moneySaved: number, period: MealPeriod) => void
  deductWallet: (amount: number) => void
  topUpWallet: (amount: number) => void
  logout: () => void
}

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-hostel',
    label: 'Hostel',
    line1: 'Block B, Room 308, Crescent Student Hostel',
    landmark: 'Opposite Tech Park Gate 2',
    area: 'Koramangala 4th Block',
    pincode: '560034',
  },
  {
    id: 'addr-home',
    label: 'Home',
    line1: 'Flat 402, Palm Grove Residency',
    landmark: 'Near 14th Main Park',
    area: 'HSR Layout Sector 2',
    pincode: '560102',
  },
]

const INITIAL_USER: UserProfile = {
  name: 'Aarav Sharma',
  phone: '',
  isLoggedIn: false,
  hasSeenOnboarding: false,
  isStudentVerified: false,
  studentEmail: undefined,
  studentIdUploaded: false,
  walletBalance: 850,
  addresses: DEFAULT_ADDRESSES,
  selectedAddressId: 'addr-hostel',
  favoriteRestaurantIds: ['r1', 'r2'],
  recentSearches: ['Dal Makhani Bowl', 'Masala Dosa', 'Protein Bowl', 'Rajma Chawal'],
  mealsRescued: 4,
  moneySaved: 340,
  missedMealsLog: {
    breakfast: 2,
    lunch: 5,
    dinner: 3,
  },
}

export const useUser = create<UserState>()(
  persist(
    (set) => ({
      ...INITIAL_USER,

      login: (phone, name) =>
        set((state) => ({
          phone,
          name: name?.trim() || state.name || 'Aarav Sharma',
          isLoggedIn: true,
          hasSeenOnboarding: true,
        })),

      completeOnboarding: () => set({ hasSeenOnboarding: true }),

      setName: (name) => set({ name }),

      verifyStudent: ({ email, idUploaded }) =>
        set({
          isStudentVerified: true,
          studentEmail: email || 'aarav.sharma@campus.edu.in',
          studentIdUploaded: Boolean(idUploaded),
        }),

      addAddress: (address) =>
        set((state) => {
          const id = `addr-${Date.now()}`
          return {
            addresses: [{ ...address, id }, ...state.addresses],
            selectedAddressId: id,
          }
        }),

      selectAddress: (id) => set({ selectedAddressId: id }),

      deleteAddress: (id) =>
        set((state) => {
          const remaining = state.addresses.filter((a) => a.id !== id)
          const nextSelected =
            state.selectedAddressId === id ? remaining[0]?.id ?? '' : state.selectedAddressId
          return { addresses: remaining, selectedAddressId: nextSelected }
        }),

      toggleFavorite: (restaurantId) =>
        set((state) => {
          const exists = state.favoriteRestaurantIds.includes(restaurantId)
          return {
            favoriteRestaurantIds: exists
              ? state.favoriteRestaurantIds.filter((id) => id !== restaurantId)
              : [...state.favoriteRestaurantIds, restaurantId],
          }
        }),

      addRecentSearch: (query) =>
        set((state) => {
          const trimmed = query.trim()
          if (!trimmed) return state
          const filtered = state.recentSearches.filter(
            (q) => q.toLowerCase() !== trimmed.toLowerCase()
          )
          return { recentSearches: [trimmed, ...filtered].slice(0, 6) }
        }),

      clearRecentSearches: () => set({ recentSearches: [] }),

      recordRescueStats: (mealsRescued, moneySaved, period) =>
        set((state) => ({
          mealsRescued: state.mealsRescued + mealsRescued,
          moneySaved: state.moneySaved + Math.round(moneySaved),
          missedMealsLog: {
            ...state.missedMealsLog,
            [period]: (state.missedMealsLog[period] || 0) + Math.max(1, mealsRescued),
          },
        })),

      deductWallet: (amount) =>
        set((state) => ({
          walletBalance: Math.max(0, state.walletBalance - amount),
        })),

      topUpWallet: (amount) =>
        set((state) => ({
          walletBalance: state.walletBalance + amount,
        })),

      logout: () =>
        set({
          ...INITIAL_USER,
          isLoggedIn: false,
          hasSeenOnboarding: false,
        }),
    }),
    {
      name: 'swiggy-user-storage',
    }
  )
)

