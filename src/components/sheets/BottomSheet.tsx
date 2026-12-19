import React from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { usePhonePortal } from '@/components/layout/PhoneFrame'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ open, onClose, title, children }) => {
  const portalRef = usePhonePortal()
  const target = portalRef?.current

  const content = (
    <AnimatePresence>
      {open && (
        <div className="pointer-events-auto absolute inset-0 z-50 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative bg-white rounded-t-3xl max-h-[84%] flex flex-col shadow-float overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-black/5 shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-8 h-1 rounded-full bg-black/15 absolute top-2 left-1/2 -translate-x-1/2" />
                {title && <h3 className="text-base font-bold text-[#1F1F1F] mt-1">{title}</h3>}
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#F6F6F8] flex items-center justify-center text-[#1F1F1F] hover:bg-black/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto phone-scroll p-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )

  return target ? createPortal(content, target) : content
}

interface PhoneDialogProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
}

export const PhoneDialog: React.FC<PhoneDialogProps> = ({ open, onClose, children }) => {
  const portalRef = usePhonePortal()
  const target = portalRef?.current

  const content = (
    <AnimatePresence>
      {open && (
        <div className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center p-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-[1px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            className="relative w-full bg-white rounded-2xl p-5 shadow-float"
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )

  return target ? createPortal(content, target) : content
}

