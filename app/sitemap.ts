import { MetadataRoute } from 'next'
import { restaurants } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://trueprice.ua'
  const now = new Date()

  const cityPages = ['kyiv', 'kharkiv', 'wroclaw'].map(city => ({
    url: `${baseUrl}/${city}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const restaurantPages = restaurants.map(r => ({
    url: `${baseUrl}/${r.city}/${r.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...cityPages,
    ...restaurantPages,
  ]
}
