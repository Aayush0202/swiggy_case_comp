import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, Clock, Heart, Sparkles } from 'lucide-react'
import { Restaurant } from '@/types'
import { useUser } from '@/store/useUser'
import { cn, formatINR } from '@/lib/utils'

interface RestaurantCardProps {
  restaurant: Restaurant
  studentMode?: boolean
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, studentMode = false }) => {
  const navigate = useNavigate()
  const { favoriteRestaurantIds, toggleFavorite } = useUser()
  const isFav = favoriteRestaurantIds.includes(restaurant.id)

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}${studentMode ? '?tab=student' : ''}`)}
      className="group bg-white rounded-2xl p-2.5 shadow-card border border-black/[0.04] flex gap-3 cursor-pointer active:scale-[0.99] transition-transform"
    >
      <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#ECECEF]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

        <button
          type="button"
          aria-label="Toggle favorite"
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(restaurant.id)
          }}
          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
        >
          <Heart
            className={cn(
              'w-3.5 h-3.5 transition',
              isFav ? 'fill-[#FF6A1A] text-[#FF6A1A]' : 'text-white'
            )}
          />
        </button>

        {restaurant.offerTag && (
          <div className="absolute bottom-1.5 left-1.5 right-1.5">
            <span className="block text-[9px] font-extrabold text-white uppercase tracking-tight leading-tight line-clamp-1">
              {restaurant.offerTag}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
        <div>
          <div className="flex items-center justify-between gap-1.5">
            <h3 className="text-sm font-extrabold text-[#1F1F1F] truncate">{restaurant.name}</h3>
            {restaurant.isPureVeg && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#1BA672]/10 text-[#1BA672] shrink-0">
                PURE VEG
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1 text-xs font-bold text-[#1F1F1F]">
            <span className="inline-flex items-center gap-1">
              <span className="w-4 h-4 rounded-full bg-[#1BA672] text-white inline-flex items-center justify-center">
                <Star className="w-2.5 h-2.5 fill-white" />
              </span>
              {restaurant.rating.toFixed(1)}
              <span className="text-[11px] font-normal text-[#6B7280]">
                ({restaurant.ratingCount})
              </span>
            </span>
            <span className="text-[#9CA3AF]">•</span>
            <span className="inline-flex items-center gap-1 text-xs font-bold">
              <Clock className="w-3 h-3 text-[#FF6A1A]" />
              {restaurant.etaMins} mins
            </span>
          </div>

          <p className="text-[11px] text-[#6B7280] truncate mt-1">
            {restaurant.cuisines.join(', ')}
          </p>
        </div>

        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[11px] text-[#6B7280] font-medium">
            {restaurant.area} • {formatINR(restaurant.priceForTwo)} for two
          </span>
          {restaurant.isBudgetKitchen && restaurant.budgetMealStartingAt && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-[#FF6A1A] bg-[#FFF4ED] px-1.5 py-0.5 rounded-md shrink-0">
              <Sparkles className="w-2.5 h-2.5" /> ₹{restaurant.budgetMealStartingAt}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

