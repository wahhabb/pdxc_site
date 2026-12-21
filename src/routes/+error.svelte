<!-- "Page not found" (and other error) page. -->
<script>
	import { page } from '$app/state';
	import { nav } from '#lib/data/nav.js';
	import { resolveHref } from '#lib/links.js';

	// Every page in the menu, once each
	const links = [
		...new Map(
			nav
				.flatMap((i) => /** @type {import('#lib/data/nav.js').NavItem[]} */ (i.children ?? [i]))
				.map((l) => [l.href, { label: l.label, href: l.href ?? '/' }])
		).values()
	];
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} - PDX Commons</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container message">
	{#if page.status === 404}
		<h1>Sorry, we can’t find that page</h1>
		<p>It may have moved when we updated our website. These links might help:</p>
	{:else}
		<h1>Something went wrong</h1>
		<p>Please try again, or use one of these links:</p>
	{/if}
	<ul>
		<li><a href="/">Home</a></li>
		{#each links as link (link.href)}
			<li><a href={resolveHref(link.href)}>{link.label}</a></li>
		{/each}
	</ul>
</div>

<style>
	.message {
		max-width: 44rem;
		padding-block: 3rem 5rem;
	}
	ul {
		columns: 2;
		font-size: 1.05rem;
	}
</style>
