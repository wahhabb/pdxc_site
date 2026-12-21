<!--
  Photo grid; each photo opens larger in a lightbox (replaces Responsive Lightbox & Gallery).
  variant="grid" (home page): 4 equal columns. variant="listing" (Available Homes): 3 columns,
  photos cropped to the tallest in each row, with captions over the bottom of each photo,
  like the WordPress gallery block.
  The lightbox is a native <dialog>: Escape closes it, focus stays inside while it's open and
  returns to the photo that opened it, and the arrow keys move between photos.
-->
<script>
	import { picture } from '#lib/images.js';

	/** @type {{ images: { image: string, alt: string, caption?: string, captionHtml?: string }[], label?: string, variant?: 'grid' | 'listing' }} */
	let { images, label = 'Photo gallery', variant = 'grid' } = $props();

	/** Caption text without Markdown marks, for the enlarged view @param {string} t */
	const plain = (t) => t.replace(/[*_]/g, '');

	/** @type {HTMLDialogElement | undefined} */ let dialog = $state();
	let index = $state(0);
	const currentImage = $derived(images[index]);

	/** @param {number} i */
	function open(i) {
		index = i;
		dialog?.showModal();
	}

	const go = (/** @type {number} */ i) => (index = (i + images.length) % images.length);

	/** @param {KeyboardEvent} e */
	function onKey(e) {
		if (e.key === 'ArrowRight') go(index + 1);
		else if (e.key === 'ArrowLeft') go(index - 1);
	}

	/** Close when the dark area around the photo is clicked. @param {MouseEvent} e */
	function onBackdrop(e) {
		if (e.target === dialog) dialog?.close();
	}
</script>

<ul class="gallery {variant}" aria-label={label}>
	{#each images as img, i (img.image)}
		<li>
			<button type="button" onclick={() => open(i)}>
				<enhanced:img
					src={picture(img.image)}
					alt={img.alt}
					sizes={variant === 'listing'
						? '(min-width: 1196px) 272px, (min-width: 922px) 25vw, 50vw'
						: '(min-width: 1196px) 271px, (min-width: 545px) 25vw, 50vw'}
					loading="lazy"
				/>
				{#if img.captionHtml}
					<span class="caption">{@html img.captionHtml}</span>
				{/if}
				<span class="visually-hidden">(opens larger)</span>
			</button>
		</li>
	{/each}
</ul>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
<dialog
	bind:this={dialog}
	class="lightbox"
	aria-label="Photo {index + 1} of {images.length}"
	onkeydown={onKey}
	onclick={onBackdrop}
>
	{#if currentImage}
		<figure>
			{#key index}
				<enhanced:img
					src={picture(currentImage.image)}
					alt={currentImage.alt}
					sizes="90vw"
					class="large"
				/>
			{/key}
			<figcaption>
				{currentImage.caption ? plain(currentImage.caption) : currentImage.alt}
				<span class="count">{index + 1} / {images.length}</span>
			</figcaption>
		</figure>
	{/if}
	<button type="button" class="lb-btn lb-close" onclick={() => dialog?.close()}>
		<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
		<span class="visually-hidden">Close</span>
	</button>
	<button type="button" class="lb-btn lb-prev" onclick={() => go(index - 1)}>
		<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>
		<span class="visually-hidden">Previous photo</span>
	</button>
	<button type="button" class="lb-btn lb-next" onclick={() => go(index + 1)}>
		<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
		<span class="visually-hidden">Next photo</span>
	</button>
</dialog>

<style>
	.gallery {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 24px;
		list-style: none;
		margin: 46px 0 0;
		padding: 0;
	}

	.gallery button {
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		cursor: zoom-in;
	}

	.gallery :global(img) {
		width: 100%;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		transition: opacity 0.2s;
	}

	.gallery button:hover :global(img) {
		opacity: 0.85;
	}

	/* 4 columns on computers and tablets, 2 on phones (as on the current site) */
	@media (max-width: 544.98px) {
		.gallery {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	/* Listing gallery: 3 columns; each row as tall as its tallest photo, the others cropped */
	.listing {
		grid-template-columns: repeat(3, 1fr);
		margin: 0 0 23px;
	}

	.listing li,
	.listing button,
	.listing :global(picture) {
		position: relative;
		height: 100%;
	}

	.listing :global(img) {
		height: 100%;
		aspect-ratio: auto;
	}

	/* A photo left alone on the last row fills the row (the floor plan) */
	.listing li:last-child:nth-child(3n + 1) {
		grid-column: 1 / -1;
	}

	.caption {
		position: absolute;
		inset: auto 0 0;
		max-height: 100%;
		padding: 24px 8px 9px;
		background: linear-gradient(0deg, rgb(0 0 0 / 0.7), rgb(0 0 0 / 0.3) 70%, transparent);
		color: #fff;
		font-family: var(--f-body);
		font-size: 13px;
		line-height: 1.6;
		text-align: center;
	}

	.caption :global(p) {
		margin: 0;
	}

	@media (max-width: 544.98px) {
		.listing {
			grid-template-columns: repeat(2, 1fr);
		}
		.listing li:last-child:nth-child(3n + 1) {
			grid-column: auto;
		}
		.listing li:last-child:nth-child(odd) {
			grid-column: 1 / -1;
		}
	}

	.lightbox {
		width: 100vw;
		height: 100vh;
		max-width: none;
		max-height: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: rgb(10 14 14 / 0.94);
		color: #fff;
	}

	.lightbox::backdrop {
		background: transparent;
	}

	.lightbox[open] {
		display: grid;
		place-items: center;
		animation: fade 0.2s ease;
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
	}

	figure {
		margin: 0;
		padding: 4rem 4.5rem 1rem;
		text-align: center;
		pointer-events: none;
	}

	figure :global(img.large) {
		width: auto;
		height: auto;
		max-width: min(100%, 1400px);
		max-height: calc(100vh - 9rem);
		/* Some current photos are small (300px wide); show them at least at a usable size */
		min-width: min(60vw, 600px);
		object-fit: contain;
		margin-inline: auto;
		pointer-events: auto;
	}

	figcaption {
		margin-top: 0.75rem;
		font-size: 1rem;
		color: #e1e1e1;
	}

	.count {
		display: block;
		font-size: 0.85rem;
		color: #b9bfbf;
	}

	.lb-btn {
		position: absolute;
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		border: 0;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.12);
		color: #fff;
		cursor: pointer;
	}

	.lb-btn:hover {
		background: rgb(255 255 255 / 0.25);
	}

	.lb-btn svg {
		width: 24px;
		height: 24px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}

	.lb-close {
		top: 1rem;
		right: 1rem;
	}

	.lb-prev,
	.lb-next {
		top: 50%;
		margin-top: -26px;
	}

	.lb-prev {
		left: 0.75rem;
	}

	.lb-next {
		right: 0.75rem;
	}

	@media (max-width: 600px) {
		figure {
			padding: 4rem 0.5rem 1rem;
		}
		figure :global(img.large) {
			min-width: 100%;
		}
		.lb-prev,
		.lb-next {
			top: auto;
			bottom: 1rem;
			margin: 0;
		}
	}
</style>
