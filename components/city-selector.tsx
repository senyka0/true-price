'use client'

import { useLanguage } from '@/hooks/use-language'
import { citiesByLanguage, type CitySlug } from '@/lib/translations'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'

export function CitySelector() {
  const { language, city, setCity } = useLanguage()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const availableCities = citiesByLanguage[language]

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('pointerdown', handleClickOutside)
    return () => document.removeEventListener('pointerdown', handleClickOutside)
  }, [isOpen])

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') setIsOpen(false)
  }

  const handleCitySelect = (slug: CitySlug) => {
    setCity(slug)
    setIsOpen(false)
    router.push(`/${slug}`)
  }

  const currentCityName = availableCities.find(c => c.slug === city)?.name ?? availableCities[0]?.name ?? ''
  // Truncated name for small screens
  const shortName = currentCityName.length > 8 ? currentCityName.slice(0, 6) + '...' : currentCityName

  return (
    <div ref={ref} className="relative" onKeyDown={handleKeyDown}>
      <button
        onClick={() => setIsOpen(o => !o)}
        className="flex items-center gap-1 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-xs sm:text-sm font-medium text-foreground"
        aria-label={`Select city. Current: ${currentCityName}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" aria-hidden="true" />
        <span className="hidden min-[480px]:inline">{currentCityName}</span>
        <span className="inline min-[480px]:hidden">{shortName}</span>
        <ChevronDown className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-40 sm:w-44 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50"
          role="listbox"
          aria-label="Available cities"
        >
          {availableCities.map(cityItem => (
            <button
              key={cityItem.slug}
              onClick={() => handleCitySelect(cityItem.slug)}
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-left transition-colors flex items-center gap-2 sm:gap-3 ${
                city === cityItem.slug
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary'
              }`}
              aria-selected={city === cityItem.slug}
              role="option"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" aria-hidden="true" />
              <span>{cityItem.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
