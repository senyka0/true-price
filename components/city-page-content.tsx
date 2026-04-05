'use client'

import { Navigation } from '@/components/navigation'
import { Pricing } from '@/components/pricing'
import { Locations } from '@/components/locations'
import { FranchiseForm } from '@/components/franchise-form'
import { Footer } from '@/components/footer'
import { useLanguage } from '@/hooks/use-language'
import { getT, citiesByLanguage, type CitySlug } from '@/lib/translations'
import { getRestaurantsByCity } from '@/lib/data'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useEffect } from 'react'

interface CityPageContentProps {
  citySlug: CitySlug
}

export function CityPageContent({ citySlug }: CityPageContentProps) {
  const { language, setCity } = useLanguage()
  const tr = getT(language)
  const cityInfo = citiesByLanguage[language].find(c => c.slug === citySlug)
  // Fall back for languages that don't have this city
  const cityName = cityInfo?.name ?? citiesByLanguage.en.find(c => c.slug === citySlug)?.name ?? citySlug
  const restaurantCount = getRestaurantsByCity(citySlug).length

  useEffect(() => {
    setCity(citySlug)
  }, [citySlug, setCity])

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Breadcrumb */}
      <nav className="container mx-auto px-4 pt-20 sm:pt-24 pb-2" aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <li><Link href="/" className="hover:text-primary underline underline-offset-2">{tr.backHome}</Link></li>
          <li><ChevronRight className="w-4 h-4" aria-hidden="true" /></li>
          <li aria-current="page" className="text-primary font-medium">{cityName}</li>
        </ol>
      </nav>

      {/* City Hero */}
      <section className="container mx-auto px-4 py-4 sm:py-8">
        <div className="rounded-2xl sm:rounded-3xl bg-secondary/50 border border-border p-5 sm:p-8 md:p-12">
          <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 sm:mb-3">
            {tr.cityPageTitle} {tr.inCity} {cityName}
          </h1>
          <p className="text-lg text-muted-foreground">
            {restaurantCount} {tr.locationsCount}
          </p>
        </div>
      </section>

      <Pricing city={citySlug} />
      <Locations filterCity={citySlug} />
      <FranchiseForm />
      <Footer />
    </main>
  )
}
