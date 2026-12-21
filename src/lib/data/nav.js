// The main menu. Used by the header (desktop dropdowns and phone menu), the footer menu,
// and the section sidebar on inner pages.
//
// A top-level item either has `href` (a plain link) or `children` (a dropdown).
// Paths are site paths like '/our-values'. Pages not yet rebuilt automatically link to the
// live WordPress site (see src/lib/links.js), so the menu works fully during the migration.

/** @typedef {{ label: string, href: string }} NavLink */
/** @typedef {{ label: string, href?: string, children?: NavLink[], sidebar?: NavLink[] }} NavItem */

/** @type {NavItem[]} */
export const nav = [
	{
		label: 'About',
		children: [
			{ label: 'About PDX Commons', href: '/about-pdx' },
			{ label: 'Our Values', href: '/our-values' },
			{ label: 'Neighborhood', href: '/neighborhood' },
			{ label: 'Contact', href: '/contact' }
		]
	},
	{
		label: 'Our Community',
		children: [
			{ label: 'Our Members', href: '/our-members' },
			{ label: 'Living in Cohousing', href: '/living-in-cohousing' },
			{ label: 'Our Building', href: '/pdx-commons' },
			{ label: 'Take our Tour', href: '/take-our-tour' }
		]
	},
	{ label: 'FAQs', href: '/faqs' },
	{
		label: 'Resale',
		children: [
			{ label: 'Available Homes', href: '/available-homes-201' },
			{ label: 'Amenities', href: '/amenities' },
			{ label: 'Resale', href: '/resale' },
			{ label: 'Important Documents', href: '/important-documents' }
		],
		// The sidebar on Resale pages lists slightly different pages than the dropdown
		// (as on the WordPress site): it has its own tour page instead of "Resale".
		sidebar: [
			{ label: 'Available Homes', href: '/available-homes-201' },
			{ label: 'Amenities', href: '/amenities' },
			{ label: 'Take Our Tour', href: '/take-our-tour-resale' },
			{ label: 'Important Documents', href: '/important-documents' }
		]
	},
	{ label: 'Contact', href: '/contact' }
];

/**
 * Find the section a page belongs to, for the sidebar on inner pages.
 * Returns the section's name and the links to list (its `sidebar` list if it has one,
 * otherwise its dropdown items).
 * @param {string} path
 * @returns {{ label: string, links: NavLink[] } | undefined}
 */
export function sectionFor(path) {
	const item = nav.find((i) =>
		[...(i.children ?? []), ...(i.sidebar ?? [])].some((c) => c.href === path)
	);
	if (!item) return undefined;
	return { label: item.label, links: item.sidebar ?? item.children ?? [] };
}
