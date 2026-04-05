'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, UtensilsCrossed } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LanguageSelector } from './language-selector'
import { CitySelector } from './city-selector'
import { useLanguage } from '@/hooks/use-language'
import { getT } from '@/lib/translations'
import { getDeliveryUrl } from '@/lib/data'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, city } = useLanguage()
  const tr = getT(language)
  const deliveryUrl = getDeliveryUrl(city)

  const navLinks = [
    { href: '/#concept', label: tr.concept },
    { href: '/#pricing', label: tr.pricing },
    { href: '/#locations', label: tr.restaurants },
    { href: '/#franchise', label: tr.franchise },
    { href: '/#contacts', label: tr.contacts },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 no-underline shrink-0" aria-label="True Price Home">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-primary flex items-center justify-center">
              <span className="text-base sm:text-xl font-bold text-primary-foreground">TP</span>
            </div>
            <div className="hidden min-[480px]:block">
              <div className="font-serif text-lg sm:text-xl font-bold text-primary leading-tight">True Price</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors no-underline border-b border-transparent hover:border-primary pb-0.5"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop: Selectors and CTA */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <CitySelector />
            <LanguageSelector />
            <Button asChild size="sm" variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 no-underline">
              <a href={deliveryUrl} target="_blank" rel="noopener noreferrer">
                <UtensilsCrossed className="w-4 h-4 mr-1.5" aria-hidden="true" />
                {tr.delivery}
              </a>
            </Button>
            <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground no-underline">
              <Link href="/#locations">{tr.selectRestaurant}</Link>
            </Button>
          </div>

          {/* Mobile: Compact controls */}
          <div className="flex lg:hidden items-center gap-1 sm:gap-2">
            <CitySelector />
            <LanguageSelector />
            <button
              className="p-1.5 sm:p-2 text-foreground hover:text-primary transition-colors rounded-lg"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 sm:py-4 border-t border-border">
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2.5 sm:py-3 px-2 rounded-lg hover:bg-secondary/50 no-underline"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 sm:pt-3 mt-2 border-t border-border flex flex-col gap-2">
                <Button asChild size="sm" variant="outline" className="w-full border-primary/40 text-primary hover:bg-primary/10 no-underline">
                  <a href={deliveryUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                    <UtensilsCrossed className="w-4 h-4 mr-1.5" aria-hidden="true" />
                    {tr.delivery}
                  </a>
                </Button>
                <Button asChild size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground no-underline">
                  <Link href="/#locations" onClick={() => setMobileMenuOpen(false)}>
                    {tr.selectRestaurant}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
