<!--
  Site header: title + main menu.
  - Wide screens: horizontal menu with animated dropdowns. Dropdowns open on hover, on click/tap,
    and from the keyboard (Enter/Space opens, Escape closes, Tab moves through the links).
  - Narrow screens (under 922px, same breakpoint as the Astra theme): a "hamburger" button opens
    a menu panel that slides in from the left, with expandable sections.
-->
<script>
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { tick } from 'svelte';
	import { nav } from '#lib/data/nav.js';
	import { site } from '#lib/data/site.js';
	import { resolveHref } from '#lib/links.js';

	/** @type {{ mobileOpen?: boolean }} */
	let { mobileOpen = $bindable(false) } = $props();

	/** Index of the desktop dropdown opened by click/keyboard (hover is handled in CSS). */
	let openIndex = $state(-1);
	/** Indexes of expanded sections in the phone menu */
	let expanded = $state(/** @type {number[]} */ ([]));

	/** @type {HTMLButtonElement | undefined} */ let hamburger = $state();
	/** @type {HTMLButtonElement | undefined} */ let closeButton = $state();

	const current = $derived(page.url.pathname);

	/** @param {import('#lib/data/nav.js').NavItem} item */
	const isCurrentSection = (item) =>
		item.href === current || !!item.children?.some((c) => c.href === current);

	afterNavigate(() => {
		openIndex = -1;
		closeMobile(false);
	});

	/** @param {number} i */
	function toggleDropdown(i) {
		openIndex = openIndex === i ? -1 : i;
	}

	/** Close a click-opened dropdown when focus moves outside it. @param {FocusEvent} e */
	function onDropdownFocusOut(e) {
		const li = /** @type {HTMLElement} */ (e.currentTarget);
		if (!li.contains(/** @type {Node | null} */ (e.relatedTarget))) openIndex = -1;
	}

	/** @param {KeyboardEvent} e @param {number} i */
	function onDropdownKey(e, i) {
		if (e.key === 'Escape' && openIndex === i) {
			openIndex = -1;
			/** @type {HTMLElement} */ (e.currentTarget).querySelector('button')?.focus();
		}
	}

	async function openMobile() {
		mobileOpen = true;
		// Start with the current page's section expanded
		const idx = nav.findIndex((item) => item.children && isCurrentSection(item));
		expanded = idx >= 0 ? [idx] : [];
		await tick();
		closeButton?.focus();
	}

	function closeMobile(returnFocus = true) {
		if (!mobileOpen) return;
		mobileOpen = false;
		if (returnFocus) hamburger?.focus();
	}

	/** @param {number} i */
	function toggleSection(i) {
		expanded = expanded.includes(i) ? expanded.filter((x) => x !== i) : [...expanded, i];
	}

	/** @param {KeyboardEvent} e */
	function onWindowKey(e) {
		if (e.key === 'Escape' && mobileOpen) closeMobile();
	}
</script>

<svelte:window onkeydown={onWindowKey} />

<header class="site-header">
	<div class="bar">
		<a class="site-title" href="/" aria-current={current === '/' ? 'page' : undefined}>
			{site.name}
		</a>

		<!-- Wide-screen menu -->
		<nav class="desktop-nav" aria-label="Main">
			<ul class="menu">
				{#each nav as item, i (item.label)}
					{#if item.children}
						<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
						<li
							class="has-dropdown"
							class:open={openIndex === i}
							class:in-section={isCurrentSection(item)}
							onfocusout={onDropdownFocusOut}
							onkeydown={(e) => onDropdownKey(e, i)}
						>
							<button
								type="button"
								class="menu-link"
								aria-expanded={openIndex === i}
								aria-controls="dropdown-{i}"
								onclick={() => toggleDropdown(i)}
							>
								{item.label}
								<svg class="chevron" viewBox="0 0 10 6" aria-hidden="true">
									<path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" />
								</svg>
							</button>
							<ul class="dropdown" id="dropdown-{i}">
								{#each item.children as child (child.href)}
									<li>
										<a
											href={resolveHref(child.href)}
											aria-current={child.href === current ? 'page' : undefined}
										>
											{child.label}
										</a>
									</li>
								{/each}
							</ul>
						</li>
					{:else if item.href}
						<li class:in-section={isCurrentSection(item)}>
							<a
								class="menu-link"
								href={resolveHref(item.href)}
								aria-current={item.href === current ? 'page' : undefined}
							>
								{item.label}
							</a>
						</li>
					{/if}
				{/each}
			</ul>
		</nav>

		<!-- Narrow-screen menu button -->
		<button
			bind:this={hamburger}
			type="button"
			class="hamburger"
			aria-expanded={mobileOpen}
			aria-controls="mobile-menu"
			onclick={openMobile}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true" width="26" height="26">
				<path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" />
			</svg>
			<span class="visually-hidden">Menu</span>
		</button>
	</div>

	<!-- Narrow-screen slide-in menu -->
	<div
		class="mobile-backdrop"
		class:visible={mobileOpen}
		onclick={() => closeMobile()}
		aria-hidden="true"
	></div>
	<div
		id="mobile-menu"
		class="mobile-panel"
		class:open={mobileOpen}
		role="dialog"
		aria-modal="true"
		aria-label="Menu"
		inert={!mobileOpen}
	>
		<div class="mobile-top">
			<button bind:this={closeButton} type="button" class="close" onclick={() => closeMobile()}>
				<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
					<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" />
				</svg>
				<span class="visually-hidden">Close menu</span>
			</button>
		</div>
		<nav aria-label="Main">
			<ul class="mobile-menu">
				{#each nav as item, i (item.label)}
					<li class:in-section={isCurrentSection(item)}>
						{#if item.children}
							<button
								type="button"
								class="mobile-link section-toggle"
								aria-expanded={expanded.includes(i)}
								aria-controls="mobile-section-{i}"
								onclick={() => toggleSection(i)}
							>
								{item.label}
								<svg class="chevron" viewBox="0 0 10 6" aria-hidden="true">
									<path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2" />
								</svg>
							</button>
							<div class="mobile-sub" id="mobile-section-{i}" class:expanded={expanded.includes(i)}>
								<ul>
									{#each item.children as child (child.href)}
										<li>
											<a
												class="mobile-link"
												href={resolveHref(child.href)}
												aria-current={child.href === current ? 'page' : undefined}
												tabindex={expanded.includes(i) ? 0 : -1}
											>
												{child.label}
											</a>
										</li>
									{/each}
								</ul>
							</div>
						{:else if item.href}
							<a
								class="mobile-link"
								href={resolveHref(item.href)}
								aria-current={item.href === current ? 'page' : undefined}
							>
								{item.label}
							</a>
						{/if}
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	.site-header {
		position: relative;
		z-index: 50;
		background: var(--c-header);
	}

	/* On computers the current site has a 1px white line under the header */
	@media (min-width: 922px) {
		.site-header {
			border-bottom: 1px solid #fff;
		}
	}

	/* Sizes measured from the WordPress header: 69px tall on computers, 72px on tablets.
	   On phones the title is a little smaller so it fits on one line (66px). */
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 69px;
		padding: 0 35px;
	}

	.site-title {
		margin-left: 23px;
		padding-block: 18px;
		font-family: var(--f-heading);
		font-weight: 700;
		font-size: 27px;
		line-height: 33.2px;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: #fff;
		text-decoration: none;
	}

	/* ---------- Wide-screen menu ---------- */
	.menu {
		display: flex;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.menu > li {
		position: relative;
	}

	.menu-link {
		display: flex;
		align-items: center;
		gap: 0.45em;
		height: 50px;
		padding: 0 20px;
		border: 0;
		background: none;
		font-family: var(--f-body);
		font-size: 16px;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: var(--c-menu-text);
		text-decoration: none;
		cursor: pointer;
	}

	.menu-link:hover,
	.menu > li:hover > .menu-link,
	.in-section > .menu-link {
		color: #fff;
	}

	.chevron {
		width: 0.6em;
		height: 0.4em;
		transition: transform 0.2s;
	}

	/* The dropdown slides down and fades in (like the Astra theme) */
	.dropdown {
		position: absolute;
		top: 100%;
		left: 0;
		width: 240px;
		margin: 0;
		padding: 0;
		list-style: none;
		background: var(--c-header);
		border: 1px solid var(--c-submenu-border);
		box-shadow: 0 4px 10px -2px rgb(0 0 0 / 0.1);
		opacity: 0;
		visibility: hidden;
		transform: translateY(-10px);
		transition:
			opacity 0.2s ease,
			transform 0.2s ease,
			visibility 0.2s;
	}

	.has-dropdown:hover .dropdown,
	.has-dropdown.open .dropdown {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
	}

	/* The last dropdown (Resale) opens leftward so it never runs off the screen */
	.menu > li:nth-last-child(-n + 2) .dropdown {
		left: auto;
		right: 0;
	}

	.dropdown a {
		display: block;
		padding: 4.8px 16px;
		font-size: 16px;
		letter-spacing: 2px;
		text-transform: uppercase;
		line-height: 23.2px;
		color: var(--c-menu-text);
		text-decoration: none;
	}

	.dropdown a:hover,
	.dropdown a[aria-current='page'] {
		color: #fff;
	}

	/* ---------- Narrow-screen menu (measured from the Astra phone menu) ---------- */
	.hamburger {
		display: none;
		align-items: center;
		justify-content: center;
		width: 54px;
		height: 54px;
		border: 0;
		background: none;
		color: #fff;
		cursor: pointer;
	}

	.mobile-backdrop {
		position: fixed;
		inset: 0;
		background: rgb(0 0 0 / 0.4);
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.2s ease-in-out,
			visibility 0.2s;
	}

	.mobile-backdrop.visible {
		opacity: 1;
		visibility: visible;
	}

	.mobile-panel {
		position: fixed;
		inset: 0 auto 0 0;
		width: 90vw;
		max-width: 26rem;
		overflow-y: auto;
		background: #fff;
		transform: translateX(-100%);
		visibility: hidden;
		/* stay visible while sliding out, then hide */
		transition:
			transform 0.2s ease-in,
			visibility 0s linear 0.2s;
	}

	.mobile-panel.open {
		transform: translateX(0);
		visibility: visible;
		/* become visible at once so the Close button can receive focus */
		transition:
			transform 0.2s ease-in,
			visibility 0s;
	}

	.mobile-top {
		display: flex;
		justify-content: flex-end;
		height: 55px;
		background: #fff;
	}

	.close {
		width: 48px;
		height: 55px;
		border: 0;
		background: none;
		color: #3a3a3a;
		cursor: pointer;
	}

	.mobile-menu,
	.mobile-sub ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.mobile-menu {
		background: var(--c-header);
	}

	.mobile-menu > li {
		border-bottom: 1px solid #eaeaea;
	}

	.mobile-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		min-height: 94px;
		padding: 15px 20px;
		border: 0;
		background: none;
		font-family: var(--f-body);
		font-size: var(--text-size);
		letter-spacing: 2px;
		text-transform: uppercase;
		text-align: left;
		color: #aaaaaa;
		text-decoration: none;
		cursor: pointer;
	}

	/* The theme uses green (#5c9735) here; this lighter green is easier to read on the dark background */
	.mobile-link[aria-current='page'],
	.in-section > .section-toggle,
	.section-toggle[aria-expanded='true'] {
		color: var(--c-menu-accent);
	}

	.mobile-link .chevron {
		width: 0.8em;
		height: 0.5em;
		transition: transform 0.2s;
	}

	.section-toggle[aria-expanded='true'] .chevron {
		transform: rotate(180deg);
	}

	/* Sections expand smoothly */
	.mobile-sub {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.25s ease;
	}

	.mobile-sub.expanded {
		grid-template-rows: 1fr;
	}

	.mobile-sub > ul {
		min-height: 0;
		overflow: hidden;
	}

	.mobile-sub .mobile-link {
		position: relative;
		padding-left: 40px;
		border-top: 1px solid #eaeaea;
	}

	.mobile-sub .mobile-link::before {
		content: '›';
		position: absolute;
		left: 20px;
	}

	/* Tablets: title centered, menu button on the right */
	@media (max-width: 921.98px) {
		.desktop-nav {
			display: none;
		}
		.hamburger {
			display: inline-flex;
		}
		.bar {
			display: grid;
			grid-template-columns: 1fr auto 1fr;
			min-height: 72px;
			padding: 9px 32px;
		}
		.site-title {
			grid-column: 2;
			margin: 0;
			padding: 0;
		}
		.hamburger {
			grid-column: 3;
			justify-self: end;
		}
	}

	/* Phones: a slightly smaller title that fits on one line, menu button on the right */
	@media (max-width: 544.98px) {
		.bar {
			display: flex;
			min-height: 66px;
			padding: 7px 24px 7px 20px;
		}
		.site-title {
			margin-left: 10px;
			font-size: 22px;
		}
		.hamburger {
			width: 52px;
			height: 52px;
		}
	}
</style>
