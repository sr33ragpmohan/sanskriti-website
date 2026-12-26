import type { ImageAsset } from '../lib/images'

/**
 * ALL SITE IMAGERY LIVES HERE.
 *
 * The hero and the About inset (oil lamp) are stock photographs (Unsplash, marked
 * `placeholder`). Every other image is Sanskriti's own, in /public/images/.
 *
 * To add or replace one:
 *   1. Put the file in /public/images/ (WebP, about 1600px on the long side).
 *   2. Point `src` at it, e.g. '/images/gallery/rose-garlands.webp'.
 *   3. Update `alt` and `altMl` (Malayalam).
 * If any gallery image is marked `placeholder: true`, the "visual inspiration"
 * note reappears.
 *
 * Only use photographs Sanskriti owns or has permission to publish — none with
 * another business's watermark.
 *
 * Crops: the hero sits in a tall arch, the About images are portrait, the
 * featured service image is roughly square. `position` fine-tunes the crop.
 */

export const images = {
  hero: {
    src: 'https://images.unsplash.com/photo-1654156577076-e0350ba86cc1',
    alt: 'A bride and groom’s hands joined beside the sacred fire during a Hindu wedding ritual',
    altMl: 'വിവാഹച്ചടങ്ങിൽ അഗ്നിസാക്ഷിയായി കൈകോർത്ത വധൂവരന്മാർ',
    placeholder: true,
    credit: 'https://unsplash.com/photos/a-close-up-of-two-people-holding-hands-lAze38kfdAs',
    position: '46% 50%',
  },
  about: {
    src: '/images/ganesha-welcome.webp',
    alt: 'A golden Ganesha statue with a pink flower garland, beside a decorated brass lamp at a hall entrance',
    altMl: 'ഹാളിന്റെ പ്രവേശന കവാടത്തിൽ പൂമാല ചാർത്തിയ ഗണപതി വിഗ്രഹവും അലങ്കരിച്ച നിലവിളക്കും',
    position: '45% 50%',
  },
  aboutDetail: {
    src: 'https://images.unsplash.com/photo-1775427528127-a66ce3bb2bcb',
    alt: 'A lit brass oil lamp',
    altMl: 'തെളിഞ്ഞു നിൽക്കുന്ന ഓട്ടുവിളക്ക്',
    placeholder: true,
    credit: 'https://unsplash.com/photos/a-brass-oil-lamp-with-two-flames-burning-7tzPYzbCQtM',
    position: '40% 50%',
  },
  featuredService: {
    src: '/images/golden-mandapam.webp',
    alt: 'A golden wedding mandapam with carved pillars and hanging flowers',
    altMl: 'കൊത്തുപണിയുള്ള തൂണുകളും പൂക്കളും കൊണ്ട് അലങ്കരിച്ച സ്വർണ്ണനിറമുള്ള വിവാഹമണ്ഡപം',
    position: '52% 50%',
  },
  cta: {
    // Decorative background — empty alt on purpose.
    src: '/images/floral-stage-evening.webp',
    alt: '',
  },
} satisfies Record<string, ImageAsset>

/**
 * Gallery photographs, no captions. On desktop the masonry fills column by
 * column, so items 1, 3 and 5 form the top row and 2, 4 and 6 the second row.
 * Portrait and landscape photographs are ordered to match the tile shapes in
 * Gallery.tsx: portrait, landscape, landscape, portrait, portrait, landscape.
 */
export const galleryImages: ImageAsset[] = [
  {
    src: '/images/gallery/rose-garlands.webp',
    alt: 'Red rose wedding garlands with white flowers, laid on lotus leaves',
    altMl: 'താമരയിലയിൽ വെച്ചിരിക്കുന്ന ചുവന്ന റോസാപ്പൂ വിവാഹമാലകൾ',
  },
  {
    src: '/images/gallery/krishna-stage.webp',
    alt: 'A wedding stage with a golden Krishna statue, a carved sofa and hanging flowers',
    altMl: 'കൃഷ്ണ വിഗ്രഹവും പൂക്കളും കൊണ്ട് അലങ്കരിച്ച വിവാഹ സ്റ്റേജ്',
  },
  {
    src: '/images/gallery/ganesha-sofa-stage.webp',
    alt: 'A cream and green wedding stage with a Ganesha emblem, a gold and white sofa and pink roses',
    altMl: 'ഗണപതി രൂപവും റോസാപ്പൂക്കളും കൊണ്ട് അലങ്കരിച്ച വിവാഹ സ്റ്റേജ്',
  },
  {
    src: '/images/gallery/golden-mandapam-ganesha.webp',
    alt: 'A golden mandapam with hanging flowers, and a Ganesha statue on a bed of rose petals in front',
    altMl: 'പൂക്കൾ കൊണ്ട് അലങ്കരിച്ച സ്വർണ്ണനിറമുള്ള മണ്ഡപവും മുന്നിൽ ഗണപതി വിഗ്രഹവും',
  },
  {
    src: '/images/gallery/tulsi-garlands.webp',
    alt: 'Green tulsi garlands with red roses on a brass tray',
    altMl: 'ഓട്ടുതാലത്തിൽ ചുവന്ന റോസാപ്പൂക്കൾ ചേർത്ത തുളസിമാലകൾ',
    position: '50% 30%',
  },
  {
    src: '/images/gallery/peacock-stage.webp',
    alt: 'A traditional wedding stage with peacock panels, brass lamps and marigold garlands',
    altMl: 'മയിൽ രൂപങ്ങളും നിലവിളക്കുകളും കൊണ്ട് അലങ്കരിച്ച പരമ്പരാഗത വിവാഹ സ്റ്റേജ്',
  },
]
