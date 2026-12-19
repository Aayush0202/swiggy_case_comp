import React from 'react'
import { VegType } from '@/types'
import { cn } from '@/lib/utils'

interface VegMarkerProps {
  type: VegType
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Veg: green square with green circle inside.
 * Non-veg: red-bordered square with red triangle inside.
 */
export const VegMarker: React.FC<VegMarkerProps> = ({ type, size = 'sm', className }) => {
  const boxSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'

  if (type === 'veg') {
    return (
      <span
        title="Vegetarian"
        className={cn(
          'inline-flex items-center justify-center rounded-[3px] border-[1.5px] border-[#1BA672] bg-white shrink-0',
          boxSize,
          className
        )}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#1BA672]" />
      </span>
    )
  }

  return (
    <span
      title="Non-Vegetarian"
      className={cn(
        'inline-flex items-center justify-center rounded-[3px] border-[1.5px] border-[#E23744] bg-white shrink-0',
        boxSize,
        className
      )}
    >
      <svg viewBox="0 0 10 10" className="w-2 h-2 fill-[#E23744]" aria-hidden="true">
        <polygon points="5,1.5 9,8.5 1,8.5" />
      </svg>
    </span>
  )
}

