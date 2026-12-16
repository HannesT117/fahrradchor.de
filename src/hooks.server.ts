import { INTERNAL_TOKEN } from '$app/env/private';
import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';

const INTERNAL_PATH = '/intern';

const isInternal = (pathname: string) =>
	pathname === INTERNAL_PATH || pathname.startsWith(`${INTERNAL_PATH}/`);

export const handle: Handle = async ({ event, resolve }) => {
	if (!isInternal(event.url.pathname)) {
		return resolve(event);
	}

	const authorized =
		event.url.searchParams.get('token') === INTERNAL_TOKEN ||
		event.cookies.get('token') === INTERNAL_TOKEN;

	if (!authorized) {
		redirect(307, '/');
	}

	event.cookies.set('token', INTERNAL_TOKEN, { path: INTERNAL_PATH });

	return resolve(event);
};
