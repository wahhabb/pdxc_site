// Reads the Markdown content files at build time and turns them into HTML.
// Runs only during the build (never shipped to visitors' browsers).
import { marked } from 'marked';
import { parse as parseYaml } from 'yaml';
import { error } from '@sveltejs/kit';

const pages = import.meta.glob('/src/content/pages/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});
const home = import.meta.glob('/src/content/home.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

// Selectable text laid over pictures that contain text (e.g. the Vision and Values poster)
const textLayers = import.meta.glob('/src/content/text-layers/*.json', {
	import: 'default',
	eager: true
});

marked.use({ gfm: true });

/**
 * Split "---\nyaml\n---\nmarkdown" into data + body.
 * @param {string} raw
 */
function splitFrontmatter(raw) {
	const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
	if (!m) return { data: {}, body: raw };
	return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

/**
 * Markdown to HTML. Besides normal Markdown, a block written as
 *   ::: center
 *   text
 *   :::
 * is centered on the page.
 * @param {string | undefined} md
 */
export function markdown(md) {
	if (!md) return '';
	const withBlocks = md.replace(
		/^::: *center *\r?\n([\s\S]*?)\r?\n::: *$/gm,
		'<div class="center">\n\n$1\n\n</div>'
	);
	return /** @type {string} */ (marked.parse(withBlocks));
}

/** Pages with a photo gallery mark its place in the text with a line `::: gallery`. */
const GALLERY_MARK = /^::: *gallery *$/m;

/**
 * Plain-text excerpt, used when a page has no description.
 * @param {string} md
 */
function excerpt(md) {
	const text = md
		.replace(/[#*_>`[\]()!-]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
	return text.length > 155 ? text.slice(0, 152).replace(/\s+\S*$/, '') + '…' : text;
}

/** @param {string} slug */
export function getPage(slug) {
	const raw = pages[`/src/content/pages/${slug}.md`];
	if (raw === undefined) error(404, 'Page not found');
	const { data, body } = splitFrontmatter(/** @type {string} */ (raw));
	const [before, after] = body.split(GALLERY_MARK);
	/** @param {Record<string, any>[] | undefined} list @param {string} field */
	const withHtml = (list, field) =>
		(list ?? []).map((item) => ({ ...item, [field + 'Html']: markdown(item[field]) }));
	return {
		slug,
		...data,
		description: data.description || excerpt(body),
		html: markdown(before),
		htmlAfterGallery: markdown(after),
		introHtml: markdown(data.intro),
		gallery: withHtml(data.gallery, 'caption'),
		members: withHtml(data.members, 'bio'),
		features: withHtml(data.features, 'text'),
		// A picture's transcript (e.g. a poster) is Markdown too
		images: (data.images ?? []).map((/** @type {Record<string, any>} */ img) => ({
			...img,
			transcriptHtml: markdown(img.transcript),
			textLayer: img.textLayer ? textLayers[`/src/content/text-layers/${img.textLayer}`] : undefined
		}))
	};
}

export function getHome() {
	const raw = /** @type {string} */ (Object.values(home)[0]);
	const { data } = splitFrontmatter(raw);
	return {
		...data,
		welcomeHtml: markdown(data.welcome),
		whoHtml: markdown(data.who)
	};
}
