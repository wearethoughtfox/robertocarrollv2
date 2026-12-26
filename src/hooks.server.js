import { redirect } from '@sveltejs/kit';

// 301 redirects for URLs from the old Jekyll site (www.robertocarroll.com).
//
// Jekyll built each address from the `slug:` in a file's front matter. This
// site builds it from the filename. Where the two differ, the old address is
// worked out here from the front matter, so there is no list to keep up.
const metadata = import.meta.glob('/src/lib/collections/journal/*.md', {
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

// Work moved to the Thought Fox site on 26 December 2026. Both the address used
// here and the older Jekyll one are listed. Any other /work address goes to
// Thought Fox's list of projects.
const thoughtFoxWork = 'https://www.wearethoughtfox.com/work/';
const workMoved = new Map([
	['amnesty-dp-2', 'amnesty-2016'],
	['amnesty-2016', 'amnesty-2016'],
	['amnesty-international-death-penalty-2011-google-fusion-maps', 'amnesty-international'],
	['amnesty-panorama', 'deep-sea-slum-amnesty-international'],
	['deep-sea-slum-amnesty-international', 'deep-sea-slum-amnesty-international'],
	['barjeel', 'barjeel-art-foundation'],
	['barjeel-art-foundation', 'barjeel-art-foundation'],
	['barjeel-app', 'barjeel-app'],
	['bbc-connected', 'bbc-connected-studio-pilot'],
	['bbc-pilot', 'bbc-connected-studio-pilot'],
	['cafod-lent-appeal', 'lent-appeal-cafod'],
	['lent-appeal-cafod', 'lent-appeal-cafod'],
	['icc-alpha', 'icc-alpha'],
	['icc-beta', 'icc-beta'],
	['ippf-map', 'ippf-map'],
	['men', 'hyperlocal-chat'],
	['hyperlocal-chat', 'hyperlocal-chat'],
	['special-tribunal-for-lebanon', 'special-tribunal-lebanon'],
	['taqa', 'taqa'],
	['worldskillsad', 'worldskillsad'],
	['worldskillsad-features', 'worldskillsad-features']
]);

// Blog posts taken off the site on 26 December 2026 (copies in archive/), under
// their old and older addresses. A 302, so that a post can come back.
const removedPosts = new Set([
	'a-few-handy-mac-short-cuts',
	'combine-pdfs-using-automator-on-a-mac',
	'current-status-en-vacances',
	'current-status-en-vacances-2016',
	'ft-creative-producer',
	'how-to-use-soundflower-to-capture-audio-on-a-mac',
	'javascript-30-1-javascript-drum-kit',
	'javascript-functions-example',
	'looking-back-2013',
	'2013-year',
	'looking-back-2014',
	'2014-year',
	'mccullan',
	'film-notes-mccullan',
	'natural-earth-to-d3-making-a-world-map',
	'notes-from-intro-to-d3',
	'recently-april-2015',
	'recently-04-2015',
	'recently-april-2017',
	'recently-04-2017',
	'recently-august-2017',
	'recently-08-2017',
	'recently-february-2016',
	'recently-02-2016',
	'recently-january-2016',
	'recently-01-2016',
	'recently-july-2014',
	'recently-07-2014',
	'recently-june-2014',
	'recently-06-2014',
	'recently-june-2015',
	'recently-06-2015',
	'recently-march-2017',
	'recently-03-2017',
	'recently-may-2014',
	'recently-05-2014',
	'recently-may-2015',
	'recently-05-2015',
	'recently-october-2015',
	'recently-10-2015',
	'recently-september-2015',
	'recently-09-2015',
	'recently-september-2017',
	'recently-09-2017',
	'tim-hetherington',
	'film-notes-tim-hetherington',
	'useful-code-snippets',
	'code-snippets',
	'wearelegion',
	'film-notes-we-are-legion'
]);

// Carried over from the old site's own _redirects file. Keys are lower case.
const carried = new Map([
	['/amnesty-dp', `${thoughtFoxWork}amnesty-2016/`],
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
	// The short story sits under /writing/ here. Its old address was
	// /writing/short-story-competition, which for a few days in December 2026
	// was sent on to /journalism/, so browsers may still ask for that one.
	if (/^\/(writing|journalism)\/short-story-competition$/.test(normalized)) {
		redirect(301, '/writing/odyssey');
	}

	if (normalized.startsWith('/writing/') && normalized !== '/writing/odyssey') {
		redirect(301, normalized.replace('/writing/', '/journalism/'));
	}

	if (normalized === '/work' || normalized.startsWith('/work/')) {
		const project = workMoved.get(normalized.slice('/work/'.length).toLowerCase());
		if (project) redirect(301, `${thoughtFoxWork}${project}/`);
		redirect(normalized === '/work' ? 301 : 302, thoughtFoxWork);
	}

	if (normalized.startsWith('/journal/') && removedPosts.has(normalized.slice('/journal/'.length))) {
		redirect(302, '/journal');
	}

	const target = moved.get(normalized) ?? carried.get(normalized.toLowerCase());
	if (target) redirect(301, target);

	return resolve(event);
}
