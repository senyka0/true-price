'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, UtensilsCrossed } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/hooks/use-language'
import { getT } from '@/lib/translations'
import { getDeliveryUrl } from '@/lib/data'

export function Hero() {
  const { language, city } = useLanguage()
  const tr = getT(language)
  const deliveryUrl = getDeliveryUrl(city)
  const steps = [
    { id: 'entry-fee', text: tr.heroStep1 },
    { id: 'order-food', text: tr.heroStep2 },
    { id: 'pay-cost', text: tr.heroStep3 },
  ]

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#111318]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('/images/hero-bg-mobile.jpg')] sm:bg-[url('/images/hero-bg.jpg')]"
        role="img"
        aria-label="Restaurant interior"
      />
      <div className="absolute inset-0 z-0 bg-black/55" aria-hidden="true" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 text-balance leading-tight">
            {tr.heroTitle}{' '}
            <span className="text-primary">{`\u00AB${tr.heroBrand}\u00BB`}</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto text-pretty px-2">
            {tr.heroSubtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12 max-w-4xl mx-auto px-2">
            {steps.map((step, index) => (
              <div key={step.id} className="rounded-2xl p-4 sm:p-6 bg-white/5 border border-white/10">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">{index + 1}</div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14 no-underline"
            >
              <Link href="#locations">
                {tr.heroCtaMain} <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-primary/60 text-primary hover:bg-primary/10 text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14 no-underline"
            >
              <a href={deliveryUrl} target="_blank" rel="noopener noreferrer">
                <UtensilsCrossed className="mr-2 w-5 h-5" aria-hidden="true" />
                {tr.orderDelivery}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14 no-underline"
            >
              <Link href="#concept">
                {tr.heroCtaSecondary}
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 z-10" aria-hidden="true">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
