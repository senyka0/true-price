import type { Metadata } from 'next'

export function generateMetadata(
  title: string,
  description: string,
  keywords?: string[],
  ogImage?: string
): Metadata {
  return {
    title,
    description,
    keywords: keywords?.join(', '),
    openGraph: {
      title,
      description,
      type: 'website',
      url: 'https://trueprice.vercel.app',
      locale: 'uk_UA',
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      nocache: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  }
}

export const defaultKeywords = [
  'ресторан',
  'чесні ціни',
  'собівартість',
  'true price',
  'київ',
  'харків',
  'вроцлав',
  'ресторани',
  'меню',
]
