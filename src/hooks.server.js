import { redirect } from '@sveltejs/kit';

// 301 redirects for URLs from the old Jekyll site (www.robertocarroll.com).
//
// Jekyll built each address from the `slug:` in a file's front matter. This
// site builds it from the filename. Where the two differ, the old address is
// worked out here from the front matter, so there is no list to keep up.
const metadata = import.meta.glob('/src/lib/collections/{journal,work}/*.md', {
	eager: true,
	import: 'metadata'
});

const moved = new Map();
for (const [path, meta] of Object.entries(metadata)) {
	const [collection, file] = path.split('/').slice(-2);
	const slug = file.replace(/\.md$/, '');
	const oldSlug = meta?.slug ? String(meta.slug) : '';
	if (oldSlug && oldSlug !== slug) moved.set(`/${collection}/${oldSlug}`, `/${collection}/${slug}`);
}

// Carried over from the old site's own _redirects file. Keys are lower case.
const carried = new Map([
	['/amnesty-dp', '/work/amnesty-dp-2'],
	[
		'/journal/ask-the-tribunal-a-different-approach-to-content-strategy',
		'https://www.wearethoughtfox.com/blog/ask-the-tribunal-a-different-approach-to-content-strategy/'
	],
	[
		'/journal/reached-the-pilot-stage-of-bbc-connected',
		'https://www.wearethoughtfox.com/blog/reached-the-pilot-stage-of-bbc-connected/'
	],
	['/journal/zombie-traveller', 'https://www.wearethoughtfox.com/blog/zombie-traveller/'],
	['/journal/rome-statute-icc', 'https://www.wearethoughtfox.com/blog/rome-statute-icc/'],
	['/journal/agility-not-agile', 'https://www.wearethoughtfox.com/blog/agility-not-agile/']
]);

export function handle({ event, resolve }) {
	const { pathname } = event.url;
	// Jekyll also answered at /page.html and /page/
	const normalized = pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';

	// The journalism collection lived at /writing/ — slugs are unchanged.
	// (/writing itself is a page on this site.)
	if (normalized.startsWith('/writing/')) {
		redirect(301, normalized.replace('/writing/', '/journalism/'));
	}

	const target = moved.get(normalized) ?? carried.get(normalized.toLowerCase());
	if (target) redirect(301, target);

	return resolve(event);
}
