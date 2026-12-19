import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AddStepperProps {
  quantity: number
  onAdd: () => void
  onIncrement: () => void
  onDecrement: () => void
  size?: 'sm' | 'md'
  customizable?: boolean
}

export const AddStepper: React.FC<AddStepperProps> = ({
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
  size = 'md',
  customizable = false,
}) => {
  const height = size === 'sm' ? 'h-8 min-w-[76px]' : 'h-9 min-w-[88px]'

  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait" initial={false}>
        {quantity <= 0 ? (
          <motion.button
            key="add"
            type="button"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.14 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              onAdd()
            }}
            className={cn(
              height,
              'px-4 rounded-xl bg-white border border-[#1BA672]/35 text-[#1BA672] font-bold text-xs tracking-wide shadow-sm hover:bg-[#1BA672]/5 active:scale-95 transition-colors'
            )}
          >
            ADD
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              height,
              'px-1.5 rounded-xl bg-[#1BA672] text-white font-bold text-xs flex items-center justify-between gap-1.5 shadow-sm'
            )}
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={onDecrement}
              className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white/15 active:scale-90 transition"
            >
              <Minus className="w-3.5 h-3.5 stroke-[2.75]" />
            </button>
            <motion.span
              key={quantity}
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.14 }}
              className="min-w-[14px] text-center tabular-nums"
            >
              {quantity}
            </motion.span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={onIncrement}
              className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white/15 active:scale-90 transition"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.75]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {customizable && quantity === 0 && (
        <span className="text-[10px] text-[#6B7280] mt-0.5 font-medium">Customisable</span>
      )}
    </div>
  )
}

