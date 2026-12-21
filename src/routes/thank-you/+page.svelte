<!-- Shown after the contact form is sent (Netlify sends visitors here). -->
<script>
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo title="Thank you" description="Thanks for contacting PDX Commons." />

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container message">
	<h1>Thank you!</h1>
	<p>Your message has been sent. Someone from PDX Commons will get back to you soon.</p>
	<p><a href="/">Return to the home page</a></p>
</div>

<style>
	.message {
		max-width: 40rem;
		padding-block: 4rem 6rem;
		text-align: center;
	}
</style>
