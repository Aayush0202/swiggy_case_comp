import React, { useState } from 'react'
import {
  MapPin,
  Home,
  Building2,
  Briefcase,
  Check,
  Plus,
  LocateFixed,
  Loader2,
  Trash2,
} from 'lucide-react'
import { BottomSheet } from './BottomSheet'
import { useUser } from '@/store/useUser'
import { fetchCurrentLocation } from '@/lib/location'
import { toast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'

interface AddressSheetProps {
  open: boolean
  onClose: () => void
}

export const AddressSheet: React.FC<AddressSheetProps> = ({ open, onClose }) => {
  const { addresses, selectedAddressId, selectAddress, addAddress, deleteAddress } = useUser()
  const [adding, setAdding] = useState(false)
  const [locating, setLocating] = useState(false)
  const [label, setLabel] = useState<'Home' | 'Hostel' | 'Work'>('Home')
  const [line1, setLine1] = useState('')
  const [landmark, setLandmark] = useState('')
  const [area, setArea] = useState('')
  const [pincode, setPincode] = useState('')

  const currentSelected = addresses.find((a) => a.id === selectedAddressId) || addresses[0]

  const handleUseCurrentLocation = async () => {
    setLocating(true)
    try {
      const detected = await fetchCurrentLocation()
      setAdding(true)
      setLine1(detected.line1)
      setArea(detected.area)
      setLandmark(detected.landmark)
      setPincode(detected.pincode)
      toast.success('Current location fetched! Review & save below.')
    } catch {
      toast.error('Location permission denied or unavailable. Please enter address manually.')
      setAdding(true)
    } finally {
      setLocating(false)
    }
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!line1.trim() || !area.trim()) {
      toast.error('Please enter both street/house details and area/city')
      return
    }
    addAddress({
      label,
      line1: line1.trim(),
      landmark: landmark.trim() || 'Main Road',
      area: area.trim(),
      pincode: pincode.trim() || '000000',
    })
    toast.success(`${label} address saved & selected`)
    setLine1('')
    setLandmark('')
    setArea('')
    setPincode('')
    setAdding(false)
    onClose()
  }

  return (
    <BottomSheet
      open={open}
      onClose={() => {
        setAdding(false)
        onClose()
      }}
      title={adding ? 'Enter Delivery Address' : 'Select Delivery Location'}
    >
      {!adding ? (
        <div className="space-y-3">
          {/* Static map preview showing active area */}
          <div className="relative h-24 rounded-2xl overflow-hidden bg-[#ECECEF] border border-black/5">
            <svg viewBox="0 0 360 110" className="w-full h-full object-cover" aria-hidden="true">
              <rect width="360" height="110" fill="#EAEFF2" />
              <path
                d="M0 30 H360 M0 78 H360 M70 0 V110 M195 0 V110 M290 0 V110"
                stroke="#FFFFFF"
                strokeWidth="8"
              />
              <path d="M40 0 L150 110" stroke="#FFFFFF" strokeWidth="5" />
              <rect x="85" y="38" width="42" height="32" rx="4" fill="#D5E8D4" />
              <rect x="210" y="10" width="60" height="22" rx="4" fill="#D5E8D4" />
              <rect x="215" y="45" width="55" height="25" rx="4" fill="#DCE4EA" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center px-3">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#FF6A1A] text-white flex items-center justify-center shadow-md">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#1F1F1F] text-white text-[10px] font-bold shadow max-w-[260px] truncate">
                  {currentSelected?.area || 'Select or fetch your location'}
                </span>
              </div>
            </div>
          </div>

          {/* Fetch Current Location Button */}
          <button
            type="button"
            disabled={locating}
            onClick={handleUseCurrentLocation}
            className="w-full py-3 px-4 rounded-2xl bg-[#FFF4ED] border border-[#FF6A1A]/30 text-[#FF6A1A] font-extrabold text-xs flex items-center justify-center gap-2 hover:bg-[#FFE6D5]/60 transition disabled:opacity-60"
          >
            {locating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Fetching your current location...</span>
              </>
            ) : (
              <>
                <LocateFixed className="w-4 h-4" />
                <span>Use Current Location (GPS)</span>
              </>
            )}
          </button>

          {/* Saved Addresses */}
          <div className="space-y-2">
            {addresses.map((addr) => {
              const selected = addr.id === selectedAddressId
              const Icon =
                addr.label === 'Home' ? Home : addr.label === 'Work' ? Briefcase : Building2
              return (
                <div
                  key={addr.id}
                  onClick={() => {
                    selectAddress(addr.id)
                    toast.success(`Delivering to ${addr.label}`)
                    onClose()
                  }}
                  className={cn(
                    'w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 transition cursor-pointer',
                    selected
                      ? 'border-[#FF6A1A] bg-[#FFF4ED]/60'
                      : 'border-black/10 bg-white hover:bg-[#F6F6F8]'
                  )}
                >
                  <div
                    className={cn(
                      'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
                      selected ? 'bg-[#FF6A1A] text-white' : 'bg-[#F6F6F8] text-[#1F1F1F]'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#1F1F1F]">{addr.label}</span>
                      {selected && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#1BA672]">
                          <Check className="w-3 h-3" /> Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#4B5563] mt-0.5 line-clamp-1">{addr.line1}</p>
                    <p className="text-[11px] text-[#6B7280]">
                      {addr.area}
                      {addr.pincode && addr.pincode !== '000000' ? ` - ${addr.pincode}` : ''}
                    </p>
                  </div>
                  {addresses.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Delete ${addr.label} address`}
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteAddress(addr.id)
                        toast.info('Address removed')
                      }}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#E23744] hover:bg-black/5 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setAdding(true)}
            className="w-full py-3 rounded-2xl border border-dashed border-[#FF6A1A] text-[#FF6A1A] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#FFF4ED] transition"
          >
            <Plus className="w-4 h-4" /> Enter Address Manually
          </button>
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-3">
          <button
            type="button"
            disabled={locating}
            onClick={handleUseCurrentLocation}
            className="w-full py-2.5 px-3 rounded-xl bg-[#FFF4ED] border border-[#FF6A1A]/30 text-[#FF6A1A] font-extrabold text-xs flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {locating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Detecting GPS location...</span>
              </>
            ) : (
              <>
                <LocateFixed className="w-4 h-4" />
                <span>Auto-fill with Current Location</span>
              </>
            )}
          </button>

          <div>
            <label className="text-xs font-bold text-[#1F1F1F] block mb-1.5">Save As</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Home', 'Hostel', 'Work'] as const).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setLabel(tag)}
                  className={cn(
                    'py-2 rounded-xl text-xs font-bold border transition',
                    label === tag
                      ? 'bg-[#FF6A1A] text-white border-[#FF6A1A]'
                      : 'bg-white text-[#1F1F1F] border-black/10'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#1F1F1F] block mb-1">
              House / Flat / Hostel Room &amp; Street
            </label>
            <input
              type="text"
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              placeholder="e.g. Flat 204, Green Residency, MG Road"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs focus:outline-none focus:border-[#FF6A1A]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#1F1F1F] block mb-1">
              Area / Locality / City
            </label>
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. Bandra West, Mumbai / Connaught Place, Delhi"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs focus:outline-none focus:border-[#FF6A1A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-bold text-[#1F1F1F] block mb-1">Pincode</label>
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g. 400050"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs focus:outline-none focus:border-[#FF6A1A]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#1F1F1F] block mb-1">
                Landmark (Optional)
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="Near Metro / Gate"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F6F8] border border-black/10 text-xs focus:outline-none focus:border-[#FF6A1A]"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="flex-1 py-3 rounded-xl border border-black/10 text-xs font-bold"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-[#FF6A1A] text-white text-xs font-bold shadow-sm"
            >
              Save &amp; Use Address
            </button>
          </div>
        </form>
      )}
    </BottomSheet>
  )
}
