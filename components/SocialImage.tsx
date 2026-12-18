import Head from 'next/head'

// Default share image for link previews (WhatsApp, LinkedIn, Facebook). _app.tsx renders it on every
// /blog, /courses and /other page; a page that sets its own image renders <SocialImage> (or tags with the
// same keys) and replaces it, because next/head keeps only the last tag for each key.
export const DEFAULT_SOCIAL_IMAGE = {
  url: 'https://images.strivemath.com/images/social/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'Strive: math and coding classes kids love',
}

interface SocialImageProps {
  url: string
  width?: number
  height?: number
  alt?: string
}

export default function SocialImage({ url, width, height, alt }: SocialImageProps) {
  return (
    <Head>
      <meta property="og:image" content={url} key="og:image" />
      {width && <meta property="og:image:width" content={String(width)} key="og:image:width" />}
      {height && <meta property="og:image:height" content={String(height)} key="og:image:height" />}
      {alt && <meta property="og:image:alt" content={alt} key="og:image:alt" />}
    </Head>
  )
}
