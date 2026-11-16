import { sitemapXml } from '@thoughtfox/toolkit/seo';
import { siteLink, collections } from '$lib/config';
import fetchCollection from '$lib/assets/js/fetchCollection';

export const prerender = true;

// lastmod only where a page has a real date (a post). The index pages have
// none and say nothing, rather than claiming to change on every build.
export async function GET() {
	const entries = [
		{ path: '/', priority: 1 },
		{ path: '/now', priority: 0.8 },
		{ path: '/writing', priority: 0.8 },
		{ path: '/about', priority: 0.8 }
	];

	for (const { name } of collections) {
		entries.push({ path: `/${name}`, priority: 0.7 });
		const { posts } = await fetchCollection(name, { limit: -1 });
		for (const post of posts) {
			const date = new Date(post.date);
			entries.push({
				path: `/${name}/${post.slug}`,
				lastmod: Number.isNaN(date.getTime()) ? undefined : date,
				priority: 0.6
			});
		}
	}

	return new Response(sitemapXml({ siteUrl: siteLink, entries, trailingSlash: 'never' }), {
		headers: { 'Content-Type': 'application/xml' }
	});
}
