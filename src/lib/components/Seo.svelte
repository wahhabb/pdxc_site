<!--
  Search-engine and link-preview tags for every page (replaces All in One SEO):
  page title, description, canonical URL, Open Graph (Facebook, texts, email previews),
  Twitter/X card, and structured data describing PDX Commons for Google.
-->
<script>
	import { page } from '$app/state';
	import { site } from '#lib/data/site.js';
	import { imageUrl } from '#lib/images.js';

	/** @type {{ title?: string, description: string, image?: string, type?: string }} */
	let { title, description, image = site.shareImage, type = 'website' } = $props();

	const fullTitle = $derived(title ? `${title} - ${site.name}` : `${site.name} - ${site.tagline}`);
	const canonical = $derived(site.url + (page.url.pathname === '/' ? '' : page.url.pathname));
	const ogImage = $derived(site.url + imageUrl(image));
	const isHome = $derived(page.url.pathname === '/');

	const orgData = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: site.name,
		url: site.url,
		description: 'A 55+ cohousing community in Portland, Oregon.',
		sameAs: [site.facebook],
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.address.street,
			addressLocality: site.address.city,
			addressRegion: site.address.region,
			postalCode: site.address.postalCode,
			addressCountry: 'US'
		}
	};
	const jsonLd = `<script type="application/ld+json">${JSON.stringify(orgData)}</` + 'script>';
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta name="twitter:card" content="summary_large_image" />

	{#if isHome}
		{@html jsonLd}
	{/if}
</svelte:head>
