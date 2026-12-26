/**
 * All of these values are used throughout the site – for example,
 * in the <meta> tags, in the footer, and in the RSS feed.
 *
 * PLEASE BE SURE TO UPDATE THEM ALL! Thank you!
 **/

export const siteTitle = 'Rob Carroll';
export const siteDescription =
	'Rob Carroll is a writer who also makes websites. Journalism, fiction and a blog.';
export const siteURL = 'robertocarroll.com';
export const siteLink = 'https://robertocarroll.com';
export const siteAuthor = 'Rob Carroll';

// Buttondown username for the newsletter signup form on the homepage.
// Leave empty to show a mailto fallback instead of the form.
export const newsletterUsername = 'robertocarroll';

// Controls how many posts are shown per page on the main blog index pages
export const postsPerPage = 10;

// The pieces under "Selected writing" on Home, in this order. Each is
// 'collection/filename'. A name with no file stops the build. The short story
// isn't in a collection, so its details are written out; the excerpt is a line
// from the story.
export const selectedWriting = [
	{
		href: '/writing/odyssey',
		title: 'Odyssey',
		excerpt: '“On a map Cuba and Florida seem close”',
		publication: 'Short story',
		date: '2007-02-02'
	},
	'journalism/machines-and-memory',
	'journalism/luddites',
	'journalism/a-walker-in-the-city',
	'journalism/mar-musa-monastery-syria',
	'journalism/the-mani-greece',
	'journalism/silent-disco-a-quiet-night-out'
];

// Define your collections here - each becomes a /{name}/ route automatically.
// Adding a new collection: add an entry here + create src/lib/collections/{name}/
export const collections = [
	{
		name: 'journalism',
		label: 'Journalism'
	},
	{
		name: 'journal',
		label: 'Blog'
	}
];

// Edit this to alter the main nav menu. (Also used by the footer and mobile nav.)
export const navItems = [
	{
		title: 'Home',
		route: '/'
	},
	{
		title: 'Now',
		route: '/now'
	},
	{
		title: 'Writing',
		route: '/writing'
	},
	{
		title: 'Blog',
		route: '/journal'
	},
	{
		title: 'Journalism',
		route: '/journalism'
	},
	{
		title: 'About',
		route: '/about'
	}
];
