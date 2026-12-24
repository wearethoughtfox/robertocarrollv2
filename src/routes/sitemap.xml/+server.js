import { sitemapXml } from '@thoughtfox/toolkit/seo';
import { siteLink } from '$lib/config';
import { pageList } from '$lib/server/page-list.js';

export const prerender = true;

export async function GET() {
	const entries = [...(await pageList()), { path: '/sitemap' }];

	return new Response(sitemapXml({ siteUrl: siteLink, entries, trailingSlash: 'never' }), {
		headers: { 'Content-Type': 'application/xml' }
	});
}
