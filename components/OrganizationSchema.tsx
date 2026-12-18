import Head from 'next/head'
import { AUTHORS } from '@/components/blog/authors'

export const ORG_ID = 'https://www.strivemath.com/#organization'

// Rendered once for every /blog, /courses and /other page from pages/_app.tsx.
const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': ORG_ID,
  name: 'Strive Math',
  legalName: 'Strive Education Pte. Limited',
  url: 'https://www.strivemath.com/',
  // Served from this repo's public/images at a fixed URL (unlike frontend's hashed /_next/static logo).
  logo: 'https://www.strivemath.com/images/Strive_Logo_-_Blue_-_no_background.png',
  description: 'Strive Math teaches math and coding to children in live, 1-on-1 online classes.',
  // Same Person (and @id) as the default blog post author
  founder: AUTHORS['pulkit-agarwal'],
  address: { '@type': 'PostalAddress', addressCountry: 'SG' },
  areaServed: ['SG', 'AE', 'HK'],
  sameAs: [
    'https://www.linkedin.com/company/strivemath/',
    'https://www.facebook.com/Strivemath',
    'https://www.youtube.com/c/Strivemath',
    'https://strivemath.org/about-us',
    'https://trinket.strivemath.org/about',
  ],
}

export default function OrganizationSchema() {
  return (
    <Head>
      <script
        key="organization-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
      />
    </Head>
  )
}
