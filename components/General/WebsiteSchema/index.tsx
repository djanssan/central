import Head from 'next/head'
import { FC } from 'react'

const WebsiteSchema: FC = () => {
  const schemaData = {
    '@context': 'http://schema.org',
    '@type': 'Organization',
    name: process.env.siteTitle,
    url: process.env.siteURL,
    description: process.env.siteDescription,
    sameAs: [process.env.NEXT_PUBLIC_FACEBOOK_URL],
    address: {
      '@type': 'PostalAddress',
      streetAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS,
      addressLocality: process.env.NEXT_PUBLIC_BUSINESS_CITY,
      postalCode: '',
      addressCountry: 'Australia',
    },
  }

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData, null, 2), // `null, 2` for pretty-printing
        }}
      />
    </Head>
  )
}

export default WebsiteSchema
