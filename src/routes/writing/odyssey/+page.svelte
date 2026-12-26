<script>
	import { siteTitle } from '$lib/config';
	// The words are in src/lib/content/pages/odyssey.md, where the CMS edits them.
	import Content, { metadata } from '$lib/content/pages/odyssey.md';
	import Template from '$lib/components/templates/default.svelte';
</script>

<svelte:head>
	<title>{metadata.title} | {siteTitle}</title>
	<meta name="description" content={metadata.description} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={metadata.title} />
	<meta property="og:description" content={metadata.description} />
</svelte:head>

<Template data={{ meta: metadata, PostContent: Content }} />
