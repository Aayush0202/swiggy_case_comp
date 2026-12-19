import React from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PhoneFrame } from '@/components/layout/PhoneFrame'
import { ReplaceCartDialog } from '@/components/sheets/ReplaceCartDialog'
import { ToastContainer } from '@/components/ui/Toast'
import { OnboardingPage } from '@/pages/Onboarding/OnboardingPage'
import { HomePage } from '@/pages/Home/HomePage'
import { RestaurantPage } from '@/pages/Restaurant/RestaurantPage'
import { StudentMealsPage } from '@/pages/StudentMeals/StudentMealsPage'
import { InstamartPage } from '@/pages/Instamart/InstamartPage'
import { DineoutPage } from '@/pages/Dineout/DineoutPage'
import { SearchPage } from '@/pages/Search/SearchPage'
import { CartPage } from '@/pages/Cart/CartPage'
import { OrderTrackingPage } from '@/pages/Tracking/OrderTrackingPage'
import { ProfilePage } from '@/pages/Profile/ProfilePage'

const AnimatedRoutes: React.FC = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0.92 }}
        transition={{ duration: 0.14 }}
        className="flex-1 min-h-0 flex flex-col"
      >
        <Routes location={location}>
          <Route path="/" element={<OnboardingPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/restaurant/:id" element={<RestaurantPage />} />
          <Route path="/student-meals" element={<StudentMealsPage />} />
          <Route path="/instamart" element={<InstamartPage />} />
          <Route path="/dineout" element={<DineoutPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/tracking/:orderId" element={<OrderTrackingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <PhoneFrame>
        <ToastContainer />
        <AnimatedRoutes />
        <ReplaceCartDialog />
      </PhoneFrame>
    </BrowserRouter>
  )
}

export default App

