import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}

export function getBestBeforeDate(monthsAhead: number): string {
  const now = new Date()
  const target = new Date(now.getFullYear(), now.getMonth() + monthsAhead, 1)
  return target.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

