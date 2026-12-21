import { getPage } from '#lib/server/content.js';
import { pageSlugs } from '#lib/content.js';

// Build one page for every Markdown file in src/content/pages.
export function entries() {
	return pageSlugs.map((slug) => ({ slug }));
}

export function load({ params }) {
	return getPage(params.slug);
}
