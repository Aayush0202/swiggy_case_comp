import React from 'react'
import { cn } from '@/lib/utils'

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-gradient-to-r from-[#ECECEF] via-[#F6F6F8] to-[#ECECEF]',
        className
      )}
    />
  )
}

export const RestaurantCardSkeleton: React.FC = () => (
  <div className="flex gap-3 p-3 bg-white rounded-2xl shadow-card">
    <Skeleton className="w-24 h-24 rounded-xl shrink-0" />
    <div className="flex-1 space-y-2 py-1">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-3 w-2/3" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  </div>
)

export const StudentMealCardSkeleton: React.FC = () => (
  <div className="p-3 bg-white rounded-2xl shadow-card space-y-3">
    <div className="flex gap-3">
      <Skeleton className="w-24 h-24 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-5 w-24" />
      </div>
    </div>
  </div>
)

