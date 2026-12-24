/**
 * Resolves photos from src/assets/images by base name, ignoring extension,
 * so `house1-exterior` matches house1-exterior.jpg / .webp / .png.
 * Missing files resolve to undefined and <Photo> renders a placeholder,
 * so the site never breaks while photography is being added.
 */
const modules = import.meta.glob<string>(
  '../assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, query: '?url', import: 'default' },
)

const byName = new Map<string, string>()
for (const [path, url] of Object.entries(modules)) {
  const file = path.split('/').pop() ?? ''
  byName.set(file.replace(/\.[^.]+$/, ''), url)
}

export function resolveImage(name: string): string | undefined {
  return byName.get(name)
}
