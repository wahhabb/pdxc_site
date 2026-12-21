<!--
  Wide photo under the header on inner pages (replaces the Astra Hooks header images).
  Shown full width at its natural shape, never cropped — the same as the current site.
-->
<script>
	import { picture } from '#lib/images.js';

	/** @type {{ image: string, alt?: string }} */
	let { image, alt = '' } = $props();
</script>

<div class="hero">
	<enhanced:img src={picture(image)} {alt} sizes="100vw" fetchpriority="high" />
</div>

<style>
	.hero :global(img) {
		width: 100%;
		height: auto;
	}
</style>
