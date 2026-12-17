import Head from 'next/head'

const SITE = 'https://www.strivemath.com'

export type Crumb = { name: string; path: string }

/**
 * Schema.org BreadcrumbList. "Home" is added automatically as the first item.
 * Pass the remaining crumbs in order, ending with the current page.
 */
export default function BreadcrumbSchema({ items }: { items: Crumb[] }) {
  const all = [{ name: 'Home', path: '/' }, ...items]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path}`,
    })),
  }
  return (
    <Head>
      <script
        key="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  )
}
