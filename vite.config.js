import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// Must come before sveltekit(): turns <enhanced:img> into responsive AVIF/WebP/JPEG at build time.
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Every page is prerendered to plain HTML (src/routes/404 becomes 404.html for Netlify).
			adapter: adapter(),
			prerender: {
				handleHttpError: ({ path, message }) => {
					// Links to pages that are still on the WordPress site point to https://pdxcommons.com,
					// so any other broken internal link is a real error and should stop the build.
					throw new Error(message + ' (' + path + ')');
				}
			}
		})
	]
});
