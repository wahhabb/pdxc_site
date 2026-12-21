<!--
  Google Analytics (replaces Site Kit). Loads only on the live domain, so local copies,
  Netlify previews and test sites never count as visits. Turn off by clearing googleTagId
  in src/lib/data/site.js.
-->
<script>
	import { onMount } from 'svelte';
	import { site } from '#lib/data/site.js';

	onMount(() => {
		const host = location.hostname.replace(/^www\./, '');
		if (!site.googleTagId || host !== site.liveHost) return;

		const s = document.createElement('script');
		s.async = true;
		s.src = `https://www.googletagmanager.com/gtag/js?id=${site.googleTagId}`;
		document.head.appendChild(s);

		const w = /** @type {any} */ (window);
		w.dataLayer = w.dataLayer || [];
		w.gtag = function () {
			w.dataLayer.push(arguments);
		};
		w.gtag('js', new Date());
		w.gtag('config', site.googleTagId);
	});
</script>
