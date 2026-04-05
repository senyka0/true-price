'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Pricing } from '@/components/pricing'
import { LocationCard } from '@/components/location-card'
import { useLanguage } from '@/hooks/use-language'
import { getT, citiesByLanguage, type CitySlug } from '@/lib/translations'
import { getRestaurantByCityAndSlug, getRestaurantsByCity, getDeliveryUrl, type Restaurant } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Clock, Wifi, ParkingSquare, ChevronRight, Check, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect } from 'react'

interface RestaurantPageContentProps {
  citySlug: CitySlug
  restaurantSlug: string
}

export function RestaurantPageContent({ citySlug, restaurantSlug }: RestaurantPageContentProps) {
  const { language, setCity } = useLanguage()
  const tr = getT(language)

  useEffect(() => {
    setCity(citySlug)
  }, [citySlug, setCity])

  const restaurant = getRestaurantByCityAndSlug(citySlug, restaurantSlug)
  if (!restaurant) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-serif text-6xl font-bold text-primary mb-4">404</h1>
          <p className="text-muted-foreground mb-6">{tr.notFoundText}</p>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground no-underline">
            <Link href="/">{tr.goHome}</Link>
          </Button>
        </div>
      </main>
    )
  }

  const cityInfo = citiesByLanguage[language].find(c => c.slug === citySlug) ?? citiesByLanguage.en.find(c => c.slug === citySlug)
  const cityName = cityInfo?.name ?? citySlug
  const name = restaurant.name[language]
  const address = restaurant.address[language]
  const hours = restaurant.hours[language]
  const description = restaurant.description[language]
  const deliveryUrl = getDeliveryUrl(citySlug)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

  // Get other restaurants in the same city (excluding current)
  const otherRestaurants = getRestaurantsByCity(citySlug).filter(r => r.id !== restaurant.id)

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Breadcrumb */}
      <nav className="container mx-auto px-4 pt-20 sm:pt-24 pb-2" aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground flex-wrap">
          <li><Link href="/" className="hover:text-primary underline underline-offset-2">{tr.backHome}</Link></li>
          <li><ChevronRight className="w-4 h-4" aria-hidden="true" /></li>
          <li><Link href={`/${citySlug}`} className="hover:text-primary underline underline-offset-2">{cityName}</Link></li>
          <li><ChevronRight className="w-4 h-4" aria-hidden="true" /></li>
          <li aria-current="page" className="text-primary font-medium">{name}</li>
        </ol>
      </nav>

      {/* Hero Image */}
      <section className="container mx-auto px-4 py-3 sm:py-6">
        <div className="relative h-48 sm:h-72 md:h-96 rounded-2xl sm:rounded-3xl overflow-hidden">
          <Image
            src={restaurant.imageUrl}
            alt={name}
            fill
            priority
            quality={75}
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" aria-hidden="true" />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-1 sm:mb-2">{name}</h1>
            <p className="text-white/80 text-sm sm:text-lg max-w-2xl line-clamp-2">{description}</p>
          </div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="container mx-auto px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Contact Info */}
          <div className="rounded-2xl sm:rounded-3xl bg-card border border-border p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">{tr.contacts}</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">{tr.onMap}</p>
                  <p className="text-foreground font-medium">{address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">{tr.workingHours}</p>
                  <p className="text-foreground font-medium">{hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">{tr.phoneNumbers}</p>
                  <div className="space-y-1">
                    {restaurant.phones.map((phone, i) => (
                      <a key={i} href={`tel:${phone.replace(/\s/g, '')}`} className="block text-primary font-medium underline underline-offset-2 hover:text-primary/80 transition-colors">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button asChild size="lg" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground no-underline">
                <a href={`tel:${restaurant.phones[0]?.replace(/\s/g, '')}`}>{tr.callUs}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="flex-1 no-underline">
                <a href={mapUrl} target="_blank" rel="noopener noreferrer">{tr.openInMaps}</a>
              </Button>
            </div>
          </div>

          {/* Amenities */}
          <div className="rounded-2xl sm:rounded-3xl bg-card border border-border p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">{tr.amenities}</h2>
            <div className="space-y-3">
              {[
                { label: tr.wifi, available: restaurant.hasWifi, icon: Wifi },
                { label: tr.parking, available: restaurant.hasParking, icon: ParkingSquare },
                { label: tr.reservations, available: restaurant.acceptsReservations, icon: Check },
              ].map((amenity, i) => (
                <div key={i} className="flex items-center gap-3 text-foreground">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${amenity.available ? 'bg-primary/20' : 'bg-muted'}`}>
                    <amenity.icon className={`w-4 h-4 ${amenity.available ? 'text-primary' : 'text-muted-foreground'}`} aria-hidden="true" />
                  </div>
                  <span className={amenity.available ? 'text-foreground' : 'text-muted-foreground line-through'}>{amenity.label}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 mt-4 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{tr.capacity}</p>
                  <p className="text-lg font-bold text-primary">{restaurant.capacity} {tr.guests}</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-3 pt-4">
              <Button asChild variant="outline" className="w-full no-underline">
                <a href={deliveryUrl} target="_blank" rel="noopener noreferrer">{tr.orderDelivery}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="container mx-auto px-4 py-4 sm:py-8">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-border h-60 sm:h-80 md:h-96">
          <iframe
            src={`https://www.google.com/maps?q=${restaurant.latitude},${restaurant.longitude}&z=16&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${name} - ${tr.onMap}`}
          />
        </div>
      </section>

      {/* Pricing for this city */}
      <Pricing city={citySlug} />

      {/* Other restaurants */}
      {otherRestaurants.length > 0 && (
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8">{tr.otherRestaurants}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherRestaurants.slice(0, 3).map(r => (
                <LocationCard key={r.id} restaurant={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
