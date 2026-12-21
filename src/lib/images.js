// All site photos live in src/lib/images. Content files refer to them by file name
// (e.g. `image: firepit.jpg`). At build time each photo is converted to AVIF and WebP in
// several widths, so phones download small files and large screens get sharp ones.

/** @typedef {import('@sveltejs/enhanced-img').Picture} Picture */

/** @type {Record<string, Picture>} */
const pictures = import.meta.glob('/src/lib/images/*.{jpg,jpeg,png,webp}', {
	eager: true,
	import: 'default',
	query: { enhanced: true, w: '2400;1600;1200;800;400' }
});

/** @type {Record<string, string>} plain JPEG/PNG URLs, for share previews (Open Graph) */
const plainUrls = import.meta.glob('/src/lib/images/*.{jpg,jpeg,png,webp}', {
	eager: true,
	import: 'default',
	query: { w: '1200', format: 'jpg' }
});

/**
 * @param {Record<string, any>} map
 * @param {string} name
 */
function lookup(map, name) {
	const hit = map[`/src/lib/images/${name}`];
	if (!hit) throw new Error(`Image not found: src/lib/images/${name}`);
	return hit;
}

/** @param {string} name file name in src/lib/images */
export const picture = (name) => /** @type {Picture} */ (lookup(pictures, name));

/** @param {string} name file name in src/lib/images */
export const imageUrl = (name) => /** @type {string} */ (lookup(plainUrls, name));
