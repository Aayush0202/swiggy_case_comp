import { Coupon } from '@/types'

export const COUPONS: Coupon[] = [
  {
    code: 'STUDENT50',
    title: '50% OFF for Verified Students',
    description: 'Get 50% off up to ₹75 on orders above ₹99. Verified student perk.',
    minOrder: 99,
    discountType: 'percent',
    discountValue: 50,
    maxDiscount: 75,
    studentOnly: true,
  },
  {
    code: 'FIRSTBITE',
    title: 'Flat ₹60 OFF on First Order',
    description: 'Welcome treat! Save ₹60 on any Swiggy order of ₹149 or more.',
    minOrder: 149,
    discountType: 'flat',
    discountValue: 60,
    firstOrderOnly: true,
  },
  {
    code: 'SAVE20',
    title: '20% OFF on Everyday Meals',
    description: 'Save 20% up to ₹80 on orders above ₹179 across all restaurants.',
    minOrder: 179,
    discountType: 'percent',
    discountValue: 20,
    maxDiscount: 80,
  },
  {
    code: 'HOSTEL99',
    title: 'Flat ₹30 OFF on Budget Combos',
    description: 'Instant ₹30 off when your cart hits ₹129 — built for hostel nights.',
    minOrder: 129,
    discountType: 'flat',
    discountValue: 30,
  },
  {
    code: 'SWIGGY100',
    title: 'Flat ₹100 OFF Big Orders',
    description: 'Group study or squad dinner? Save ₹100 on orders above ₹449.',
    minOrder: 449,
    discountType: 'flat',
    discountValue: 100,
  },
]

