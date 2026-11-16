import { robotsTxt } from '@thoughtfox/toolkit/seo';
import { siteLink } from '$lib/config';

export const prerender = true;

// A build that must not be indexed is kept out with the robots meta tag in
// the layout, not here: a crawler blocked by robots.txt never sees the tag.
export function GET() {
	return new Response(robotsTxt({ siteUrl: siteLink, disallow: ['/admin/'] }), {
		headers: { 'Content-Type': 'text/plain' }
	});
}
