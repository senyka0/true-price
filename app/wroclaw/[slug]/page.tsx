import type { Metadata } from 'next'
import { RestaurantPageContent } from '@/components/restaurant-page-content'
import { getRestaurantByCityAndSlug, getRestaurantsByCity } from '@/lib/data'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getRestaurantsByCity('wroclaw').map(r => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const restaurant = getRestaurantByCityAndSlug('wroclaw', slug)
  if (!restaurant) return { title: 'Not Found' }

  return {
    title: `${restaurant.name.pl} - True Price Wroclaw`,
    description: restaurant.description.pl,
    openGraph: {
      title: restaurant.name.pl,
      description: restaurant.description.pl,
      images: [{ url: restaurant.imageUrl }],
    },
  }
}

export default async function WroclawRestaurantPage({ params }: Props) {
  const { slug } = await params
  const restaurant = getRestaurantByCityAndSlug('wroclaw', slug)
  if (!restaurant) notFound()

  return <RestaurantPageContent citySlug="wroclaw" restaurantSlug={slug} />
}
