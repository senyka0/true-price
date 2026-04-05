'use client'

import { MapPin, Clock, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/hooks/use-language'
import { getT } from '@/lib/translations'
import type { Restaurant } from '@/lib/data'

interface LocationCardProps {
  restaurant: Restaurant
}

export function LocationCard({ restaurant }: LocationCardProps) {
  const { language } = useLanguage()
  const tr = getT(language)
  const name = restaurant.name[language]
  const address = restaurant.address[language]
  const hours = restaurant.hours[language]
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

  return (
    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-36 sm:h-40 overflow-hidden">
        <Image
          src={restaurant.imageUrl}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          quality={75}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" aria-hidden="true" />
        <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3">
          <h3 className="font-serif text-base sm:text-lg font-bold text-white">{name}</h3>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-5">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
            <p className="text-sm text-muted-foreground leading-snug">{address}</p>
          </div>
          {restaurant.phones[0] && (
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
              <a
                href={`tel:${restaurant.phones[0].replace(/\s/g, '')}`}
                className="text-sm font-medium text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                aria-label={`Call ${restaurant.phones[0]}`}
              >
                {restaurant.phones[0]}
              </a>
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">{hours}</p>
          </div>
        </div>

        <div className="flex gap-2 sm:gap-3">
          <Button asChild size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground no-underline text-xs sm:text-sm">
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`${tr.onMap}: ${address}`}>
              {tr.onMap}
            </a>
          </Button>
          <Button asChild size="sm" variant="outline" className="flex-1 border-border hover:bg-secondary no-underline text-xs sm:text-sm">
            <Link href={`/${restaurant.city}/${restaurant.slug}`}>
              {tr.details}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
