import React from 'react'
import { create } from 'zustand'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'

type ToastKind = 'success' | 'error' | 'info'

interface ToastMessage {
  id: string
  message: string
  kind: ToastKind
}

interface ToastState {
  toasts: ToastMessage[]
  show: (message: string, kind?: ToastKind) => void
  dismiss: (id: string) => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  show: (message, kind = 'success') => {
    const id = Math.random().toString(36).slice(2, 9)
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, message, kind }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 2600)
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

export const toast = {
  success: (msg: string) => useToastStore.getState().show(msg, 'success'),
  error: (msg: string) => useToastStore.getState().show(msg, 'error'),
  info: (msg: string) => useToastStore.getState().show(msg, 'info'),
}

export const ToastContainer: React.FC = () => {
  const { toasts, dismiss } = useToastStore()

  return (
    <div className="pointer-events-none fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[350px] max-w-[92vw] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={() => dismiss(t.id)}
            className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#1F1F1F] text-white text-xs font-medium shadow-float cursor-pointer"
          >
            {t.kind === 'success' && <CheckCircle2 className="w-4 h-4 text-[#1BA672] shrink-0" />}
            {t.kind === 'error' && <AlertCircle className="w-4 h-4 text-[#FF6A1A] shrink-0" />}
            {t.kind === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0" />}
            <span className="leading-snug">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

