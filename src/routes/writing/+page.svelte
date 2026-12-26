<script>
	import { siteTitle } from '$lib/config';
	// The words are in src/lib/content/pages/writing.md, where the CMS edits them.
	import Content, { metadata } from '$lib/content/pages/writing.md';
</script>

<svelte:head>
	<title>{metadata.title} | {siteTitle}</title>
	{#if metadata.description}
		<meta name="description" content={metadata.description} />
	{/if}
</svelte:head>

<Content />
