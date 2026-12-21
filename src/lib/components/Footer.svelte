<script>
	import { nav } from '#lib/data/nav.js';
	import { site } from '#lib/data/site.js';
	import { resolveHref } from '#lib/links.js';

	const year = new Date().getFullYear();
	// Top-level items without their own page (dropdown headings) link to their first page.
	const links = nav.map((item) => ({
		label: item.label,
		href: resolveHref(item.href ?? item.children?.[0]?.href ?? '/')
	}));
	const { street, city, region, postalCode } = site.address;
</script>

<footer class="site-footer">
	<nav class="footer-nav" aria-label="Footer">
		<ul class="container">
			{#each links as link (link.label)}
				<li><a href={link.href}>{link.label}</a></li>
			{/each}
		</ul>
	</nav>

	<div class="tagline-band">
		<p class="tagline">Come Home to Community.</p>
	</div>

	<div class="bottom">
		<div class="container bottom-grid">
			<p class="copyright">© {site.foundedYear}–{year} {site.name}</p>
			<address>
				{site.name.toUpperCase()} | {street} | {city}, {region}
				{postalCode}
			</address>
			<a class="social" href={site.facebook}>
				<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
					<path
						fill="currentColor"
						d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"
					/>
				</svg>
				Facebook
			</a>
		</div>
	</div>
</footer>

<style>
	/* Sizes and spacing measured from the current Astra footer */
	.footer-nav {
		padding-block: 20px;
		background: var(--c-footer-menu-bg);
	}

	/* The menu sits centered in the left half of the footer, as on the current site */
	.footer-nav ul {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		min-height: 60px;
		list-style: none;
		margin: 0 auto;
	}

	.footer-nav li:first-child {
		margin-left: 0;
	}

	@media (min-width: 922px) {
		.footer-nav ul {
			padding-right: calc(50% + var(--gutter) / 2);
		}
	}

	.footer-nav a {
		display: block;
		padding: 0 7px 0 24px;
		font-size: 14px;
		line-height: 2.6;
		/* The theme's footer links are almost-white on light gray and nearly invisible;
		   they're dark here so they can actually be read. */
		color: var(--c-text);
		text-decoration: none;
	}

	.footer-nav li:first-child a {
		padding-left: 0;
	}

	.footer-nav a:hover {
		text-decoration: underline;
	}

	.tagline-band {
		background: var(--c-footer);
		padding: 60px;
	}

	.tagline {
		max-width: var(--content-width);
		margin: 0 auto;
		padding: 0;
		font-family: var(--f-heading);
		font-size: 32px;
		line-height: 1.3;
		color: #fff;
	}

	.bottom {
		background: var(--c-header);
		border-top: 1px solid rgb(255 255 255 / 0.1);
		font-size: 16px;
	}

	.bottom-grid {
		display: grid;
		grid-template-columns: 264fr 609fr 184fr;
		align-items: center;
		gap: 1rem 49px;
		min-height: 140px;
		padding-block: 30px;
	}

	.bottom p,
	.bottom address {
		margin: 0;
		font-style: normal;
		line-height: 2.3;
	}

	.copyright {
		color: rgb(255 255 255 / 0.64);
	}

	address {
		text-align: center;
		color: #999999;
	}

	.social {
		justify-self: center;
		display: inline-flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 0.1rem 0.5rem;
		font-size: var(--text-size);
		line-height: 1.3;
		color: #fff;
		text-decoration: none;
	}

	.social:hover {
		color: var(--c-menu-accent);
	}

	/* Tablets */
	@media (max-width: 921.98px) {
		.footer-nav ul {
			justify-content: center;
		}
		.footer-nav a {
			font-size: 21.4px;
			padding: 0 12px;
		}
		.tagline-band {
			padding: 64px 32px 24px;
		}
		.tagline {
			font-size: 36px;
			text-align: center;
		}
		.bottom-grid {
			gap: 1rem 24px;
			padding-block: 32px;
			min-height: 144px;
		}
	}

	/* Phones: everything stacked and centered */
	@media (max-width: 544.98px) {
		.footer-nav ul {
			flex-direction: column;
		}
		.tagline-band {
			padding: 48px 24px 24px;
		}
		.tagline {
			font-size: 32px;
		}
		.bottom-grid {
			grid-template-columns: 1fr;
			text-align: center;
			padding: 24px 48px;
		}
		.social {
			justify-self: center;
		}
	}
</style>
