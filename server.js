// Starts the built site. `npm start` runs this, here and on Coolify.
//
// It adds one thing to the server SvelteKit builds: it tells browsers to ask
// for a new version of a page on every visit. SvelteKit sends its prerendered
// pages with a date but no instruction, so browsers guess how long to keep
// them (often a tenth of the page's age), and a returning visitor sees the old
// page after a deploy. `hooks.server.js` can't do this: prerendered pages are
// sent before it runs.
//
// Pictures, fonts, scripts and styles are left alone, so Cloudflare and
// browsers go on keeping those.
import { server } from './build/index.js';

/** Pages, and the data and text files that change with them */
function changesOnDeploy(/** @type {string} */ url) {
	const file = url.split('?')[0].split('/').pop() ?? '';
	return !file.includes('.') || /\.(html|json|xml|txt|yml)$/i.test(file);
}

const http = server?.server;

if (http) {
	// First in line, so that a header set later by the site itself still wins
	http.prependListener('request', (req, res) => {
		if (changesOnDeploy(req.url ?? '/')) res.setHeader('cache-control', 'no-cache');
	});
} else {
	// Better a site with stale pages than no site
	console.warn('server.js: no HTTP server found, so pages are sent without cache-control');
}
