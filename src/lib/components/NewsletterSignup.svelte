<script>
	import { newsletterUsername } from '$lib/config'
</script>

{#if newsletterUsername}
	<form
		class="newsletter-signup"
		action="https://buttondown.com/api/emails/embed-subscribe/{newsletterUsername}"
		method="post"
	>
		<label class="visually-hidden" for="newsletter-email">Email address</label>
		<input
			type="email"
			name="email"
			id="newsletter-email"
			placeholder="Your email address"
			autocomplete="email"
			required
		/>
		<button type="submit">Subscribe</button>
	</form>
{:else}
	<!-- No newsletter service is connected (newsletterUsername in
	     src/lib/config.js), so ask by email rather than show a form that
	     goes nowhere. -->
	<p>
		<a href="mailto:rob@wearethoughtfox.com?subject=Newsletter">Email me to be added to the list</a>.
	</p>
{/if}

<style>
	.newsletter-signup {
		--flow-space: var(--space-s);
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}

	.newsletter-signup input,
	.newsletter-signup button {
		/* The page's text size, so never under the 16px that makes iPhones zoom */
		font: inherit;
		min-block-size: 3rem;
		padding: var(--space-xs) var(--space-s);
		border: 1px solid var(--color-darker);
		border-radius: var(--radius-s);
	}

	.newsletter-signup input {
		flex: 1 1 14rem;
		min-inline-size: 0;
		background: var(--color-white);
		color: var(--color-ink);
	}

	.newsletter-signup input::placeholder {
		color: var(--color-dim);
		opacity: 1;
	}

	.newsletter-signup button {
		flex: 0 0 auto;
		background: var(--color-darker);
		color: var(--color-paper);
		cursor: pointer;
	}

	.newsletter-signup button:hover {
		border-color: var(--color-ink);
		background: var(--color-ink);
	}
</style>
