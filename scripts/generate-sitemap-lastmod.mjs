// Writes content/sitemap-lastmod.json: the last content change of every /courses and /other page and
// every careers role, taken from git history. pages/sitemap-content.xml.tsx reads it for <lastmod>.
//
// Run it (npm run sitemap:lastmod) and commit the JSON whenever you change one of those pages.
// The dates are committed instead of read at build time because Vercel builds from a shallow clone,
// where git log would return wrong dates. Blog posts are not in here: their lastmod comes from
// frontmatter (updatedDate || date).
//
// A page's date is the latest of: its own file, and any content component it imports from
// @/components (one level deep). Shared site chrome and schema helpers are ignored, so a nav or
// footer change doesn't mark every page as changed. Files with uncommitted changes count as today,
// so a page edit and its new date can go in the same commit.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const OUT = path.join(ROOT, 'content', 'sitemap-lastmod.json')

const IGNORED_COMPONENTS = new Set([
  'components/Nav.tsx',
  'components/Footer.tsx',
  'components/BreadcrumbSchema.tsx',
  'components/OrganizationSchema.tsx',
  'components/SocialImage.tsx',
  'components/FaqSection.tsx',
  'components/blog/YouTubeEmbed.tsx',
  'components/blog/CodeEmbed.tsx',
])

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
}

const dirty = new Set(
  git(['status', '--porcelain'])
    .split('\n')
    .filter(Boolean)
    .map(line => line.slice(3).replace(/^"|"$/g, '')),
)

// Latest change across a set of files: today if any has uncommitted changes, else the last commit touching any.
function lastChange(files) {
  if (files.some(f => dirty.has(f))) return new Date().toISOString()
  const date = git(['log', '-1', '--format=%cI', '--', ...files])
  if (!date) throw new Error(`No git history for ${files.join(', ')}`)
  return new Date(date).toISOString()
}

function contentComponents(pageFile) {
  const src = fs.readFileSync(path.join(ROOT, pageFile), 'utf8')
  const imports = [...src.matchAll(/from '@\/(components\/[^']+)'/g)].map(m => m[1])
  return imports
    .map(p => ['.tsx', '.ts'].map(ext => p + ext).find(f => fs.existsSync(path.join(ROOT, f))))
    .filter(f => f && !IGNORED_COMPONENTS.has(f))
}

// Static page files under pages/courses and pages/other (dynamic [slug] routes are handled below)
function pageFiles(dir) {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(entry => {
    const rel = `${dir}/${entry.name}`
    if (entry.isDirectory()) return pageFiles(rel)
    if (!entry.name.endsWith('.tsx') || entry.name.startsWith('[')) return []
    return [rel]
  })
}

function urlFor(pageFile) {
  const url = pageFile.replace(/^pages/, '').replace(/\.tsx$/, '').replace(/\/index$/, '')
  return url || '/'
}

const lastmod = {}

for (const file of [...pageFiles('pages/courses'), ...pageFiles('pages/other')]) {
  lastmod[urlFor(file)] = lastChange([file, ...contentComponents(file)])
}

// Careers roles: the role's own MDX file. The /other/careers landing page also changes when any role does.
const rolesDir = 'content/careers'
const roleFiles = fs.readdirSync(path.join(ROOT, rolesDir))
  .filter(f => /\.mdx?$/.test(f))
  .map(f => `${rolesDir}/${f}`)
for (const file of roleFiles) {
  lastmod[`/other/careers/${path.basename(file).replace(/\.mdx?$/, '')}`] = lastChange([file])
}
const careersIndex = 'pages/other/careers/index.tsx'
lastmod['/other/careers'] = lastChange([careersIndex, ...contentComponents(careersIndex), ...roleFiles])

const sorted = Object.fromEntries(Object.entries(lastmod).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n')
console.log(`Wrote ${Object.keys(sorted).length} dates to ${path.relative(ROOT, OUT)}`)
