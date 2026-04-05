export function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'True Price',
    description: 'Мережа ресторанів з системою «True Price». Усі позиції нашого ресторану ви купуєте за собівартістю!',
    url: 'https://trueprice.ua',
    logo: 'https://trueprice.ua/logo.png',
    servesCuisine: 'Ukrainian, European',
    priceRange: '$$',
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Київ',
        addressCountry: 'UA',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Харків',
        addressCountry: 'UA',
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '11:00',
        closes: '23:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '11:00',
        closes: '23:00',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
