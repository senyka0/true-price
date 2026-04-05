import dynamic from 'next/dynamic'
import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { StructuredData } from '@/components/structured-data'

const Concept = dynamic(() => import('@/components/concept').then(m => ({ default: m.Concept })), {
  loading: () => <section className="py-16 sm:py-24 bg-card" />,
})
const Pricing = dynamic(() => import('@/components/pricing').then(m => ({ default: m.Pricing })), {
  loading: () => <section className="py-16 sm:py-24 bg-background" />,
})
const Locations = dynamic(() => import('@/components/locations').then(m => ({ default: m.Locations })), {
  loading: () => <section className="py-16 sm:py-24 bg-background" />,
})
const FranchiseForm = dynamic(() => import('@/components/franchise-form').then(m => ({ default: m.FranchiseForm })), {
  loading: () => <section className="py-16 sm:py-24 bg-card" />,
})
const Footer = dynamic(() => import('@/components/footer').then(m => ({ default: m.Footer })))

export default function Home() {
  return (
    <>
      <StructuredData />
      <main className="min-h-screen">
        <Navigation />
        <Hero />
        <Concept />
        <Pricing city="kharkiv" />
        <Locations />
        <FranchiseForm />
        <Footer />
      </main>
    </>
  )
}
