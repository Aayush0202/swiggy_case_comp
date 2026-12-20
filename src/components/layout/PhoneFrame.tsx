import React, { createContext, useContext, useRef } from 'react'
import { SwiggyLogo } from '@/components/ui/SwiggyLogo'

const PortalContainerContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null)

export function usePhonePortal() {
  return useContext(PortalContainerContext)
}

export const PhoneFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const portalRef = useRef<HTMLDivElement | null>(null)

  return (
    <PortalContainerContext.Provider value={portalRef}>
      <div className="min-h-screen w-full bg-gradient-to-br from-[#F3F4F6] via-[#ECECEF] to-[#FFE6D5]/40 flex flex-col items-center justify-center sm:py-5 sm:px-4">
        {/* Subtle desktop pitch chrome */}
        <div className="hidden sm:flex items-center justify-between w-[390px] mb-2.5 px-1">
          <SwiggyLogo size={26} showWordmark />
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white text-[#6B7280] shadow-sm border border-black/5">
            Pitch Prototype • 390px Mobile
          </span>
        </div>

        {/* Phone container */}
        <div className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[812px] sm:max-h-[calc(100vh-70px)] bg-white sm:rounded-[38px] sm:border-[8px] sm:border-[#1F1F1F] sm:shadow-[0_24px_60px_rgba(31,31,31,0.22)] overflow-hidden flex flex-col">
          {/* Notch pill on desktop */}
          <div className="hidden sm:flex justify-center pt-2 pb-1 bg-white shrink-0 z-30">
            <div className="w-24 h-4 bg-[#1F1F1F] rounded-full flex items-center justify-end pr-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3A3A3A]" />
            </div>
          </div>

          {/* Main scrollable screen area */}
          <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-white">
            {children}
          </div>

          {/* Portal target for sheets/dialogs constrained to phone width */}
          <div ref={portalRef} id="phone-portal-root" className="pointer-events-none absolute inset-0 z-50" />
        </div>
      </div>
    </PortalContainerContext.Provider>
  )
}

