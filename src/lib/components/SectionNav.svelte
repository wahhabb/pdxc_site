<!-- Sidebar listing the other pages in this section (replaces Sidebar Manager + menu widget). -->
<script>
	import { page } from '$app/state';
	import { sectionFor } from '#lib/data/nav.js';
	import { resolveHref } from '#lib/links.js';

	const section = $derived(sectionFor(page.url.pathname));
</script>

{#if section}
	<nav class="section-nav" aria-labelledby="section-nav-title">
		<p class="title" id="section-nav-title">{section.label}</p>
		<ul>
			{#each section.links as link (link.href)}
				<li>
					<a
						href={resolveHref(link.href)}
						aria-current={link.href === page.url.pathname ? 'page' : undefined}
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
{/if}

<style>
	.title {
		margin: 0 0 6px;
		font-family: var(--f-heading);
		font-weight: 300;
		font-size: var(--sidebar-title-size);
		line-height: 1.23;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	a {
		display: block;
		padding: 8px 0;
		font-family: var(--f-sidebar);
		font-size: 15px;
		letter-spacing: 2px;
		line-height: 19px;
		text-transform: uppercase;
		/* The theme shows the other pages at 40% opacity, which is too faint to read
		   comfortably; this gray keeps the same effect with enough contrast. */
		color: var(--c-text-muted);
		text-decoration: none;
	}

	a:hover {
		color: var(--c-text);
		text-decoration: underline;
	}

	a[aria-current='page'] {
		color: var(--c-text);
	}
</style>
