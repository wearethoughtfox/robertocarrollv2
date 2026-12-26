<script>
	import Newsletter from '$lib/components/Newsletter.svelte'
	import PostHeader from '$lib/components/PostHeader.svelte'

	let { data } = $props()

	const { title, date, updated, coverImage, coverWidth, coverHeight, categories } = data.meta
	const { PostContent } = data

	const formatDate = (d) =>
		new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<article class="post flow">
	<PostHeader {title}>
		<time datetime={date}>{formatDate(date)}</time>
		{#if updated}
			<br />
			Updated <time datetime={updated}>{formatDate(updated)}</time>
		{/if}
	</PostHeader>

	{#if coverImage}
		<img
			class="cover-image"
			src={coverImage}
			alt=""
			style="aspect-ratio: {coverWidth} / {coverHeight};"
			width={coverWidth}
			height={coverHeight}
		/>
	{/if}

	<PostContent />

	{#if categories}
		<aside class="post-footer label">
			<h2>Posted in</h2>
			<ul role="list">
				{#each categories as category}
					<li>{category}</li>
				{/each}
			</ul>
		</aside>
	{/if}

	<aside class="post-newsletter flow" aria-labelledby="newsletter-title">
		<h2 id="newsletter-title">Newsletter</h2>
		<Newsletter />
	</aside>
</article>

<style>
	.post-newsletter {
		--flow-space: var(--space-xl);
	}

	/* Back to the page's own rhythm inside it */
	.post-newsletter > :global(*) {
		--flow-space: var(--space-s);
	}

	.post-footer {
		--flow-space: var(--space-xl);
		--label-color: var(--color-dim);
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-m);
		padding-block-start: var(--space-s);
		border-block-start: var(--stroke);
	}

	/* A label, not a heading of the post, so it takes the label's look */
	.post-footer h2 {
		font: inherit;
		color: inherit;
	}

	.post-footer ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-s);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.post-footer li {
		color: var(--color-ink);
	}
</style>
