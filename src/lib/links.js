import { site } from '#lib/data/site.js';
import { pageSlugs } from '#lib/content.js';

// Pages that exist in this new site. Everything else still lives on the WordPress site.
const built = new Set(['/', ...pageSlugs.map((s) => '/' + s)]);

/**
 * Turn a site path into a working link.
 * During the migration, paths for pages that haven't been rebuilt yet point to the live
 * WordPress site. Once a page's Markdown file exists, its links switch over automatically.
 * @param {string} href
 */
export function resolveHref(href) {
	if (!href.startsWith('/')) return href; // already a full URL (Facebook, YouTube, ...)
	const path = href.split(/[?#]/)[0];
	return built.has(path) ? href : site.url + href;
}
