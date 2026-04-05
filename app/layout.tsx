import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { LanguageProvider } from '@/components/language-provider'

import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'True Price - Ресторан чесних цін | Мережа ресторанів по всій Україні',
  description: 'Усі позиції нашого ресторану ви купуєте за собівартістю! Платний вхід + меню за собівартістю. Чесні ціни, якісна їжа та прозорі умови.',
  keywords: 'ресторан, true price, чесні ціни, собівартість, київ, харків, ресторан україни',
  openGraph: {
    title: 'True Price - Ресторан чесних цін',
    description: 'Усі позиції нашого ресторану ви купуєте за собівартістю!',
    type: 'website',
    locale: 'uk_UA',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f59e0b',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk" className={inter.variable}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg-mobile.jpg"
          media="(max-width: 639px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg.jpg"
          media="(min-width: 640px)"
          fetchPriority="high"
        />
        <link rel="alternate" hrefLang="uk" href="https://trueprice.ua/" />
        <link rel="alternate" hrefLang="en" href="https://trueprice.ua/" />
        <link rel="alternate" hrefLang="pl" href="https://trueprice.pl/" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
