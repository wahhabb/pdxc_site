<script>
	import Seo from '#lib/components/Seo.svelte';
	import Banner from '#lib/components/Banner.svelte';
	import Slider from '#lib/components/Slider.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import { picture } from '#lib/images.js';

	let { data } = $props();
</script>

<Seo description={data.description} />

<Banner />

<div class="container home">
	<h1>{data.title}</h1>

	<Slider slides={data.slides} />

	<section class="welcome narrow" aria-labelledby="welcome-heading">
		<h2 id="welcome-heading">{data.welcomeHeading}</h2>
		{@html data.welcomeHtml}
		<ul class="links">
			{#each data.links as link (link.href)}
				<li><a href={link.href}>{link.label}</a></li>
			{/each}
		</ul>
	</section>

	<section class="cover" aria-labelledby="cover-heading">
		<enhanced:img
			src={picture(data.cover.image)}
			alt=""
			sizes="(min-width: 1196px) 1156px, 100vw"
			loading="lazy"
		/>
		<div class="cover-text">
			<h2 id="cover-heading">{data.cover.title}</h2>
			<p>{data.cover.subtitle}</p>
		</div>
	</section>

	<section class="who narrow" aria-labelledby="who-heading">
		<!-- A heading for screen readers, styled like the plain text line on the current site -->
		<h2 id="who-heading">{data.whoHeading}</h2>
		{@html data.whoHtml}
	</section>

	<Gallery images={data.gallery} label="Photos of life at PDX Commons" />
</div>

<style>
	/* Spacing and sizes measured from the WordPress home page */
	.home {
		padding-bottom: 46px;
	}

	h1,
	.welcome h2 {
		color: var(--c-heading);
		text-align: center;
	}

	h1 {
		margin: 36px 0 23px;
		font-weight: 700;
	}

	.welcome h2 {
		margin: 0 0 20px;
		padding-top: 15px;
		text-transform: uppercase;
	}

	/* Text is narrower than the photos (926px at most, like the current site) */
	.narrow {
		padding-inline: 115px;
	}

	.links {
		list-style: none;
		padding: 0;
		margin: 0 0 23px;
		text-align: center;
		font-size: 28px;
		font-weight: 700;
	}

	.links li + li {
		margin-top: 23px;
	}

	.links a {
		text-decoration: none;
	}

	.links a:hover {
		text-decoration: underline;
	}

	/* Photo band with large white text over the image (30% darkened, like the theme) */
	.cover {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 430px;
		margin: 46px 0;
		overflow: hidden;
		text-align: center;
	}

	.cover :global(img) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.cover::after {
		content: '';
		position: absolute;
		inset: 0;
		background: rgb(0 0 0 / 0.3);
	}

	.cover-text {
		position: relative;
		z-index: 1;
		padding: 2rem 1rem;
		color: #fff;
	}

	.cover h2 {
		margin: 0;
		font-size: 66px;
		font-weight: 300;
		line-height: 1.4;
		text-transform: uppercase;
		color: #fff;
	}

	.cover p {
		margin: 24px 0 0;
		font-family: var(--f-heading);
		font-size: 36px;
		font-weight: 300;
		line-height: 1.4;
	}

	/* "Who we are" looks like ordinary text, as on the current site */
	.who h2 {
		margin: 0 0 1em;
		font-family: var(--f-body);
		font-size: var(--text-size);
		line-height: 1.6;
		text-transform: uppercase;
	}

	@media (max-width: 921.98px) {
		.narrow {
			padding-inline: 0;
		}
		.cover h2 {
			font-size: 34px;
		}
	}
</style>
