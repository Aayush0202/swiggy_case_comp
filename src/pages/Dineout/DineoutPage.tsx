import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Star, Users, CheckCircle2, Sparkles } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { BottomSheet } from '@/components/sheets/BottomSheet'
import { RestaurantCardSkeleton } from '@/components/ui/Skeleton'
import { api } from '@/lib/api'
import { useOrders } from '@/store/useOrders'
import { useUser } from '@/store/useUser'
import { resolveCityProfile } from '@/lib/cityLocalizer'
import { DineoutBooking, DineoutRestaurant } from '@/types'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

const DATES = ['Today', 'Tomorrow', 'This Weekend']

export const DineoutPage: React.FC = () => {
  const navigate = useNavigate()
  const { dineoutBookings, addDineoutBooking } = useOrders()
  const { addresses, selectedAddressId } = useUser()
  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0]
  const cityProfile = resolveCityProfile(currentAddress)

  const [places, setPlaces] = useState<DineoutRestaurant[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPlace, setSelectedPlace] = useState<DineoutRestaurant | null>(null)
  const [date, setDate] = useState(DATES[0])
  const [timeSlot, setTimeSlot] = useState('')
  const [guests, setGuests] = useState(2)
  const [confirmed, setConfirmed] = useState<DineoutBooking | null>(null)

  useEffect(() => {
    setLoading(true)
    api.fetchDineoutRestaurants(currentAddress).then((data) => {
      setPlaces(data)
      setLoading(false)
    })
  }, [currentAddress])

  const openBooking = (place: DineoutRestaurant) => {
    setSelectedPlace(place)
    setDate(DATES[0])
    setTimeSlot(place.slots[0])
    setGuests(2)
    setConfirmed(null)
  }

  const handleConfirmBooking = () => {
    if (!selectedPlace) return
    const booking: DineoutBooking = {
      id: `DO${Math.floor(1000 + Math.random() * 9000)}`,
      restaurantId: selectedPlace.id,
      restaurantName: selectedPlace.name,
      area: selectedPlace.area,
      date,
      timeSlot,
      guests,
      discountOffer: selectedPlace.discountOffer,
      createdAt: new Date().toISOString(),
    }
    addDineoutBooking(booking)
    setConfirmed(booking)
    toast.success(`Table reserved at ${selectedPlace.name}!`)
  }

  return (
    <AppShell>
      {/* Header */}
      <div className="bg-[#1F1F1F] text-white px-4 pt-4 pb-5 rounded-b-3xl shadow-card">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-lg font-extrabold">Swiggy Dineout • {cityProfile.cityName}</h1>
            <p className="text-[11px] text-white/75">
              Book hangout spots in {cityProfile.cityName} &amp; save up to 30% on total bill
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 space-y-4 pb-4">
        {/* Existing Reservations */}
        {dineoutBookings.length > 0 && (
          <div className="bg-[#1BA672]/10 border border-[#1BA672]/30 rounded-2xl p-3.5 space-y-2">
            <p className="text-xs font-extrabold text-[#1BA672] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Upcoming Table Reservations ({dineoutBookings.length})
            </p>
            {dineoutBookings.slice(0, 2).map((b) => (
              <div key={b.id} className="bg-white rounded-xl p-2.5 text-xs flex justify-between items-center">
                <div>
                  <p className="font-extrabold text-[#1F1F1F]">{b.restaurantName}</p>
                  <p className="text-[11px] text-[#6B7280]">
                    {b.date} • {b.timeSlot} • {b.guests} guests
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-lg bg-[#FFF4ED] text-[#FF6A1A] text-[10px] font-extrabold">
                  #{b.id}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Restaurant List */}
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <RestaurantCardSkeleton key={i} />)
        ) : (
          places.map((place) => (
            <div
              key={place.id}
              className="bg-white rounded-2xl overflow-hidden shadow-card border border-black/[0.04]"
            >
              <div className="relative h-36 bg-[#ECECEF]">
                <img
                  src={place.image}
                  alt={place.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#FF6A1A] text-white text-[10px] font-extrabold inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> {place.discountOffer}
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 text-white flex items-end justify-between">
                  <div>
                    <h3 className="text-base font-extrabold leading-tight">{place.name}</h3>
                    <p className="text-[11px] text-white/80">{place.area}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg bg-[#1BA672] text-white text-xs font-extrabold inline-flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" /> {place.rating}
                  </span>
                </div>
              </div>

              <div className="p-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#4B5563]">
                    {place.cuisines.join(', ')}
                  </p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5">
                    {formatINR(place.costForTwo)} for two
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking(place)}
                  className="px-4 py-2 rounded-xl bg-[#1F1F1F] text-white text-xs font-extrabold hover:bg-[#FF6A1A] transition shrink-0"
                >
                  Book Table
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Booking Bottom Sheet */}
      <BottomSheet
        open={Boolean(selectedPlace)}
        onClose={() => setSelectedPlace(null)}
        title={confirmed ? 'Booking Confirmed!' : `Book at ${selectedPlace?.name ?? ''}`}
      >
        {selectedPlace && !confirmed && (
          <div className="space-y-4">
            <div className="p-3 rounded-2xl bg-[#FFF4ED] text-xs font-bold text-[#FF6A1A]">
              Offer included: {selectedPlace.discountOffer}
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#1F1F1F] flex items-center gap-1.5 mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#FF6A1A]" /> Select Day
              </label>
              <div className="grid grid-cols-3 gap-2">
                {DATES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDate(d)}
                    className={cn(
                      'py-2 rounded-xl text-xs font-bold border transition',
                      date === d
                        ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                        : 'bg-[#F6F6F8] text-[#1F1F1F] border-transparent'
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#1F1F1F] flex items-center gap-1.5 mb-2">
                <Clock className="w-3.5 h-3.5 text-[#FF6A1A]" /> Time Slot
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedPlace.slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={cn(
                      'px-3 py-2 rounded-xl text-xs font-bold border transition',
                      timeSlot === slot
                        ? 'bg-[#FF6A1A] text-white border-[#FF6A1A]'
                        : 'bg-[#F6F6F8] text-[#1F1F1F] border-transparent'
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#1F1F1F] flex items-center gap-1.5 mb-2">
                <Users className="w-3.5 h-3.5 text-[#FF6A1A]" /> Number of Guests
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setGuests(n)}
                    className={cn(
                      'py-2 rounded-xl text-xs font-bold border transition',
                      guests === n
                        ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                        : 'bg-[#F6F6F8] text-[#1F1F1F] border-transparent'
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmBooking}
              className="w-full py-3.5 rounded-2xl bg-[#1BA672] text-white font-extrabold text-sm shadow-card"
            >
              Confirm Table Reservation
            </button>
          </div>
        )}

        {confirmed && (
          <div className="text-center space-y-3 py-2">
            <div className="w-14 h-14 rounded-full bg-[#1BA672]/15 text-[#1BA672] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-base font-extrabold text-[#1F1F1F]">{confirmed.restaurantName}</h3>
            <p className="text-xs text-[#6B7280]">
              {confirmed.date} at <span className="font-bold text-[#1F1F1F]">{confirmed.timeSlot}</span>{' '}
              • {confirmed.guests} guests
            </p>
            <div className="p-3 rounded-xl bg-[#FFF4ED] text-xs font-bold text-[#FF6A1A]">
              Booking ID: {confirmed.id} • {confirmed.discountOffer}
            </div>
            <button
              type="button"
              onClick={() => setSelectedPlace(null)}
              className="w-full py-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-extrabold"
            >
              Done
            </button>
          </div>
        )}
      </BottomSheet>
    </AppShell>
  )
}

