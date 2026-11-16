// IMPORTANT: update all these property values in src/lib/config.js
import { siteTitle, siteDescription, siteURL, siteLink } from '$lib/config';
import fetchCollection from '$lib/assets/js/fetchCollection';
import { escapeXml } from '@thoughtfox/toolkit/seo';

export const prerender = true;

// RSS feed for the journal collection
export const GET = async () => {
	const { posts } = await fetchCollection('journal', { limit: -1 });

	const body = render(posts);
	const headers = {
		'Cache-Control': `max-age=0, s-max-age=${600}`,
		'Content-Type': 'application/xml'
	};
	return new Response(body, { status: 200, headers });
};

const render = (posts) => `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(siteTitle)}</title>
<description>${escapeXml(siteDescription)}</description>
<link>${siteLink}</link>
<atom:link href="https://${siteURL}/api/rss.xml" rel="self" type="application/rss+xml"/>
${posts
	.map(
		(post) => `<item>
<guid isPermaLink="true">https://${siteURL}/journal/${post.slug}</guid>
<title>${escapeXml(post.title)}</title>
<link>https://${siteURL}/journal/${post.slug}</link>
<description>${escapeXml(post.excerpt ?? '')}</description>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
</item>`
	)
	.join('')}
</channel>
</rss>
`;
