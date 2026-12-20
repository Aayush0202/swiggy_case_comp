import React from 'react'
import { BottomNav } from './BottomNav'
import { FloatingCartBar } from './FloatingCartBar'
import { ToastContainer } from '@/components/ui/Toast'

interface AppShellProps {
  children: React.ReactNode
  hideBottomNav?: boolean
  hideFloatingCart?: boolean
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  hideBottomNav = false,
  hideFloatingCart = false,
}) => {
  return (
    <div className="relative flex-1 min-h-0 flex flex-col bg-[#F6F6F8]">
      <ToastContainer />
      <main className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-24">
        {children}
      </main>
      {!hideFloatingCart && <FloatingCartBar hasBottomNav={!hideBottomNav} />}
      {!hideBottomNav && <BottomNav />}
    </div>
  )
}

