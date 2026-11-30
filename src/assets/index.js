// All static assets imported here so Vite processes and hashes them correctly.
// Import from this file anywhere you need an asset path.

export { default as heroPhoto }   from './hero.png'
export { default as aboutPhoto }  from './about.png'
export { default as bgImage }     from './bg_1.jpg'

// System screenshots: src/assets/systems/<slug>-main.webp, <slug>-1.webp, <slug>-2.webp …
// (1600 × 1000, 16:10). Drop files in with that naming and they're picked up automatically.
const systemFiles = import.meta.glob('./systems/*.webp', { eager: true, import: 'default' })

export function systemShots(slug) {
  const pick = suffix => systemFiles[`./systems/${slug}-${suffix}.webp`] ?? null
  const gallery = []
  for (let i = 1; pick(i); i++) gallery.push(pick(i))
  return { image: pick('main'), gallery }
}
export { default as malariaImg }      from './malaria-img.png'
export { default as kijaniImg }       from './work/kijani-galleries.webp'
export { default as bloomImg }        from './work/bloom-beauty.webp'
export { default as cvPdf }       from './cv/Daniel_Gachiri_Mwangi_CV_profile.pdf'
export { default as resumePdf }   from './resume/Daniel_Gachiri_Mwangi_Resume.pdf'
