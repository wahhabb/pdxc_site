<!-- "Back to top" button that appears after scrolling down (replaces Astra's scroll-to-top). -->
<script>
	let y = $state(0);
	const visible = $derived(y > 600);

	function toTop() {
		const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
		// Move keyboard focus back to the top of the page too
		/** @type {HTMLElement | null} */ (document.querySelector('.site-title'))?.focus({
			preventScroll: true
		});
	}
</script>

<svelte:window bind:scrollY={y} />

<button
	type="button"
	class="scroll-top no-print"
	class:visible
	onclick={toTop}
	tabindex={visible ? 0 : -1}
>
	<svg viewBox="0 0 12 8" width="14" height="10" aria-hidden="true">
		<path d="M1 7l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" />
	</svg>
	<span class="visually-hidden">Back to top</span>
</button>

<style>
	.scroll-top {
		position: fixed;
		right: 1.25rem;
		bottom: 1.25rem;
		z-index: 40;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 0;
		border-radius: 2px;
		background: var(--c-link);
		color: #fff;
		cursor: pointer;
		opacity: 0;
		visibility: hidden;
		transform: translateY(8px);
		transition:
			opacity 0.2s,
			transform 0.2s,
			visibility 0.2s;
	}

	.scroll-top.visible {
		opacity: 1;
		visibility: visible;
		transform: none;
	}

	.scroll-top:hover {
		background: var(--c-link-hover);
	}
</style>
