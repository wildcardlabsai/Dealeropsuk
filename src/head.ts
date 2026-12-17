import { defaultOgImage, siteName, siteUrl } from './config/site'
import type { RouteDef } from './routes'

export type HeadData = {
  title: string
  description: string
  canonical: string
  image: string
  ogType: string
  noindex: boolean
  jsonLd: Record<string, unknown>[]
}

export function headFor(route: RouteDef): HeadData {
  const isHome = route.path === '/'
  const notFound = route.path === '/404'
  const crumbs = route.crumbs?.length
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [{ name: 'Home', path: '/' }, ...route.crumbs].map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: `${siteUrl}${c.path === '/' ? '' : c.path}`,
          })),
        },
      ]
    : []
  return {
    title: isHome ? route.title : `${route.title} | ${siteName}`,
    description: route.description,
    canonical: `${siteUrl}${route.path === '/' ? '/' : route.path}`,
    image: `${siteUrl}${route.image ?? defaultOgImage}`,
    ogType: route.ogType ?? 'website',
    noindex: notFound,
    jsonLd: [...(route.jsonLd ?? []), ...crumbs],
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Static head markup for prerendered HTML. */
export function headHtml(h: HeadData) {
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${h.canonical}" />`,
    `<meta property="og:site_name" content="${siteName}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:type" content="${h.ogType}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${h.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${h.image}" />`,
    ...h.jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ]
  return tags.join('\n    ')
}

/** Keep the document head in step during client-side navigation. */
export function applyHead(h: HeadData) {
  document.title = h.title
  const set = (selector: string, attr: string, value: string, create: () => HTMLElement) => {
    let el = document.head.querySelector<HTMLElement>(selector)
    if (!el) {
      el = create()
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }
  const meta = (key: 'name' | 'property', k: string, v: string) =>
    set(`meta[${key}="${k}"]`, 'content', v, () => {
      const m = document.createElement('meta')
      m.setAttribute(key, k)
      return m
    })
  meta('name', 'description', h.description)
  meta('property', 'og:type', h.ogType)
  meta('property', 'og:title', h.title)
  meta('property', 'og:description', h.description)
  meta('property', 'og:url', h.canonical)
  meta('property', 'og:image', h.image)
  meta('name', 'twitter:title', h.title)
  meta('name', 'twitter:description', h.description)
  meta('name', 'twitter:image', h.image)
  document.head.querySelector('meta[name="robots"]')?.remove()
  if (h.noindex) meta('name', 'robots', 'noindex')
  set('link[rel="canonical"]', 'href', h.canonical, () => {
    const l = document.createElement('link')
    l.rel = 'canonical'
    return l
  })
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove())
  for (const d of h.jsonLd) {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.textContent = JSON.stringify(d)
    document.head.appendChild(s)
  }
}
