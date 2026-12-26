<script>
	import PostsList from '$lib/components/PostsList.svelte'
	import { collections, siteDescription, siteTitle } from '$lib/config'

	let { data } = $props()

	const collectionConfig = $derived(collections.find(c => c.name === data.collection))
</script>

<svelte:head>
	<title>{collectionConfig?.label} | {siteTitle}</title>
	<meta data-key="description" name="description" content={siteDescription} />
</svelte:head>

<h1>{collectionConfig?.label}</h1>

<div class="list">
	<PostsList posts={data.posts} basePath="/{data.collection}" collection={data.collection} />
</div>

<style>
	.list {
		--flow-space: var(--space-xl);
	}
</style>
