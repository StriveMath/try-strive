// Blog post authors, used in each post's BlogPosting JSON-LD (structured data only, never shown on the page).
// Set `author` in a post's frontmatter to one of these keys; posts without it are by Pulkit.
// Pulkit's @id is shared with the `founder` of the organisation block (components/OrganizationSchema.tsx),
// so search engines see the post author and the company founder as the same person.

export const PULKIT_ID = 'https://www.strivemath.com/about#pulkit-agarwal'

export const AUTHORS = {
  'pulkit-agarwal': {
    '@type': 'Person',
    '@id': PULKIT_ID,
    name: 'Pulkit Agarwal',
    jobTitle: 'Founder & CEO',
    url: 'https://www.strivemath.com/about',
    sameAs: [
      'https://www.linkedin.com/in/agarwalpulkit',
      'https://www.ycombinator.com/founders/731765-pulkit-agarwal',
    ],
  },
  // Co-founder and CTO when he wrote his posts (seed-round, which-programming-language-...).
  'tamir-shklaz': {
    '@type': 'Person',
    name: 'Tamir Shklaz',
    jobTitle: 'Co-founder & CTO',
    sameAs: ['https://www.linkedin.com/in/tamir-shklaz/'],
  },
} as const

export type AuthorKey = keyof typeof AUTHORS
export const DEFAULT_AUTHOR: AuthorKey = 'pulkit-agarwal'
