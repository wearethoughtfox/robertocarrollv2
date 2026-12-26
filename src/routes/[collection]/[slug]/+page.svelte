<script>
	import { siteTitle } from '$lib/config';
	import DefaultTemplate from '$lib/components/templates/default.svelte'
	import WritingTemplate from '$lib/components/templates/writing.svelte'

	// Map collection names to their templates.
	// Any collection not listed here falls back to DefaultTemplate.
	const templates = {
		writing: WritingTemplate,
	}

	let { data } = $props()

	const Template = $derived(templates[data.collection] ?? DefaultTemplate)
</script>

<svelte:head>
	<title>{data.meta.title} | {siteTitle}</title>
	<meta data-key="description" name="description" content={data.meta.excerpt} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
	<meta name="twitter:title" content={data.meta.title} />
	<meta property="og:description" content={data.meta.excerpt} />
	<meta name="twitter:description" content={data.meta.excerpt} />
</svelte:head>

<Template {data} />
