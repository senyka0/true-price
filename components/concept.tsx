'use client'

import { Check } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import { getT } from '@/lib/translations'

export function Concept() {
  const { language } = useLanguage()
  const tr = getT(language)

  const cards = [
    {
      id: 'menu-at-cost',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: tr.conceptMenuTitle,
      text: tr.conceptMenuText,
      bullets: [tr.conceptMenuBullet1, tr.conceptMenuBullet2],
    },
    {
      id: 'entry-fee',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: tr.conceptEntranceTitle,
      text: tr.conceptEntranceText,
      bullets: [tr.conceptEntranceBullet1, tr.conceptEntranceBullet2],
    },
    {
      id: 'quality-focus',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: tr.conceptQualityTitle,
      text: tr.conceptQualityText,
      bullets: [tr.conceptQualityBullet1, tr.conceptQualityBullet2],
    },
  ]

  const benefits = [
    { id: 'economy', label: tr.conceptEconomy, text: tr.conceptEconomyText },
    { id: 'honesty', label: tr.conceptHonesty, text: tr.conceptHonestyText },
    { id: 'quality', label: tr.conceptQuality, text: tr.conceptQualityDesc },
    { id: 'transparency', label: tr.conceptTransparency, text: tr.conceptTransparencyText },
  ]

  return (
    <section id="concept" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            {tr.conceptTitle}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {tr.conceptSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-10 sm:mb-16">
          {cards.map(card => (
            <div key={card.id} className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-secondary p-5 sm:p-8 hover:shadow-2xl transition-all duration-300">
              <div className="relative z-10">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">{card.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6">{card.text}</p>
                <div className="space-y-2">
                  {card.bullets.map(bullet => (
                    <div key={`${card.id}-${bullet}`} className="flex items-center gap-2 text-sm">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                      <span className="text-muted-foreground">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl sm:rounded-3xl bg-secondary/50 border border-border p-5 sm:p-8 md:p-12">
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6 text-center">
              {tr.conceptWhyTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map(b => (
                <p key={b.id} className="text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">{b.label}</span> {b.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
