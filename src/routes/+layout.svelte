<script>
	// Self-hosted fonts (no Google Fonts request, works offline, no Adobe account needed)
	import '@fontsource/lato/300.css';
	import '@fontsource/lato/400.css';
	import '@fontsource/lato/700.css';
	import '@fontsource/assistant/400.css';
	import '@fontsource/assistant/600.css';
	import '@fontsource/assistant/700.css';
	import '@fontsource/merriweather/400.css';
	import '#lib/styles/global.css';

	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import ScrollTop from '#lib/components/ScrollTop.svelte';
	import Analytics from '#lib/components/Analytics.svelte';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();

	let mobileMenuOpen = $state(false);
</script>

<a class="skip-link" href="#main-content">Skip to main content</a>

<Header bind:mobileOpen={mobileMenuOpen} />

<!-- While the phone menu is open, the rest of the page can't be reached by keyboard or screen reader -->
<div class="page" inert={mobileMenuOpen}>
	<main id="main-content" tabindex="-1">
		{@render children()}
	</main>
	<Footer />
</div>

<ScrollTop />
<Analytics />

<style>
	.skip-link {
		position: absolute;
		left: 1rem;
		top: -100px;
		z-index: 100;
		padding: 0.75rem 1.25rem;
		background: #fff;
		color: var(--c-text);
		font-weight: 700;
		border-radius: 0 0 4px 4px;
	}

	.skip-link:focus {
		top: 0;
	}

	main:focus {
		outline: none;
	}
</style>
