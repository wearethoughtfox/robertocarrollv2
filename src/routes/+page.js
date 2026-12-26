import { error } from '@sveltejs/kit';
import fetchCollection from '$lib/assets/js/fetchCollection';
import { selectedWriting } from '$lib/config';

export const load = async () => {
	try {
		const file = await import('../lib/content/home.md');

		const pieces = await Promise.all(
			selectedWriting.map(async (path) => {
				if (typeof path !== 'string') return path;

				const [collection, slug] = path.split('/');
				const { posts } = await fetchCollection(collection, { limit: -1 });
				const post = posts.find((p) => p.slug === slug);
				if (!post) throw new Error(`selectedWriting in config.js: no file for "${path}"`);
				return { ...post, href: `/${path}` };
			})
		);

		return {
			pieces,
			ReadMe: file.default
		};
	} catch (err) {
		error(500, err);
	}
};
