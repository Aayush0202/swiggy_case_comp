import React, { useEffect, useState } from 'react'
import { Dish, DishOption } from '@/types'
import { BottomSheet } from './BottomSheet'
import { VegMarker } from '@/components/ui/VegMarker'
import { formatINR, cn } from '@/lib/utils'

interface DishCustomizationSheetProps {
  dish: Dish | null
  open: boolean
  onClose: () => void
  onConfirm: (payload: {
    unitPrice: number
    originalPrice: number
    summary: string
    cartKey: string
  }) => void
}

export const DishCustomizationSheet: React.FC<DishCustomizationSheetProps> = ({
  dish,
  open,
  onClose,
  onConfirm,
}) => {
  const [selectedSize, setSelectedSize] = useState<DishOption | null>(null)
  const [selectedAddons, setSelectedAddons] = useState<DishOption[]>([])
  const [spiceLevel, setSpiceLevel] = useState<string>('Medium')

  useEffect(() => {
    if (dish) {
      setSelectedSize(dish.sizes?.[0] ?? null)
      setSelectedAddons([])
      setSpiceLevel(dish.spiceLevels?.[1] ?? dish.spiceLevels?.[0] ?? 'Medium')
    }
  }, [dish])

  if (!dish) return null

  const basePrice = dish.studentPrice ?? dish.price
  const sizeDelta = selectedSize?.priceDelta ?? 0
  const addonsDelta = selectedAddons.reduce((s, a) => s + a.priceDelta, 0)
  const finalPrice = basePrice + sizeDelta + addonsDelta
  const finalOriginalPrice = dish.price + sizeDelta + addonsDelta

  const toggleAddon = (addon: DishOption) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    )
  }

  const handleConfirm = () => {
    const parts: string[] = []
    if (selectedSize) parts.push(selectedSize.label)
    if (dish.spiceLevels?.length) parts.push(`${spiceLevel} spice`)
    if (selectedAddons.length) parts.push(selectedAddons.map((a) => a.label).join(', '))

    const customKey = `${dish.id}__${selectedSize?.id ?? 'std'}__${spiceLevel}__${selectedAddons
      .map((a) => a.id)
      .sort()
      .join('-')}`

    onConfirm({
      unitPrice: finalPrice,
      originalPrice: finalOriginalPrice,
      summary: parts.join(' • '),
      cartKey: customKey,
    })
    onClose()
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Customize Dish">
      <div className="space-y-4">
        <div className="flex items-start gap-2.5 pb-3 border-b border-black/5">
          <VegMarker type={dish.vegType} className="mt-1" />
          <div>
            <h4 className="text-sm font-extrabold text-[#1F1F1F]">{dish.name}</h4>
            <p className="text-xs text-[#6B7280] mt-0.5">{dish.description}</p>
          </div>
        </div>

        {dish.sizes && dish.sizes.length > 0 && (
          <div>
            <p className="text-xs font-extrabold text-[#1F1F1F] mb-2">Portion Size (Required)</p>
            <div className="space-y-2">
              {dish.sizes.map((size) => {
                const active = selectedSize?.id === size.id
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition',
                      active
                        ? 'border-[#FF6A1A] bg-[#FFF4ED]/60 text-[#1F1F1F]'
                        : 'border-black/10 bg-white'
                    )}
                  >
                    <span>{size.label}</span>
                    <span className="font-bold">
                      {size.priceDelta > 0 ? `+${formatINR(size.priceDelta)}` : 'Included'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {dish.spiceLevels && dish.spiceLevels.length > 0 && (
          <div>
            <p className="text-xs font-extrabold text-[#1F1F1F] mb-2">Spice Level</p>
            <div className="grid grid-cols-3 gap-2">
              {dish.spiceLevels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSpiceLevel(lvl)}
                  className={cn(
                    'py-2 rounded-xl text-xs font-bold border transition',
                    spiceLevel === lvl
                      ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                      : 'bg-[#F6F6F8] text-[#1F1F1F] border-transparent'
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        )}

        {dish.addons && dish.addons.length > 0 && (
          <div>
            <p className="text-xs font-extrabold text-[#1F1F1F] mb-2">Add-ons (Optional)</p>
            <div className="space-y-2">
              {dish.addons.map((addon) => {
                const checked = selectedAddons.some((a) => a.id === addon.id)
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={cn(
                      'w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition',
                      checked
                        ? 'border-[#1BA672] bg-[#1BA672]/5'
                        : 'border-black/10 bg-white'
                    )}
                  >
                    <span>{addon.label}</span>
                    <span className="font-bold text-[#1BA672]">+{formatINR(addon.priceDelta)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleConfirm}
          className="w-full py-3.5 rounded-2xl bg-[#1BA672] text-white font-extrabold text-sm shadow-card active:scale-[0.98] transition"
        >
          Add Item • {formatINR(finalPrice)}
        </button>
      </div>
    </BottomSheet>
  )
}

