import type { Metadata } from 'next'
import { CityPageContent } from '@/components/city-page-content'

export const metadata: Metadata = {
  title: 'True Price Wroclaw - Restauracja uczciwych cen',
  description: 'Restauracje True Price we Wroclawiu. Wszystkie pozycje w naszym menu kupujesz po kosztach wlasnych!',
  keywords: 'restauracja wroclaw, true price wroclaw, uczciwe ceny, restauracja kosztow wlasnych',
  openGraph: {
    title: 'True Price Wroclaw',
    description: 'Restauracje True Price we Wroclawiu - uczciwe ceny i jakosc.',
    type: 'website',
    locale: 'pl_PL',
  },
}

export default function WroclawPage() {
  return <CityPageContent citySlug="wroclaw" />
}
