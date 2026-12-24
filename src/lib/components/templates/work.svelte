<script>
	import PostHeader from '$lib/components/PostHeader.svelte'

	let { data } = $props()

	const { title, excerpt, date, services } = data.meta
	const { PostContent } = data

	const year = date ? new Date(date).getFullYear() : null
</script>

<article class="work-main flow">
	<PostHeader {title} {excerpt}>
		{#if year}
			<time datetime={date}>{year}</time>
		{/if}
	</PostHeader>
	<PostContent />
</article>

{#if services}
	<aside class="work-aside">
		<h2 class="label">My role</h2>
		<ul class="work-services" role="list">
			{#each services as service}
				<li>{service}</li>
			{/each}
		</ul>
	</aside>
{/if}

<style>
	.work-aside {
		--flow-space: var(--space-xl);
		--label-color: var(--color-dim);
	}

	.work-aside h2 {
		margin-block-end: var(--space-s);
	}

	.work-services {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.work-services li {
		max-width: none;
		padding-block: var(--space-xs);
		border-block-start: var(--stroke);
	}
</style>
