import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, ChevronRight } from 'lucide-react'
import { useCart } from '@/store/useCart'
import { formatINR } from '@/lib/utils'

interface FloatingCartBarProps {
  hasBottomNav?: boolean
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({ hasBottomNav = true }) => {
  const navigate = useNavigate()
  const items = useCart((s) => s.items)
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0)
  const itemTotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)

  return (
    <AnimatePresence>
      {totalCount > 0 && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={`absolute left-3 right-3 z-30 ${hasBottomNav ? 'bottom-[70px]' : 'bottom-4'}`}
        >
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="w-full rounded-2xl bg-[#1BA672] text-white px-4 py-3 shadow-float flex items-center justify-between active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-extrabold leading-tight">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} • {formatINR(itemTotal)}
                </p>
                <p className="text-[10px] text-white/85 font-medium">
                  Extra charges may apply at checkout
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-extrabold">
              <span>View Cart</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

