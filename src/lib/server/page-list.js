import { collections, navItems } from '$lib/config';
import fetchCollection from '$lib/assets/js/fetchCollection';

/**
 * Every public page, once. /sitemap.xml and the readable /sitemap page are
 * both made from this list, so they can't disagree.
 *
 * The menu comes first and sets the order and the wording ("Blog" is the
 * journal's name in the menu). The collections follow, so a post added in the
 * CMS is listed by itself.
 *
 * lastmod only where a page has a real date (a post). The main pages have
 * none and say nothing, rather than claiming to change on every build.
 */
export async function pageList() {
	const isCollection = (route) => collections.some(({ name }) => route === `/${name}`);

	const pages = navItems.map(({ route, title }) => ({
		path: route,
		title,
		group: 'Main pages',
		priority: route === '/' ? 1 : isCollection(route) ? 0.7 : 0.8
	}));

	// Pages that aren't in the menu
	pages.push({ path: '/writing/odyssey', title: 'Odyssey', group: 'Fiction', priority: 0.7 });

	const inMenu = ({ name }) => navItems.findIndex(({ route }) => route === `/${name}`);
	const inMenuOrder = [...collections].sort((a, b) => inMenu(a) - inMenu(b));

	for (const collection of inMenuOrder) {
		const { name } = collection;
		const group = navItems[inMenu(collection)]?.title ?? collection.label;
		const { posts } = await fetchCollection(name, { limit: -1 });
		for (const post of posts) {
			const date = new Date(post.date);
			pages.push({
				path: `/${name}/${post.slug}`,
				title: String(post.title),
				group,
				lastmod: Number.isNaN(date.getTime()) ? undefined : date,
				priority: 0.6
			});
		}
	}

	return pages;
}
