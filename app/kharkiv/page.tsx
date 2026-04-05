import type { Metadata } from 'next'
import { CityPageContent } from '@/components/city-page-content'

export const metadata: Metadata = {
  title: 'True Price Kharkiv - Ресторан чесних цiн | м. Харкiв',
  description: 'Ресторани True Price в Харковi. Усi позицiї нашого ресторану ви купуєте за собiвартiстю! 4 локацiї у мiстi.',
  keywords: 'ресторан харкiв, true price харкiв, чеснi цiни харкiв, ресторан собiвартiсть харкiв',
  openGraph: {
    title: 'True Price Kharkiv',
    description: 'Ресторани True Price в Харковi - чеснi цiни та якiсна їжа.',
    type: 'website',
    locale: 'uk_UA',
  },
}

export default function KharkivPage() {
  return <CityPageContent citySlug="kharkiv" />
}
