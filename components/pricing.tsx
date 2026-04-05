'use client'

import { Clock } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import { getT, type CitySlug } from '@/lib/translations'
import { cityPricing, getDeliveryUrl } from '@/lib/data'

interface PricingProps {
  city?: CitySlug
}

export function Pricing({ city = 'kyiv' }: PricingProps) {
  const { language } = useLanguage()
  const tr = getT(language)
  const prices = cityPricing[city]
  const deliveryUrl = getDeliveryUrl(city)
  const peakHourLabel = {
    uk: 'популярний час',
    en: 'peak hours',
    pl: 'godziny szczytu',
  }[language]

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            {tr.pricingTitle}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{tr.pricingSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 max-w-5xl mx-auto">
          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary" aria-hidden="true" />
            <div className="p-5 sm:p-8">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-center text-foreground mb-1 sm:mb-2">{tr.weekdays}</h3>
              <p className="text-center text-sm sm:text-base text-muted-foreground mb-5 sm:mb-8">{tr.weekdaysRange}</p>
              <div className="space-y-3 sm:space-y-4">
                {prices.weekday.map((slot, index) => (
                  <div
                    key={`${slot.time}-${slot.price}`}
                    className={`flex items-center justify-between p-3 sm:p-4 rounded-lg sm:rounded-xl bg-secondary ${index === prices.weekday.length - 1 ? 'border-2 border-primary/30' : ''}`}
                  >
                    <div className="min-w-0 flex-1 mr-3">
                      <div className="font-medium text-sm sm:text-base text-foreground">{slot.time}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground truncate">
                        {slot.label[language]}
                        {index === prices.weekday.length - 1 ? ` (${peakHourLabel})` : ''}
                      </div>
                    </div>
                    <div className="text-lg sm:text-2xl font-bold text-primary whitespace-nowrap">{slot.price} {prices.currency}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary" aria-hidden="true" />
            <div className="p-5 sm:p-8">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-center text-foreground mb-1 sm:mb-2">{tr.weekends}</h3>
              <p className="text-center text-sm sm:text-base text-muted-foreground mb-5 sm:mb-8">{tr.weekendsRange}</p>
              <div className="space-y-3 sm:space-y-4">
                {prices.weekend.map((slot, index) => (
                  <div
                    key={`${slot.time}-${slot.price}`}
                    className={`flex items-center justify-between p-3 sm:p-4 rounded-lg sm:rounded-xl bg-secondary ${index === prices.weekend.length - 1 ? 'border-2 border-primary/30' : ''}`}
                  >
                    <div className="min-w-0 flex-1 mr-3">
                      <div className="font-medium text-sm sm:text-base text-foreground">{slot.time}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground">{slot.label[language]}</div>
                    </div>
                    <div className="text-lg sm:text-2xl font-bold text-primary whitespace-nowrap">{slot.price} {prices.currency}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-16 max-w-4xl mx-auto">
          <div className="rounded-2xl sm:rounded-3xl bg-card border border-border p-5 sm:p-8 md:p-12">
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6 text-center">{tr.rulesTitle}</h3>
            <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
              <p><span className="font-semibold text-foreground">{tr.ruleSurcharge}</span> {tr.ruleSurchargeText}</p>
              <p><span className="font-semibold text-foreground">{tr.rulePayment}</span> {tr.rulePaymentText}</p>
              <p><span className="font-semibold text-foreground">{tr.ruleLargeGroups}</span> {tr.ruleLargeGroupsText}</p>
              <p>
                <span className="font-semibold text-foreground">{tr.ruleDelivery}</span> {tr.ruleDeliveryText}{' '}
                <a href={deliveryUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  {deliveryUrl.replace('https://', '')}
                </a>
              </p>
              <p><span className="font-semibold text-foreground">{tr.ruleProhibited}</span> {tr.ruleProhibitedText}</p>
              <p className="text-center font-medium text-foreground pt-4">{tr.ruleWish}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
