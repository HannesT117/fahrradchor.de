import type { RequestHandler } from './$types';

const MAX_LOGGED_LENGTH = 4096;

export const prerender = false;

export const POST: RequestHandler = async ({ request }) => {
	const report = await request.text();
	console.warn('CSP violation', report.slice(0, MAX_LOGGED_LENGTH));

	return new Response(null, { status: 204 });
};
