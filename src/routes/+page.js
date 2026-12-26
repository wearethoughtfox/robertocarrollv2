import { error } from '@sveltejs/kit';
import fetchCollection from '$lib/assets/js/fetchCollection';

export const load = async () => {
	try {
		const file = await import('../lib/content/home.md');
		const { posts } = await fetchCollection('journal', { limit: 5 });
		return {
			posts,
			ReadMe: file.default
		};
	} catch (err) {
		error(500, err);
	}
};
