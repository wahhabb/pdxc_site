// Site-wide settings. Edit here; every page picks these up.

export const site = {
	name: 'PDX Commons',
	tagline: '55+ Cohousing in Portland, Oregon',
	url: 'https://pdxcommons.com',
	address: {
		street: '4262 SE Belmont Street',
		city: 'Portland',
		region: 'OR',
		postalCode: '97215'
	},
	facebook: 'https://www.facebook.com/pdxcommons/',
	foundedYear: 2014,
	/** Image used when a page is shared on Facebook, in a text message, etc. (file in src/lib/images) */
	shareImage: 'center-courtyard.jpg',
	/**
	 * Google Analytics. The tag only loads on the live domain, so test copies and previews
	 * don't count as visits. Set to '' to turn analytics off.
	 * (This is the tag ID Site Kit currently uses on the WordPress site.)
	 */
	googleTagId: 'GT-WRF733JB',
	liveHost: 'pdxcommons.com'
};

/**
 * Announcement banner shown under the header on the home page.
 * To remove it (e.g. when the unit sells), set show: false.
 */
export const banner = {
	show: true,
	href: '/available-homes-201',
	image: 'banner-unit-201.jpg',
	alt: 'Rarely available unit for sale: stunning 2 bedroom with den and 2 baths. Click for more information.'
};
