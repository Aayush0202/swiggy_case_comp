import React from 'react'
import { cn } from '@/lib/utils'

interface SwiggyLogoProps {
  size?: number
  className?: string
  showWordmark?: boolean
  inverted?: boolean
}

/**
 * Geometric Swiggy-style pin + S emblem built as inline SVG.
 */
export const SwiggyLogo: React.FC<SwiggyLogoProps> = ({
  size = 36,
  className,
  showWordmark = false,
  inverted = false,
}) => {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        style={{ width: size, height: size }}
        className={cn(
          'rounded-2xl flex items-center justify-center shadow-sm shrink-0',
          inverted ? 'bg-white' : 'bg-[#FC8019]'
        )}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[72%] h-[72%]"
          aria-label="Swiggy logo"
        >
          {/* Pin silhouette */}
          <path
            d="M20 4C12.82 4 7 9.65 7 16.62C7 25.05 17.5 34.4 19.35 35.95C19.73 36.27 20.27 36.27 20.65 35.95C22.5 34.4 33 25.05 33 16.62C33 9.65 27.18 4 20 4Z"
            fill={inverted ? '#FC8019' : '#FFFFFF'}
          />
          {/* Bold S-curve cut */}
          <path
            d="M23.5 12.8C23.5 11.4 22 10.4 19.8 10.4C17.4 10.4 15.8 11.7 15.8 13.4C15.8 15.2 17.4 16 20 16.6C22.6 17.2 24.4 18.1 24.4 20.3C24.4 22.3 22.5 23.7 19.9 23.7C17.3 23.7 15.5 22.4 15.4 20.6"
            stroke={inverted ? '#FFFFFF' : '#FC8019'}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {showWordmark && (
        <span
          className={cn(
            'font-extrabold tracking-tight text-xl leading-none',
            inverted ? 'text-white' : 'text-[#1F1F1F]'
          )}
        >
          Swiggy
        </span>
      )}
    </div>
  )
}

