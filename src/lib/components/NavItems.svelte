<script>
	import { navItems } from '$lib/config';
	import NavItem from './NavItem.svelte';

	let { items = navItems } = $props();
</script>

<ul class="nav-list" role="list">
	{#each items as page}
		<NavItem href={page.route}>
			{page.title}
		</NavItem>
	{/each}
</ul>
