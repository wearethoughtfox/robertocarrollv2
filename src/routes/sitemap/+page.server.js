import { sitemapGroups } from '@thoughtfox/toolkit/seo';
import { pageList } from '$lib/server/page-list.js';

export async function load() {
	return { groups: sitemapGroups({ entries: await pageList(), trailingSlash: 'never' }) };
}
