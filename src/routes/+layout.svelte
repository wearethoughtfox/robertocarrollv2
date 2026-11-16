<!-- This is the global layout file; it "wraps" every page on the site. (Or more accurately: is the parent component to every page component on the site.) -->
<script>
	import '../app.css';
	import { run } from 'svelte/legacy';

	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { currentPage } from '../lib/assets/js/store.js';
	import { navItems } from '$lib/config';
	import { preloadCode, afterNavigate } from '$app/navigation';
	import { focusHeading } from '@thoughtfox/toolkit/layout/focus-heading.js';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { siteTitle, siteLink } from '$lib/config.js';
	let { data, children } = $props();

	const transitionIn = { delay: 150, duration: 150 };
	const transitionOut = { duration: 100 };

	// Move focus to the new page's heading after a client-side navigation.
	// Called at the top level: inside onMount it never registers.
	// `main:last-of-type` because the outgoing page's <main> is still in the
	// document while it fades out.
	afterNavigate(focusHeading({ selector: 'main:last-of-type h1', fallback: 'main:last-of-type' }));

	// No trailing slash, to match SvelteKit's default routing.
	const canonical = $derived(siteLink + (data.path === '/' ? '/' : data.path.replace(/\/$/, '')));

	/**
	 * Updates the global store with the current path. (Used for highlighting
	 * the current page in the nav, but could be useful for other purposes.)
	 **/
	run(() => {
		currentPage.set(data.path);
	});

	/**
	 * This pre-fetches all top-level routes on the site in the background for faster loading.
	 * https://kit.svelte.dev/docs/modules#$app-navigation-preloaddata
	 *
	 * Any route added in src/lib/config.js will be preloaded automatically. You can add your
	 * own preloadData() calls here, too.
	 **/
	onMount(() => {
		const navRoutes = navItems.map((item) => item.route);
		preloadCode(...navRoutes);
	});
</script>

<svelte:head>
	<link
		rel="alternate"
		type="application/rss+xml"
		title={siteTitle}
		href="{siteLink}/api/rss.xml"
	/>
	<link rel="canonical" href={canonical} />
	<!-- Only a build made with INDEXABLE=true may be indexed (see vite.config.js) -->
	{#if !__INDEXABLE__}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<!--
	The below markup is used on every page in the site. The <slot> is where the page's
	actual contents will show up.
-->
<Header />
{#key data.path}
	<main id="main" tabindex="-1" in:fade|global={transitionIn} out:fade|global={transitionOut}>
		<div class="wrapper region">
			<div class="center flow page-column">
				{@render children?.()}
			</div>
		</div>
	</main>
{/key}
<Footer />

<style>
	:global(body) {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	main {
		flex: 1;
	}

	.page-column {
		--center-max-width: 58ch;
	}

	main:focus {
		outline: none;
	}
</style>
