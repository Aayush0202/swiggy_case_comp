export interface DetectedLocation {
  line1: string
  area: string
  landmark: string
  pincode: string
  coordsLabel?: string
}

/**
 * Uses browser Geolocation API + free OpenStreetMap Nominatim reverse geocoding
 * to populate the user's actual area, city, and pincode into editable fields.
 */
export async function fetchCurrentLocation(): Promise<DetectedLocation> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    throw new Error('Geolocation is not supported by your browser.')
  }

  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 8000,
      maximumAge: 30000,
    })
  })

  const { latitude, longitude } = position.coords
  const coordsLabel = `${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E`

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 4500)
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      }
    )
    clearTimeout(timer)

    if (res.ok) {
      const data = await res.json()
      const addr = data.address ?? {}
      const house = [addr.house_number, addr.building, addr.road].filter(Boolean).join(', ')
      const suburb =
        addr.suburb || addr.neighbourhood || addr.residential || addr.village || addr.town || ''
      const city = addr.city || addr.state_district || addr.county || addr.state || ''
      const areaParts = [suburb, city].filter(Boolean)

      return {
        line1: house || suburb || 'Current Location',
        area: areaParts.join(', ') || data.display_name?.split(',').slice(0, 2).join(', ') || 'Detected Area',
        landmark: addr.amenity || addr.shop || '',
        pincode: addr.postcode || '',
        coordsLabel,
      }
    }
  } catch {
    // Fallback to raw coordinates if reverse-geocoding is offline/unavailable
  }

  return {
    line1: '',
    area: `Near ${coordsLabel}`,
    landmark: '',
    pincode: '',
    coordsLabel,
  }
}

