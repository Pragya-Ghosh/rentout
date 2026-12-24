/**
 * Platform logos live in src/assets/logos and are matched by file name to the
 * platform id in data/bookingPlatforms.ts (agoda.svg, booking.png, ...).
 * A platform without a logo file falls back to a text wordmark.
 */
const modules = import.meta.glob<string>(
  '../assets/logos/*.{svg,png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?url', import: 'default' },
)

const byName = new Map<string, string>()
for (const [path, url] of Object.entries(modules)) {
  const file = path.split('/').pop() ?? ''
  byName.set(file.replace(/\.[^.]+$/, '').toLowerCase(), url)
}

export function resolveLogo(id: string): string | undefined {
  return byName.get(id.toLowerCase())
}