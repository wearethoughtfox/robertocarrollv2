<script>
	import NewsletterSignup from '$lib/components/NewsletterSignup.svelte'
	import PostsList from '$lib/components/PostsList.svelte'

	let { posts = [] } = $props()
</script>

<section class="home-intro entrance" aria-labelledby="home-intro-title">
	<img class="home-intro__mark" src="/images/quincunx-square.jpg" alt="" aria-hidden="true" />
	<h1 id="home-intro-title">
		<span>Rob Carroll</span>
		<span>is a writer who also makes websites</span>
	</h1>
</section>

I'm writing my first novel. My short fiction has appeared in the National Flash Fiction Day Anthology, won a Guardian short story competition, been long-listed for the Fish Short Story Prize, and reached the group stage of the NYC Midnight Flash Fiction Challenge.

For work, I make websites through [We Are Thought Fox](https://www.wearethoughtfox.com), the small studio I founded.

What am I doing now? See my [now page](/now).

## Blog

<div class="home-posts">
	<PostsList posts={posts} />
</div>

[All posts](/journal)

## Newsletter

My newsletter goes out once a month. It's about writing, reading, music and making. I like to think of it less as a newsletter than a letter typed on an old Olivetti.

<NewsletterSignup />

## Make contact

[Email me](mailto:rob@wearethoughtfox.com).

Unoffice hours — [book a call](https://www.wearethoughtfox.com/calls/). Inspired by Matt Webb.

<style>
	.home-posts {
		--flow-space: var(--space-s);
	}

	.home-intro {
		margin-block: var(--space-xl) var(--space-2xl);
		color: var(--color-black);
		text-align: center;
	}

	.home-intro__mark {
		display: block;
		width: 4.5rem;
		height: auto;
		margin-inline: auto;
		margin-block-end: var(--space-m);
		mix-blend-mode: multiply;
		opacity: 0.7;
	}

	.home-intro h1 {
		max-width: none;
		margin: 0;
		color: inherit;
		font-size: var(--size-step-4);
		line-height: var(--leading-fine);
	}

	.home-intro h1 span {
		display: block;
	}

	.home-intro h1 span:last-child {
		max-width: 22ch;
		margin-inline: auto;
	}

	/* The writing comes first, so it is a shade darker than the lines below */
	.home-intro + p {
		color: var(--color-black);
	}

	/* Room above each section, so the opening stands on its own */
	h2 {
		margin-block-start: clamp(3.5rem, 3rem + 2vw, 5rem);
	}
</style>
