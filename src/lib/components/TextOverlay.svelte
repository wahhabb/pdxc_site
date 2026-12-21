<!--
  Invisible, selectable text laid exactly over a picture that contains text (like the Vision and
  Values poster) — the same technique scanned PDFs and the PDF.js viewer use. Visitors can
  select, copy and search the words, and screen readers read them, while the picture keeps its
  original look.

  Each line is placed at its printed position (as a % of the picture) and its font size follows
  the picture's width (cqw units). After the page loads, each line is stretched sideways
  (scaleX) to cover its printed line exactly; that stretch stays correct at any size.
-->
<script>
	import { onMount } from 'svelte';

	/** @type {{ layer: { width: number, height: number, lines: { text: string, box: number[] }[] } }} */
	let { layer } = $props();

	/** @type {HTMLSpanElement[]} */
	const spans = [];

	/** @type {HTMLDivElement | undefined} */ let container = $state();

	function fit() {
		if (!container) return;
		const width = container.clientWidth;
		layer.lines.forEach((line, i) => {
			const span = spans[i];
			if (!span) return;
			span.style.transform = '';
			const natural = span.getBoundingClientRect().width;
			const target = ((line.box[2] - line.box[0]) / layer.width) * width;
			if (natural > 0) span.style.transform = `scaleX(${target / natural})`;
		});
	}

	onMount(() => {
		fit();
		document.fonts?.ready.then(fit);
	});

	const pct = (/** @type {number} */ v, /** @type {number} */ of) => `${(v / of) * 100}%`;
</script>

<div class="text-layer" bind:this={container}>
	{#each layer.lines as line, i (i)}
		{@const [x0, y0, , y1] = line.box}
		<!-- Keep the text tight against the tags: spaces here would become part of the line.
		     The line break at the end makes copied text keep the poster's line breaks. -->
		<!-- prettier-ignore -->
		<span bind:this={spans[i]} style:left={pct(x0, layer.width)} style:top={pct(y0 - 0.15 * (y1 - y0), layer.height)} style:font-size="{((y1 - y0) / layer.width) * 100}cqw">{line.text + '\n'}</span>
	{/each}
</div>

<style>
	.text-layer {
		position: absolute;
		inset: 0;
		container-type: inline-size;
		overflow: hidden;
		line-height: 1.3; /* each line's box also covers the gap below it */
		cursor: text;
	}

	span {
		position: absolute;
		white-space: pre;
		transform-origin: 0 0;
		font-family: Helvetica, Arial, sans-serif;
		color: transparent;
	}

	span::selection {
		color: transparent;
		background: rgb(31 116 153 / 0.35);
	}
</style>
