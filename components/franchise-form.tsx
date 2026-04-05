'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLanguage } from '@/hooks/use-language'
import { getT } from '@/lib/translations'

export function FranchiseForm() {
  const { language } = useLanguage()
  const tr = getT(language)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' })
  const [submitted, setSubmitted] = useState(false)
  const benefits = [
    { id: 'quick-start', icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: tr.quickStart, text: tr.quickStartText },
    { id: 'support', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: tr.fullSupport, text: tr.fullSupportText },
    { id: 'profitability', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: tr.highProfit, text: tr.highProfitText },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', phone: '', email: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="franchise" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">{tr.franchiseTitle}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{tr.franchiseSubtitle}</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="rounded-2xl sm:rounded-3xl bg-secondary border border-border p-5 sm:p-8 md:p-12">
            {submitted ? (
              <p className="text-center text-lg text-primary font-medium py-8" role="status">{tr.thankYou}</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-2">
                  <Label htmlFor="franchise-name" className="text-foreground font-medium">
                    {tr.yourName} <span className="text-destructive" aria-label={tr.required}>*</span>
                  </Label>
                  <Input id="franchise-name" type="text" required placeholder={tr.yourName} value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} className="h-12 bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="franchise-phone" className="text-foreground font-medium">
                    {tr.yourPhone} <span className="text-destructive" aria-label={tr.required}>*</span>
                  </Label>
                  <Input id="franchise-phone" type="tel" required placeholder="+380 (XX) XXX-XX-XX" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} className="h-12 bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="franchise-email" className="text-foreground font-medium">
                    {tr.yourEmail} <span className="text-destructive" aria-label={tr.required}>*</span>
                  </Label>
                  <Input id="franchise-email" type="email" required placeholder="example@email.com" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} className="h-12 bg-background border-border" />
                </div>
                <Button type="submit" size="lg" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-medium">
                  {tr.send}
                </Button>
              </form>
            )}
            <p className="text-xs text-muted-foreground text-center mt-6">
              {tr.privacyConsent}{' '}
              <Link href="/privacy" className="text-primary underline underline-offset-2 hover:text-primary/80">{tr.privacyPolicy}</Link>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mt-10 sm:mt-16">
          {benefits.map(item => (
            <div key={item.id} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
