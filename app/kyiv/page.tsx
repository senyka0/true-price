import type { Metadata } from 'next'
import { CityPageContent } from '@/components/city-page-content'

export const metadata: Metadata = {
  title: 'True Price Kyiv - Ресторан чесних цiн | м. Київ',
  description: 'Ресторани True Price в Києвi. Усi позицiї нашого ресторану ви купуєте за собiвартiстю! 6 локацiй у мiстi.',
  keywords: 'ресторан київ, true price київ, чеснi цiни київ, ресторан собiвартiсть київ',
  openGraph: {
    title: 'True Price Kyiv',
    description: 'Ресторани True Price в Києвi - чеснi цiни та якiсна їжа.',
    type: 'website',
    locale: 'uk_UA',
  },
}

export default function KyivPage() {
  return <CityPageContent citySlug="kyiv" />
}
