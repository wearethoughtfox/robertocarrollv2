<script>
	import { navItems, siteAuthor } from '$lib/config';
	import { currentPage } from '../assets/js/store';
	import NavItems from './NavItems.svelte';

	// The name on the left is the way home, so the list doesn't repeat it
	const items = navItems.filter((item) => item.route !== '/');
</script>

<a class="skip-link visually-hidden visually-hidden--focusable" href="#main">
	Skip to main content
</a>

<header class="site-head">
	<div class="wrapper site-head__inner label">
		<a class="site-head__name" href="/" aria-current={$currentPage === '/' ? 'page' : undefined}>
			{siteAuthor}
		</a>
		<nav aria-label="Main">
			<NavItems {items} />
		</nav>
	</div>
</header>

<style>
	.skip-link {
		position: fixed;
		top: var(--space-s);
		left: var(--space-s);
		z-index: 999;
		background: var(--color-darker);
		color: var(--color-paper);
		padding: var(--space-xs) var(--space-s);
		border-radius: var(--radius-s);
		font-weight: var(--font-bold);
		text-decoration: none;
	}

	.site-head {
		padding-block: var(--space-m);
	}

	.site-head__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-xs) var(--space-l);
	}

	nav :global(ul) {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--space-m);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.site-head__name,
	nav :global(a) {
		display: inline-block;
		padding-block: var(--space-xs);
		color: var(--color-ink);
		text-decoration: none;
	}

	.site-head__name:hover,
	nav :global(a:hover) {
		color: var(--color-accent);
	}

	nav :global(a[aria-current='page']) {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.4em;
		color: var(--color-darker);
	}

	/* Too narrow for one row: the name goes above the menu, both centred. The
	   smaller gap keeps the menu on one line on most phones. */
	@media (max-width: 40em) {
		.site-head__inner {
			flex-direction: column;
			align-items: center;
		}

		nav :global(ul) {
			justify-content: center;
			gap: 0 0.75rem;
		}
	}
</style>
