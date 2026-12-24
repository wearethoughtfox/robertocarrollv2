<script>
	/** The head of a post: the title, with the facts about it set small. */
	let { title, excerpt = '', children } = $props()
</script>

<header class="post-header" data-rise>
	<h1>{title}</h1>
	{#if excerpt}
		<p>{excerpt}</p>
	{/if}
	<div class="post-header__facts label">
		{@render children?.()}
	</div>
</header>

<style>
	.post-header {
		display: grid;
		justify-items: center;
		gap: var(--space-s);
		margin-block-end: var(--space-xl);
		text-align: center;
		text-wrap: balance;
	}

	.post-header__facts {
		--label-color: var(--color-dim);
	}
</style>
