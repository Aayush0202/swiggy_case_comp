export type VegType = 'veg' | 'non-veg'

export interface Address {
  id: string
  label: 'Home' | 'Hostel' | 'Work' | string
  line1: string
  landmark: string
  area: string
  pincode: string
}

export interface Restaurant {
  id: string
  name: string
  image: string
  rating: number
  ratingCount: string
  etaMins: number
  distanceKm: number
  cuisines: string[]
  priceForTwo: number
  offerTag?: string
  isPureVeg: boolean
  isTopChain?: boolean
  isBudgetKitchen?: boolean
  budgetMealStartingAt?: number
  area: string
  badge?: string
}

export interface DishOption {
  id: string
  label: string
  priceDelta: number
}

export interface Dish {
  id: string
  restaurantId: string
  name: string
  description: string
  category: string
  image: string
  price: number
  studentPrice?: number
  vegType: VegType
  rating?: number
  isBestseller?: boolean
  isSpicy?: boolean
  calories?: number
  proteinGrams?: number
  sizes?: DishOption[]
  addons?: DishOption[]
  spiceLevels?: string[]
}

export interface InstantMeal {
  id: string
  brand: string
  name: string
  description: string
  image: string
  vegType: VegType
  readyTimeMins: number
  deliveryEtaMins: number
  weightGrams: number
  calories: number
  proteinGrams: number
  price: number
  mrp: number
  mealTags: ('breakfast' | 'lunch' | 'dinner' | 'snack')[]
  hotWaterAddonPrice: number
  isHighProtein: boolean
}

export interface SmartSaverCombo {
  id: string
  title: string
  brand: string
  description: string
  image: string
  vegType: VegType
  itemsIncluded: string[]
  monthsToBestBefore: number
  mrp: number
  price: number
  discountPercent: number
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'
  deliveryEtaMins: number
  proteinGrams: number
  calories: number
}

export interface GroceryItem {
  id: string
  name: string
  category: string
  brand: string
  unit: string
  image: string
  price: number
  mrp: number
  vegType?: VegType
  badge?: string
}

export interface Coupon {
  code: string
  title: string
  description: string
  minOrder: number
  discountType: 'flat' | 'percent'
  discountValue: number
  maxDiscount?: number
  studentOnly?: boolean
  firstOrderOnly?: boolean
}

export type CartItemSource = 'restaurant' | 'instant-meal' | 'smart-saver' | 'instamart'

export interface CartItem {
  cartKey: string
  itemId: string
  source: CartItemSource
  restaurantId?: string
  restaurantName?: string
  name: string
  image: string
  vegType: VegType
  unitPrice: number
  originalPrice?: number
  quantity: number
  customizationSummary?: string
  isRescuedMeal?: boolean
}

export type OrderStatus = 'Placed' | 'Preparing' | 'Out for delivery' | 'Delivered'

export type PaymentMethod = 'UPI' | 'Card' | 'Wallet' | 'COD'

export interface OrderBill {
  itemTotal: number
  deliveryFee: number
  platformFee: number
  gst: number
  studentDiscount: number
  couponDiscount: number
  tip: number
  grandTotal: number
  totalSaved: number
}

export interface Order {
  id: string
  createdAt: string
  items: CartItem[]
  restaurantName: string
  address: Address
  paymentMethod: PaymentMethod
  paymentDetail?: string
  transactionId?: string
  couponCode?: string
  instructions?: string
  bill: OrderBill
  status: OrderStatus
  etaMins: number
  riderName: string
  riderPhone: string
  riderRating: number
  ratingGiven?: number
  ratingComment?: string
  mealsRescuedCount: number
  mealPeriodAtOrder: 'breakfast' | 'lunch' | 'dinner'
}

export interface DineoutRestaurant {
  id: string
  name: string
  area: string
  image: string
  rating: number
  cuisines: string[]
  costForTwo: number
  discountOffer: string
  slots: string[]
}

export interface DineoutBooking {
  id: string
  restaurantId: string
  restaurantName: string
  area: string
  date: string
  timeSlot: string
  guests: number
  discountOffer: string
  createdAt: string
}

export interface UserProfile {
  name: string
  phone: string
  isLoggedIn: boolean
  hasSeenOnboarding: boolean
  isStudentVerified: boolean
  studentEmail?: string
  studentIdUploaded?: boolean
  walletBalance: number
  addresses: Address[]
  selectedAddressId: string
  favoriteRestaurantIds: string[]
  recentSearches: string[]
  mealsRescued: number
  moneySaved: number
  missedMealsLog: Record<'breakfast' | 'lunch' | 'dinner', number>
}

