// The list of pages written in Markdown (src/content/pages/<slug>.md).
// Only the file names are read here, so this is safe to use in the browser.
const files = import.meta.glob('/src/content/pages/*.md', { query: '?raw', import: 'default' });

/** @type {string[]} e.g. ['about-pdx', 'contact', ...] */
export const pageSlugs = Object.keys(files).map((p) => p.replace(/^.*\/(.+)\.md$/, '$1'));
