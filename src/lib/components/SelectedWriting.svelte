<script>
	/** Hand-picked pieces for Home: title, one line about it, where and when. */
	let { pieces = [] } = $props();

	const when = (d) => new Date(d).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
</script>

<ul class="selected" role="list">
	{#each pieces as piece}
		<li>
			<h3><a href={piece.href}>{piece.title}</a></h3>
			{#if piece.excerpt}
				<p>{piece.excerpt}</p>
			{/if}
			<p class="label">
				{piece.publication ? `${piece.publication}, ` : ''}<time datetime={piece.date}
					>{when(piece.date)}</time
				>
			</p>
		</li>
	{/each}
</ul>

<style>
	.selected {
		--label-color: var(--color-dim);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.selected li {
		max-width: none;
		padding-block: var(--space-s);
		border-block-start: var(--stroke);
	}

	.selected h3 {
		margin: 0;
		font-size: var(--size-step-1);
		line-height: var(--leading-fine);
	}

	.selected a {
		color: var(--color-darker);
		text-decoration: none;
	}

	.selected a:hover {
		color: var(--color-accent);
	}

	.selected p {
		margin-block-start: 0.25rem;
	}
</style>
