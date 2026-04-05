'use client'

import Link from 'next/link'
import { Facebook, Instagram, UtensilsCrossed } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import { getT } from '@/lib/translations'
import { getDeliveryUrl } from '@/lib/data'

export function Footer() {
  const { language, city } = useLanguage()
  const tr = getT(language)
  const deliveryUrl = getDeliveryUrl(city)

  return (
    <footer id="contacts" className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 no-underline w-fit" aria-label="True Price Home">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">TP</span>
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-primary leading-tight">True Price</div>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{tr.footerDesc}</p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors no-underline"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors no-underline"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{tr.navigation}</h3>
            <ul className="space-y-3">
              {[
                { href: '/#concept', label: tr.concept },
                { href: '/#pricing', label: tr.pricing },
                { href: '/#locations', label: tr.restaurants },
                { href: '/#franchise', label: tr.franchise },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors no-underline border-b border-muted-foreground/30 hover:border-primary pb-0.5">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{tr.contacts}</h3>
            <ul className="space-y-3">
              <li>
                <a href={deliveryUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors no-underline border-b border-muted-foreground/30 hover:border-primary pb-0.5 inline-flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
                  {tr.delivery}
                </a>
              </li>
              <li>
                <a href="mailto:info@trueprice.ua" className="text-sm text-muted-foreground hover:text-primary transition-colors no-underline border-b border-muted-foreground/30 hover:border-primary pb-0.5">
                  info@trueprice.ua
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} True Price. {tr.allRights}
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors no-underline border-b border-muted-foreground/30 hover:border-primary pb-0.5">{tr.privacy}</Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors no-underline border-b border-muted-foreground/30 hover:border-primary pb-0.5">{tr.terms}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
