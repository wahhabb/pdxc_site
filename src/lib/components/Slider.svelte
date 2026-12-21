<!--
  Rotating photo slideshow (replaces Soliloquy).
  Accessibility: a Pause/Play button (required for anything that moves on its own),
  previous/next arrows, numbered dots, pauses while the pointer or keyboard
  focus is on it, and doesn't auto-rotate at all for visitors who ask their device to
  reduce motion.
-->
<script>
	import { onMount } from 'svelte';
	import { picture } from '#lib/images.js';

	/** @type {{ slides: { image: string, alt: string }[], interval?: number, label?: string }} */
	let { slides, interval = 5000, label = 'Photos of community life' } = $props();

	let index = $state(0);
	let playing = $state(true); // the visitor's choice (Pause/Play button)
	let hovering = $state(false);
	let focused = $state(false);
	let reducedMotion = $state(false);

	const running = $derived(playing && !hovering && !focused && !reducedMotion);

	onMount(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		if (reducedMotion) playing = false;
		const onChange = () => (reducedMotion = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	$effect(() => {
		if (!running) return;
		const t = setInterval(() => (index = (index + 1) % slides.length), interval);
		return () => clearInterval(t);
	});

	const go = (/** @type {number} */ i) => (index = (i + slides.length) % slides.length);

	/** @param {FocusEvent} e */
	function onFocusOut(e) {
		const el = /** @type {HTMLElement} */ (e.currentTarget);
		if (!el.contains(/** @type {Node | null} */ (e.relatedTarget))) focused = false;
	}
</script>

<!-- Pausing on hover/focus is an extra convenience; the Pause button is the main control. -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	class="slider"
	aria-roledescription="carousel"
	aria-label={label}
	onmouseenter={() => (hovering = true)}
	onmouseleave={() => (hovering = false)}
	onfocusin={() => (focused = true)}
	onfocusout={onFocusOut}
>
	<div class="viewport" aria-live={running ? 'off' : 'polite'}>
		{#each slides as slide, i (slide.image)}
			<div
				class="slide"
				class:active={i === index}
				role="group"
				aria-roledescription="slide"
				aria-label="{i + 1} of {slides.length}"
				aria-hidden={i !== index}
			>
				<enhanced:img
					src={picture(slide.image)}
					alt={slide.alt}
					sizes="(min-width: 1196px) 1156px, 100vw"
					loading={i === 0 ? 'eager' : 'lazy'}
					fetchpriority={i === 0 ? 'high' : undefined}
				/>
			</div>
		{/each}

		<button type="button" class="arrow prev" onclick={() => go(index - 1)}>
			<svg viewBox="0 0 8 14" aria-hidden="true"><path d="M7 1L1 7l6 6" /></svg>
			<span class="visually-hidden">Previous photo</span>
		</button>
		<button type="button" class="arrow next" onclick={() => go(index + 1)}>
			<svg viewBox="0 0 8 14" aria-hidden="true"><path d="M1 1l6 6-6 6" /></svg>
			<span class="visually-hidden">Next photo</span>
		</button>
	</div>

	<div class="controls">
		<button type="button" class="pause" onclick={() => (playing = !playing)}>
			{#if playing && !reducedMotion}
				<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" /></svg>
				Pause
			{:else}
				<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>
				Play
			{/if}
		</button>
		<div class="dots">
			{#each slides as _, i (i)}
				<button
					type="button"
					class="dot"
					aria-current={i === index ? 'true' : undefined}
					onclick={() => go(i)}
				>
					<span class="visually-hidden">Show photo {i + 1}</span>
				</button>
			{/each}
		</div>
	</div>
</section>

<style>
	.slider {
		margin-block: 0 23px;
	}

	.viewport {
		position: relative;
		aspect-ratio: 960 / 500;
		overflow: hidden;
		background: #e9eceb;
	}

	.slide {
		position: absolute;
		inset: 0;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.8s ease,
			visibility 0.8s;
	}

	.slide.active {
		opacity: 1;
		visibility: visible;
	}

	.slide :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.arrow {
		position: absolute;
		top: 50%;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-top: -22px;
		border: 0;
		background: rgb(0 0 0 / 0.55);
		color: #fff;
		cursor: pointer;
	}

	.arrow:hover {
		background: rgb(0 0 0 / 0.8);
	}

	.arrow svg {
		width: 10px;
		height: 16px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}

	.prev {
		left: 0.75rem;
	}

	.next {
		right: 0.75rem;
	}

	.controls {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1.25rem;
		margin-top: 0.75rem;
	}

	.pause {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 0.9rem;
		border: 1px solid var(--c-border);
		border-radius: 2px;
		background: #fff;
		font: inherit;
		font-size: 0.9rem;
		color: var(--c-text);
		cursor: pointer;
	}

	.pause svg {
		width: 11px;
		height: 11px;
		fill: currentColor;
	}

	.dots {
		display: flex;
		gap: 0.15rem;
	}

	.dot {
		width: 32px;
		height: 44px;
		border: 0;
		background: none;
		cursor: pointer;
		position: relative;
	}

	.dot::after {
		content: '';
		position: absolute;
		inset: 50% auto auto 50%;
		width: 12px;
		height: 12px;
		margin: -6px 0 0 -6px;
		border-radius: 50%;
		border: 2px solid var(--c-text-muted);
	}

	.dot[aria-current='true']::after {
		background: var(--c-text-muted);
	}
</style>
