<!-- Clickable announcement banner (e.g. a home for sale). Turn on/off in src/lib/data/site.js. -->
<script>
	import { banner } from '#lib/data/site.js';
	import { picture } from '#lib/images.js';
	import { resolveHref } from '#lib/links.js';
</script>

{#if banner.show}
	<a class="banner" href={resolveHref(banner.href)} aria-label={banner.alt}>
		<enhanced:img src={picture(banner.image)} alt="" sizes="100vw" fetchpriority="high" />
	</a>
{/if}

<style>
	.banner {
		display: block;
	}

	.banner :global(img) {
		width: 100%;
		height: auto;
	}
</style>
