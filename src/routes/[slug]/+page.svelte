<!--
  Template for ordinary pages written in Markdown (src/content/pages/<slug>.md).
  Layouts (set with `layout:` in the page's front matter):
    default   – section sidebar on the left, text on the right (most pages)
    contact   – intro text beside the contact form (Contact)
    wide      – no sidebar, one centered column (FAQs)
    members   – member profiles in two columns, from the `members:` list (Our Members)
    features  – photo + heading tiles in two columns, from `features:` (Amenities)
    documents – document links grouped under labels, from `documentGroups:` (Important Documents)
  Any page can also have `images:` (position: top puts one above the text), `gallery:`
  (photos with captions; place it in the text with a line `::: gallery`) and `videos:`
  (YouTube ids).
-->
<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import SectionNav from '#lib/components/SectionNav.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';
	import TextOverlay from '#lib/components/TextOverlay.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import { picture } from '#lib/images.js';
	import { resolveHref } from '#lib/links.js';

	/** @typedef {Record<string, any>} Item */

	let { data } = $props();
	const layout = $derived(data.layout ?? 'default');
	const topImages = $derived(
		(data.images ?? []).filter((/** @type {Item} */ i) => i.position === 'top')
	);
	const bottomImages = $derived(
		(data.images ?? []).filter((/** @type {Item} */ i) => i.position !== 'top')
	);
	const slug = (/** @type {string} */ t) =>
		t
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '');
	const column = (/** @type {number} */ n) =>
		data.members.filter((/** @type {Item} */ m) => (m.column ?? 1) === n);

	/** Internal links in page text go through resolveHref, like the menu. @param {string} html */
	const links = (html) =>
		html.replace(/href="(\/[^"]*)"/g, (_, href) => `href="${resolveHref(href)}"`);
</script>

<Seo title={data.metaTitle ?? data.title} description={data.description} image={data.hero} />

{#snippet images(/** @type {Item[]} */ list)}
	{#each list as img (img.image)}
		<figure
			class="content-image"
			class:left={img.align === 'left'}
			style:max-width={img.width ? `${img.width}px` : undefined}
		>
			<div class="picture-wrap" class:has-text={img.textLayer}>
				<enhanced:img
					src={picture(img.image)}
					alt={img.alt}
					draggable={img.textLayer ? 'false' : undefined}
					sizes={img.width
						? `(min-width: ${img.width}px) ${img.width}px, 100vw`
						: '(min-width: 1196px) 865px, 100vw'}
					loading={img.position === 'top' ? undefined : 'lazy'}
				/>
				{#if img.textLayer}<TextOverlay layer={img.textLayer} />{/if}
			</div>
			{#if img.caption}<figcaption>{img.caption}</figcaption>{/if}
			{#if img.transcriptHtml}
				<!-- Full text of the picture, for screen readers (not shown on screen) -->
				<div class="visually-hidden">{@html img.transcriptHtml}</div>
			{/if}
			{#if img.pdf}
				<p class="pdf-link"><a href={img.pdf}>{img.pdfLabel ?? 'Open as a PDF'}</a> (PDF)</p>
			{/if}
		</figure>
	{/each}
{/snippet}

{#snippet member(/** @type {Item} */ m)}
	<section class="member" aria-labelledby={slug(m.name)}>
		<h2 id={slug(m.name)}>{m.name}</h2>
		<div class="photos" class:pair={m.photos.length > 1} class:right={m.photoSide === 'right'}>
			{#each m.photos as photo (photo)}
				<enhanced:img src={picture(photo)} alt="" sizes="149px" loading="lazy" />
			{/each}
		</div>
		{@html m.bioHtml}
	</section>
{/snippet}

{#if data.hero}
	<PageHero image={data.hero} alt={data.heroAlt} />
{/if}

{#if layout === 'contact'}
	<div class="container contact-layout">
		<div class="intro">
			<h1>{data.heading ?? data.title}</h1>
			{@html links(data.html)}
		</div>
		<div>
			<h2 class="visually-hidden">Contact form</h2>
			<ContactForm />
		</div>
	</div>
{:else if layout === 'wide'}
	<!-- No sidebar: one centered column (FAQs) -->
	<article class="container wide">
		<h1>{data.title}</h1>
		{#if data.introHtml}<div class="prose">{@html links(data.introHtml)}</div>{/if}
		<div class="prose faq">{@html links(data.html)}</div>
	</article>
{:else}
	<div class="container with-sidebar">
		<aside class="sidebar">
			<SectionNav />
		</aside>

		<article class="content" class:members-page={layout === 'members'}>
			<h1 class:visually-hidden={data.hideTitle}>{data.title}</h1>
			{#if data.subtitle}
				<p class="subtitle">{data.subtitle}</p>
			{/if}

			{@render images(topImages)}

			<div class="prose">
				{@html links(data.html)}
			</div>

			{#if layout === 'members'}
				<div class="members">
					<div>
						{#each column(1) as m (m.name)}{@render member(m)}{/each}
					</div>
					<div>
						{#each column(2) as m (m.name)}{@render member(m)}{/each}
					</div>
				</div>
			{/if}

			{#if layout === 'features'}
				<div class="features">
					{#each data.features as f (f.title)}
						<section>
							<enhanced:img
								src={picture(f.image)}
								alt={f.alt}
								sizes="(min-width: 1196px) 420px, (min-width: 782px) 50vw, 100vw"
								loading="lazy"
							/>
							<h2>{f.title}</h2>
							<p class="feature-subtitle">{f.subtitle}</p>
							{@html f.textHtml}
						</section>
					{/each}
				</div>
			{/if}

			{#if layout === 'documents'}
				<div class="documents">
					{#each data.documentGroups as group (group.label)}
						<div class="doc-group">
							<h2>{group.label}</h2>
							<ul>
								{#each group.documents as doc (doc.file)}
									<li><a href="/documents/{doc.file}">{doc.title}</a></li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>
			{/if}

			{#if data.gallery.length}
				<Gallery images={data.gallery} variant="listing" label="Photos of the home" />
				{#if data.htmlAfterGallery}
					<div class="prose after-gallery">{@html links(data.htmlAfterGallery)}</div>
				{/if}
			{/if}

			{#each data.videos ?? [] as video (video.youtube)}
				<div class="video">
					<iframe
						src="https://www.youtube-nocookie.com/embed/{video.youtube}"
						title={video.title}
						loading="lazy"
						allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						referrerpolicy="strict-origin-when-cross-origin"
						allowfullscreen
					></iframe>
				</div>
			{/each}

			{@render images(bottomImages)}

			{#if data.map}
				<div class="map">
					<iframe
						title="Map showing PDX Commons at {data.map}"
						src="https://maps.google.com/maps?q={encodeURIComponent(data.map)}&z=15&output=embed"
						loading="lazy"
						referrerpolicy="no-referrer-when-downgrade"
					></iframe>
					<p>
						<a
							href="https://www.google.com/maps/search/?api=1&query={encodeURIComponent(data.map)}"
						>
							Open in Google Maps
						</a>
					</p>
				</div>
			{/if}
		</article>
	</div>
{/if}

<style>
	/* Sidebar 20% / content 80%, spacing measured from the WordPress pages */
	.with-sidebar {
		display: grid;
		grid-template-columns: 20% 80%;
		align-items: start;
	}

	/* The sidebar's dividing line runs the full height of the page text, as on the current site */
	.sidebar {
		align-self: stretch;
		margin: 92px 0 57px;
		padding-right: 20px;
		border-right: 1px solid var(--c-border);
	}

	.content {
		min-width: 0;
		margin: 34px 0 92px;
		padding-left: 60px;
	}

	h1 {
		text-align: center;
		margin: 0 0 20px;
	}

	.subtitle {
		margin: 0 0 20px;
		font-family: var(--f-heading);
		font-size: var(--subtitle-size);
		line-height: 1.3;
		letter-spacing: 2.5px;
		text-transform: uppercase;
		text-align: center;
	}

	.content-image {
		margin: 0 auto 23px;
	}

	.content-image :global(img) {
		width: 100%;
	}

	figcaption {
		margin-top: 0.5rem;
		font-size: 0.95rem;
		color: var(--c-text-muted);
		text-align: center;
	}

	.map iframe {
		display: block;
		width: 100%;
		height: 400px;
		border: 0;
	}

	.map p {
		font-size: 1rem;
	}

	.picture-wrap {
		position: relative;
	}

	/* When text is laid over a picture, clicks and drags go to the text, never to the picture */
	.has-text :global(img) {
		pointer-events: none;
		user-select: none;
		-webkit-user-drag: none;
	}

	.pdf-link {
		margin: 0.75rem 0 0;
		font-size: 18px;
		text-align: center;
	}

	/* Section headings in page text look like the theme's small spaced capitals */
	.prose :global(h2),
	.feature-subtitle {
		margin: 0 0 20px;
		font-family: var(--f-heading);
		font-size: var(--subtitle-size);
		font-weight: 400;
		line-height: 1.3;
		letter-spacing: 2.5px;
		text-transform: uppercase;
		text-align: center;
	}

	.prose :global(ul),
	.prose :global(ol) {
		margin: 0 0 23px;
		padding-left: 0;
	}

	.prose :global(.center) {
		text-align: center;
	}

	.content-image.left {
		margin-left: 0;
	}

	/* FAQs: no sidebar, one 910px column */
	.wide {
		max-width: calc(910px + 2 * var(--gutter));
		padding-bottom: 69px;
	}

	.wide h1 {
		margin: 0 0 20px;
		text-align: left;
	}

	.wide .prose :global(h2) {
		text-align: left;
	}

	/* The current FAQ page leaves a blank line after each answer */
	.faq :global(p) {
		margin-bottom: 49px;
	}

	/* YouTube videos, full width at 16:9 */
	.video {
		margin: 0 0 23px;
	}

	.video iframe {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		border: 0;
	}

	/* Our Members: two columns of short profiles in smaller type */
	.members-page h1 {
		text-align: left;
	}

	.members {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24px;
		font-size: 16px;
		line-height: 1.4;
	}

	.member h2 {
		clear: both;
		margin: 24px 0 0;
		font-size: 24px;
		line-height: 1.2;
	}

	.member:first-child h2 {
		margin-top: 0;
	}

	.member :global(p) {
		margin: 0 0 16px;
	}

	@media (max-width: 921.98px) {
		.member h2 {
			font-size: 30.6px;
		}
	}

	.photos {
		float: left;
		margin: 8px 46px 0 0;
	}

	.photos.right {
		float: right;
		margin: 8px 0 0 46px;
	}

	.photos.pair {
		float: none;
		display: flex;
		gap: 46px;
		margin: 8px 0 36px;
	}

	.photos :global(img) {
		width: 149px;
		height: 225px;
		object-fit: cover;
	}

	/* Amenities: photo tiles in two columns */
	.features {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 28px 24px;
	}

	.features :global(img) {
		width: auto;
		max-width: 100%;
	}

	.features h2 {
		margin: 24px 0 0;
		font-size: var(--h1-size);
		font-weight: 300;
		line-height: 1.4;
	}

	.feature-subtitle {
		margin: 24px 0 0;
		text-align: left;
		text-transform: none;
	}

	.features section :global(p:not(.feature-subtitle)) {
		margin: 24px 0 0;
	}

	/* Important Documents: label on the left, links on the right */
	.doc-group {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 24px;
		margin-bottom: 30px;
	}

	.doc-group h2 {
		align-self: start;
		margin: 0;
		font-family: var(--f-body);
		font-size: var(--text-size);
		font-style: italic;
		font-weight: 400;
		line-height: 1.6;
	}

	.doc-group ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.doc-group li + li {
		margin-top: 24px;
	}

	.after-gallery {
		margin-top: 23px;
	}

	/* Contact page: text (1/3) beside the form (2/3), in a 910px column like the current site */
	.contact-layout {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 24px;
		max-width: calc(910px + 2 * var(--gutter));
		padding-block: 33px 28px;
	}

	.contact-layout h1 {
		margin: 0 0 24px;
		text-align: left;
	}

	/* Tablets and phones: one column; the section links move below the page text */
	@media (max-width: 921.98px) {
		.with-sidebar {
			grid-template-columns: 1fr;
		}
		.content {
			margin: 34px 0 46px;
			padding-left: 0;
		}
		.sidebar {
			order: 2;
			margin: 0 0 57px;
			padding-right: 0;
			border-right: 0;
		}
	}

	@media (max-width: 781.98px) {
		.features,
		.members,
		.doc-group {
			grid-template-columns: 1fr;
		}
		.doc-group {
			gap: 12px;
		}
		.contact-layout {
			grid-template-columns: 1fr;
			gap: 45px;
		}
	}
</style>
