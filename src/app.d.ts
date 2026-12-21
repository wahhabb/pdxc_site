// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};

// Netlify Forms attribute used on the contact form
declare module 'svelte/elements' {
	export interface HTMLFormAttributes {
		'netlify-honeypot'?: string;
	}
}
