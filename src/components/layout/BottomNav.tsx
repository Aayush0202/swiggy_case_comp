import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Home, GraduationCap, ShoppingBag, Search, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/student-meals', label: 'Student Meals', icon: GraduationCap, badge: 'HOT' },
  { to: '/instamart', label: 'Instamart', icon: ShoppingBag },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/profile', label: 'Profile', icon: User },
]

export const BottomNav: React.FC = () => {
  const location = useLocation()

  return (
    <nav
      aria-label="Primary navigation"
      className="shrink-0 bg-white border-t border-black/5 px-1 pt-1.5 pb-2.5 sm:pb-3 flex items-center justify-around z-30 shadow-[0_-4px_16px_rgba(31,31,31,0.04)]"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const isActive =
          location.pathname === item.to ||
          (item.to === '/home' && location.pathname.startsWith('/restaurant'))

        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={cn(
              'relative flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-xl min-w-[64px] transition-colors',
              isActive ? 'text-[#FF6A1A]' : 'text-[#6B7280] hover:text-[#1F1F1F]'
            )}
          >
            <div className="relative">
              <Icon className={cn('w-5 h-5', isActive ? 'stroke-[2.4]' : 'stroke-[1.9]')} />
              {item.badge && (
                <span className="absolute -top-1.5 -right-3.5 text-[8px] font-extrabold px-1 py-0.2 rounded-full bg-[#FF6A1A] text-white leading-tight">
                  {item.badge}
                </span>
              )}
            </div>
            <span
              className={cn(
                'text-[10px] tracking-tight text-center leading-tight',
                isActive ? 'font-bold text-[#FF6A1A]' : 'font-medium'
              )}
            >
              {item.label}
            </span>
            {isActive && (
              <span className="absolute -top-1.5 w-6 h-0.5 rounded-full bg-[#FF6A1A]" />
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}

