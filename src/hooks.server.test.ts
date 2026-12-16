import { describe, it, expect, vi } from 'vitest';
import type { RequestEvent } from '@sveltejs/kit';

vi.mock('$app/env/private', () => ({
	INTERNAL_TOKEN: 'secret'
}));

import { handle } from './hooks.server';

const createEvent = (path: string, cookieToken?: string, method = 'GET') => {
	const cookies = new Map<string, string>();
	if (cookieToken) cookies.set('token', cookieToken);
	const set = vi.fn((name: string, value: string) => cookies.set(name, value));

	return {
		event: {
			url: new URL(`https://fahrradchor.de${path}`),
			request: new Request(`https://fahrradchor.de${path}`, { method }),
			cookies: { get: (name: string) => cookies.get(name), set }
		} as unknown as RequestEvent,
		set
	};
};

const resolve = vi.fn(async () => new Response('ok'));

const run = (event: RequestEvent) =>
	Promise.resolve(handle({ event, resolve })).catch(
		(error: unknown) => error as { status: number }
	);

describe('handle', () => {
	it('passes public routes through without a token', async () => {
		const { event } = createEvent('/konzerte');

		const response = await run(event);

		expect(response).toBeInstanceOf(Response);
	});

	it('redirects internal page requests without a token', async () => {
		const { event } = createEvent('/intern/liedauswahl');

		const result = await run(event);

		expect(result).toMatchObject({ status: 307, location: '/' });
	});

	it('rejects internal form actions without a token', async () => {
		resolve.mockClear();
		const { event } = createEvent('/intern/liedauswahl', undefined, 'POST');

		await run(event);

		expect(resolve).not.toHaveBeenCalled();
	});

	it('rejects a wrong token', async () => {
		const { event } = createEvent('/intern/liedauswahl?token=wrong', 'also-wrong');

		const result = await run(event);

		expect(result).toMatchObject({ status: 307 });
	});

	it('accepts the token from the query and stores it in a cookie', async () => {
		const { event, set } = createEvent('/intern/liedauswahl?token=secret');

		const response = await run(event);

		expect(response).toBeInstanceOf(Response);
		expect(set).toHaveBeenCalledWith('token', 'secret', { path: '/intern' });
	});

	it('accepts the token from the cookie for form actions', async () => {
		const { event } = createEvent('/intern/liedauswahl', 'secret', 'POST');

		const response = await run(event);

		expect(response).toBeInstanceOf(Response);
	});
});
