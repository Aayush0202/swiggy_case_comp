import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  Phone,
  Upload,
  BadgeCheck,
  Sparkles,
  Clock,
  ShieldCheck,
  LocateFixed,
  Loader2,
} from 'lucide-react'
import { SwiggyLogo } from '@/components/ui/SwiggyLogo'
import { useUser } from '@/store/useUser'
import { api } from '@/lib/api'
import { fetchCurrentLocation } from '@/lib/location'
import { toast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'

type Step = 'splash' | 'carousel' | 'phone' | 'otp' | 'address' | 'student'

const SLIDES = [
  {
    title: 'Cravings delivered in a flash',
    subtitle:
      'From campus biryani spots to 10-minute Instamart snacks — piping hot food at your hostel gate.',
    badge: 'Lightning Fast',
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=700&q=80',
    icon: Clock,
  },
  {
    title: 'Missed a meal? Sorted in 3 mins',
    subtitle:
      'Skipped breakfast or stuck in lab? Grab Instant Hot Bowls or Smart Saver Combos up to 60% off.',
    badge: 'Student Hero Feature',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    icon: Sparkles,
  },
  {
    title: 'Zero food waste. Max pocket savings.',
    subtitle:
      'Quality-checked Smart Saver boxes & verified student perks like free delivery above ₹99.',
    badge: 'Student Perks',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80',
    icon: ShieldCheck,
  },
]

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate()
  const { isLoggedIn, login, addAddress, verifyStudent } = useUser()

  const [step, setStep] = useState<Step>('splash')
  const [slideIdx, setSlideIdx] = useState(0)
  const [phone, setPhone] = useState('9876543210')
  const [name, setName] = useState('Aarav Sharma')
  const [otp, setOtp] = useState('1234')
  const [loading, setLoading] = useState(false)

  // Address state (blank by default so user can fetch GPS or enter manually)
  const [addrLabel, setAddrLabel] = useState<'Hostel' | 'Home' | 'Work'>('Home')
  const [addrLine, setAddrLine] = useState('')
  const [addrArea, setAddrArea] = useState('')
  const [addrLandmark, setAddrLandmark] = useState('')
  const [addrPincode, setAddrPincode] = useState('')
  const [locating, setLocating] = useState(false)

  // Student verification state
  const [studentEmail, setStudentEmail] = useState('aarav@campus.edu.in')
  const [idUploaded, setIdUploaded] = useState(false)

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/home', { replace: true })
      return
    }
    const t = setTimeout(() => {
      setStep((s) => (s === 'splash' ? 'carousel' : s))
    }, 1400)
    return () => clearTimeout(t)
  }, [isLoggedIn, navigate])

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.replace(/\D/g, '').length < 10) {
      toast.error('Enter a valid 10-digit mobile number')
      return
    }
    setLoading(true)
    await api.sendOtp(phone)
    setLoading(false)
    toast.info('Mock OTP sent! Enter any 4 digits (e.g. 1234)')
    setStep('otp')
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.trim().length !== 4) {
      toast.error('Enter any 4-digit OTP')
      return
    }
    setLoading(true)
    const res = await api.verifyOtp(phone, otp)
    setLoading(false)
    if (res.success) {
      toast.success('Phone verified!')
      setStep('address')
    }
  }

  const handleDetectLocation = async () => {
    setLocating(true)
    try {
      const detected = await fetchCurrentLocation()
      if (detected.line1) setAddrLine(detected.line1)
      if (detected.area) setAddrArea(detected.area)
      if (detected.landmark) setAddrLandmark(detected.landmark)
      if (detected.pincode) setAddrPincode(detected.pincode)
      toast.success('Current location fetched! Review or edit details below.')
    } catch {
      toast.error('Could not fetch GPS location. Please enter your address manually.')
    } finally {
      setLocating(false)
    }
  }

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault()
    if (!addrLine.trim() || !addrArea.trim()) {
      toast.error('Please enter your house/room details and area/city')
      return
    }
    addAddress({
      label: addrLabel,
      line1: addrLine.trim(),
      landmark: addrLandmark.trim() || 'Main Road',
      area: addrArea.trim(),
      pincode: addrPincode.trim() || '000000',
    })
    setStep('student')
  }

  const handleVerifyStudent = async () => {
    if (!studentEmail.includes('@') && !idUploaded) {
      toast.error('Enter your college email or upload a student ID')
      return
    }
    setLoading(true)
    await api.verifyStudentStatus({ email: studentEmail, idUploaded })
    setLoading(false)
    verifyStudent({ email: studentEmail, idUploaded })
    login(phone, name)
    toast.success('Student Verified badge unlocked!')
    navigate('/home', { replace: true })
  }

  const handleSkipStudent = () => {
    login(phone, name)
    navigate('/home', { replace: true })
  }

  return (
    <div className="relative flex-1 min-h-0 flex flex-col bg-white overflow-y-auto phone-scroll">
      <AnimatePresence mode="wait">
        {step === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStep('carousel')}
            className="flex-1 flex flex-col items-center justify-center bg-[#FF6A1A] text-white px-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="flex flex-col items-center"
            >
              <SwiggyLogo size={76} inverted />
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Swiggy</h1>
              <p className="mt-1.5 text-sm font-semibold text-white/90 tracking-wide">
                Food, Instamart &amp; Student Meals
              </p>
            </motion.div>
            <span className="mt-12 text-[11px] font-medium text-white/75 animate-pulse">
              Tap anywhere to continue
            </span>
          </motion.div>
        )}

        {step === 'carousel' && (
          <motion.div
            key="carousel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between p-5"
          >
            <div className="flex items-center justify-between">
              <SwiggyLogo size={32} showWordmark />
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="text-xs font-bold text-[#6B7280] hover:text-[#1F1F1F]"
              >
                Skip
              </button>
            </div>

            <div className="my-auto py-4">
              <div className="relative h-64 rounded-3xl overflow-hidden shadow-card bg-[#F6F6F8]">
                <img
                  src={SLIDES[slideIdx].image}
                  alt={SLIDES[slideIdx].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FF6A1A] text-white text-[11px] font-bold">
                    {React.createElement(SLIDES[slideIdx].icon, { className: 'w-3 h-3' })}
                    {SLIDES[slideIdx].badge}
                  </span>
                </div>
              </div>

              <div className="mt-6 text-center px-2">
                <h2 className="text-xl font-extrabold text-[#1F1F1F] leading-snug">
                  {SLIDES[slideIdx].title}
                </h2>
                <p className="mt-2 text-xs text-[#6B7280] leading-relaxed">
                  {SLIDES[slideIdx].subtitle}
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 mt-5">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={cn(
                      'h-1.5 rounded-full transition-all',
                      slideIdx === idx ? 'w-6 bg-[#FF6A1A]' : 'w-1.5 bg-black/15'
                    )}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (slideIdx < SLIDES.length - 1) setSlideIdx(slideIdx + 1)
                else setStep('phone')
              }}
              className="w-full py-3.5 rounded-2xl bg-[#FF6A1A] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-card active:scale-[0.99] transition"
            >
              <span>{slideIdx < SLIDES.length - 1 ? 'Next' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 'phone' && (
          <motion.div
            key="phone"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between p-5"
          >
            <div>
              <SwiggyLogo size={34} showWordmark />
              <h2 className="mt-7 text-2xl font-extrabold text-[#1F1F1F]">
                Hungry? Let&apos;s get you sorted.
              </h2>
              <p className="mt-1.5 text-xs text-[#6B7280]">
                Sign in with your mobile number (mock auth — no real SMS sent).
              </p>

              <form id="phone-form" onSubmit={handleSendOtp} className="mt-6 space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#1F1F1F] block mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F6F6F8] border border-black/10 text-sm font-medium focus:outline-none focus:border-[#FF6A1A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#1F1F1F] block mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex items-center gap-2 px-3.5 py-3 rounded-2xl bg-[#F6F6F8] border border-black/10 focus-within:border-[#FF6A1A]">
                    <Phone className="w-4 h-4 text-[#FF6A1A]" />
                    <span className="text-sm font-bold text-[#1F1F1F]">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="9876543210"
                      className="flex-1 bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  </div>
                </div>
              </form>
            </div>

            <button
              type="submit"
              form="phone-form"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-[#FF6A1A] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-card disabled:opacity-60"
            >
              {loading ? 'Sending OTP...' : 'Continue with OTP'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 'otp' && (
          <motion.div
            key="otp"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between p-5"
          >
            <div>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="text-xs font-bold text-[#FF6A1A]"
              >
                ← Change number
              </button>
              <h2 className="mt-5 text-2xl font-extrabold text-[#1F1F1F]">Verify OTP</h2>
              <p className="mt-1.5 text-xs text-[#6B7280]">
                Enter any 4 digits sent to <span className="font-bold text-[#1F1F1F]">+91 {phone}</span>
              </p>

              <form id="otp-form" onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="• • • •"
                  className="w-full text-center tracking-[0.8em] text-2xl font-extrabold py-4 rounded-2xl bg-[#F6F6F8] border border-black/10 focus:outline-none focus:border-[#FF6A1A]"
                />
                <p className="text-[11px] text-[#1BA672] font-semibold text-center">
                  Demo tip: Any 4-digit code works (default prefilled: 1234)
                </p>
              </form>
            </div>

            <button
              type="submit"
              form="otp-form"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-[#FF6A1A] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-card disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 'address' && (
          <motion.div
            key="address"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between p-5"
          >
            <div>
              <h2 className="text-xl font-extrabold text-[#1F1F1F]">Set delivery location</h2>
              <p className="text-xs text-[#6B7280] mt-1">
                So riders can find your hostel gate or apartment fast.
              </p>

              {/* Static map preview */}
              <div className="relative h-28 mt-3.5 rounded-2xl overflow-hidden border border-black/10">
                <svg viewBox="0 0 360 120" className="w-full h-full" aria-hidden="true">
                  <rect width="360" height="120" fill="#EAEFF2" />
                  <path d="M0 36 H360 M0 82 H360 M75 0 V120 M190 0 V120 M285 0 V120" stroke="#FFF" strokeWidth="8" />
                  <rect x="90" y="46" width="85" height="28" rx="4" fill="#D5E8D4" />
                  <rect x="205" y="12" width="65" height="20" rx="4" fill="#DCE4EA" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
                  <div className="w-8 h-8 rounded-full bg-[#FF6A1A] text-white flex items-center justify-center shadow">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#1F1F1F] text-white text-[10px] font-bold max-w-[90%] truncate">
                    {addrArea.trim() || 'Enter or detect your location'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={locating}
                onClick={handleDetectLocation}
                className="mt-3 w-full py-2.5 px-3.5 rounded-xl bg-[#FFF4ED] border border-[#FF6A1A]/30 text-[#FF6A1A] text-xs font-extrabold flex items-center justify-center gap-2 active:scale-[0.99] transition disabled:opacity-60"
              >
                {locating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Fetching current location...</span>
                  </>
                ) : (
                  <>
                    <LocateFixed className="w-4 h-4" />
                    <span>Use Current Location (GPS)</span>
                  </>
                )}
              </button>

              <form id="addr-form" onSubmit={handleSaveAddress} className="mt-3 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {(['Home', 'Hostel', 'Work'] as const).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setAddrLabel(tag)}
                      className={cn(
                        'py-2 rounded-xl text-xs font-bold border transition',
                        addrLabel === tag
                          ? 'bg-[#FF6A1A] text-white border-[#FF6A1A]'
                          : 'bg-[#F6F6F8] text-[#1F1F1F] border-transparent'
                      )}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={addrLine}
                  onChange={(e) => setAddrLine(e.target.value)}
                  placeholder="House / Flat / Hostel Room & Street"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs font-medium focus:outline-none focus:border-[#FF6A1A]"
                />
                <input
                  type="text"
                  value={addrArea}
                  onChange={(e) => setAddrArea(e.target.value)}
                  placeholder="Area / Locality / City"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs font-medium focus:outline-none focus:border-[#FF6A1A]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={addrPincode}
                    onChange={(e) => setAddrPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Pincode (optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs font-medium focus:outline-none focus:border-[#FF6A1A]"
                  />
                  <input
                    type="text"
                    value={addrLandmark}
                    onChange={(e) => setAddrLandmark(e.target.value)}
                    placeholder="Landmark (optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs font-medium focus:outline-none focus:border-[#FF6A1A]"
                  />
                </div>
              </form>
            </div>

            <button
              type="submit"
              form="addr-form"
              className="w-full py-3.5 rounded-2xl bg-[#FF6A1A] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-card mt-4"
            >
              Confirm Location <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 'student' && (
          <motion.div
            key="student"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF4ED] text-[#FF6A1A] text-[11px] font-extrabold">
                  <GraduationCap className="w-3.5 h-3.5" /> Student Perks
                </span>
                <button
                  type="button"
                  onClick={handleSkipStudent}
                  className="text-xs font-bold text-[#6B7280] hover:text-[#1F1F1F]"
                >
                  Skip for now
                </button>
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-[#1F1F1F]">
                Verify as a Student
              </h2>
              <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                Unlock <span className="font-bold text-[#1BA672]">free delivery above ₹99</span>,
                5% extra student discount, and <span className="font-bold text-[#1F1F1F]">STUDENT50</span> coupon!
              </p>

              <div className="mt-5 space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-[#1F1F1F] block mb-1.5">
                    College Email (.edu / .ac.in)
                  </label>
                  <input
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="you@college.edu.in"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs font-medium focus:outline-none focus:border-[#FF6A1A]"
                  />
                </div>

                <div className="relative flex items-center justify-center py-1">
                  <div className="border-t border-black/10 w-full" />
                  <span className="px-2 bg-white text-[10px] font-bold text-[#6B7280]">OR</span>
                  <div className="border-t border-black/10 w-full" />
                </div>

                <label className="block cursor-pointer">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        setIdUploaded(true)
                        toast.success('Student ID attached!')
                      }
                    }}
                  />
                  <div
                    className={cn(
                      'p-4 rounded-2xl border-2 border-dashed flex items-center gap-3 transition',
                      idUploaded
                        ? 'border-[#1BA672] bg-[#1BA672]/5'
                        : 'border-black/15 bg-[#F6F6F8] hover:border-[#FF6A1A]'
                    )}
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                        idUploaded ? 'bg-[#1BA672] text-white' : 'bg-white text-[#FF6A1A]'
                      )}
                    >
                      {idUploaded ? <BadgeCheck className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1F1F1F]">
                        {idUploaded ? 'College ID Uploaded' : 'Upload Student ID Card'}
                      </p>
                      <p className="text-[11px] text-[#6B7280]">
                        {idUploaded ? 'Ready for instant verification' : 'PNG, JPG or PDF (mock check)'}
                      </p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="space-y-2 mt-5">
              <button
                type="button"
                disabled={loading}
                onClick={handleVerifyStudent}
                className="w-full py-3.5 rounded-2xl bg-[#1BA672] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-card disabled:opacity-60"
              >
                <BadgeCheck className="w-4 h-4" />
                {loading ? 'Verifying Student ID...' : 'Verify & Unlock Student Badge'}
              </button>
              <button
                type="button"
                onClick={handleSkipStudent}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-[#6B7280] hover:text-[#1F1F1F]"
              >
                Continue without verifying
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

