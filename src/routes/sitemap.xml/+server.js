// sitemap.xml for search engines (replaces All in One SEO's sitemap). Built automatically
// from the Markdown pages, so new pages are included without any extra step.
import { site } from '#lib/data/site.js';
import { pageSlugs } from '#lib/content.js';

export const prerender = true;

export function GET() {
	const urls = ['', ...pageSlugs.map((s) => '/' + s)]
		.map((p) => `  <url><loc>${site.url}${p}</loc></url>`)
		.join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
