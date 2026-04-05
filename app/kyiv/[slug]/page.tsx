import type { Metadata } from 'next'
import { RestaurantPageContent } from '@/components/restaurant-page-content'
import { getRestaurantByCityAndSlug, getRestaurantsByCity } from '@/lib/data'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getRestaurantsByCity('kyiv').map(r => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const restaurant = getRestaurantByCityAndSlug('kyiv', slug)
  if (!restaurant) return { title: 'Not Found' }

  return {
    title: `${restaurant.name.uk} - True Price Kyiv`,
    description: restaurant.description.uk,
    openGraph: {
      title: restaurant.name.uk,
      description: restaurant.description.uk,
      images: [{ url: restaurant.imageUrl }],
    },
  }
}

export default async function KyivRestaurantPage({ params }: Props) {
  const { slug } = await params
  const restaurant = getRestaurantByCityAndSlug('kyiv', slug)
  if (!restaurant) notFound()

  return <RestaurantPageContent citySlug="kyiv" restaurantSlug={slug} />
}
