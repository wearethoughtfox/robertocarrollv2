<script>
	import { siteTitle } from '$lib/config';
	let { data } = $props();
</script>

<svelte:head>
	<title>Sitemap | {siteTitle}</title>
	<meta
		name="description"
		content="Every page on Rob Carroll's website: journalism and the blog."
	/>
</svelte:head>

<h1>Sitemap</h1>

{#each data.groups as group}
	<section class="flow">
		<h2>{group.title}</h2>
		<ul class="sitemap-list" role="list">
			{#each group.links as link}
				<li><a href={link.href}>{link.title}</a></li>
			{/each}
		</ul>
	</section>
{/each}

<style>
	section {
		--flow-space: var(--space-l);
	}

	/* [role] so this outranks the global margin reset for role="list" */
	.sitemap-list[role='list'] {
		margin-block-start: var(--space-s);
	}

	.sitemap-list {
		list-style: none;
		margin-block-end: 0;
		padding: 0;
	}

	/* Svelte's scoping puts a class on these, so the global a:not([class])
	   colours don't reach them. */
	.sitemap-list a {
		display: block;
		width: fit-content;
		padding-block: 0.25rem;
		color: var(--color-darker);
		text-underline-offset: 0.2em;
	}

	.sitemap-list a:hover {
		color: var(--color-accent);
	}

	/* Touch: a 44px target */
	@media (pointer: coarse) {
		.sitemap-list a {
			padding-block: 0.65rem;
		}
	}
</style>
