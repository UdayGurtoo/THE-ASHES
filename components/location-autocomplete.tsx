'use client'

import { useState, useRef, useEffect } from 'react'
import { MapPin } from 'lucide-react'
import Script from 'next/script'

// You must add this to your .env.local file: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''

interface LocationAutocompleteProps {
  value: string
  onChange: (value: string) => void
}

export function LocationAutocomplete({ value, onChange }: LocationAutocompleteProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Initialize autocomplete when script is loaded
  useEffect(() => {
    if (isLoaded && inputRef.current && window.google?.maps?.places) {
      const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
        fields: ['formatted_address', 'name'],
      })

      autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace()
        if (place.formatted_address) {
          onChange(place.formatted_address)
        } else if (place.name) {
          onChange(place.name)
        }
      })
    }
  }, [isLoaded, onChange])

  // Fallback if API key is missing
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Complete address with landmark"
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-all resize-none"
        />
      </div>
    )
  }

  return (
    <div className="relative">
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`}
        onLoad={() => setIsLoaded(true)}
      />
      <div className="relative">
        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search for your delivery location..."
          rows={3}
          className="w-full px-4 py-3 pl-10 rounded-xl border border-gold/30 bg-white focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-all resize-none"
        />
        <MapPin className="absolute top-3 left-3 w-5 h-5 text-wine/50" />
      </div>
    </div>
  )
}
