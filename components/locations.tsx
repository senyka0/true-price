'use client'

import { LocationCard } from './location-card'
import { useLanguage } from '@/hooks/use-language'
import { getT, citiesByLanguage } from '@/lib/translations'
import { restaurants } from '@/lib/data'
import Link from 'next/link'

interface LocationsProps {
  filterCity?: string
}

export function Locations({ filterCity }: LocationsProps) {
  const { language } = useLanguage()
  const tr = getT(language)

  const availableCities = citiesByLanguage[language]
  const filteredRestaurants = filterCity
    ? restaurants.filter(r => r.city === filterCity)
    : restaurants.filter(r => availableCities.some(c => c.slug === r.city))

  // Group by city
  const grouped = availableCities
    .map(cityInfo => ({
      ...cityInfo,
      items: filteredRestaurants.filter(r => r.city === cityInfo.slug),
    }))
    .filter(g => g.items.length > 0)

  return (
    <section id="locations" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            {tr.locationsTitle}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{tr.locationsSubtitle}</p>
        </div>

        {grouped.map(group => (
          <div key={group.slug} className="mb-10 sm:mb-16 last:mb-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <span className="text-lg sm:text-xl font-bold text-primary">{group.name[0]}</span>
              </div>
              <Link
                href={`/${group.slug}`}
                className="font-serif text-2xl sm:text-3xl font-bold text-foreground hover:text-primary transition-colors no-underline border-b-2 border-transparent hover:border-primary pb-0.5"
              >
                {group.name}
              </Link>
              <span className="text-xs sm:text-sm text-muted-foreground">
                ({group.items.length} {tr.locationsCount})
              </span>
              <div className="hidden sm:block flex-1 h-px bg-border ml-4" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {group.items.map(restaurant => (
                <LocationCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
