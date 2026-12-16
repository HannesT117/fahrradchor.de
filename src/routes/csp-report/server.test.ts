import { describe, it, expect, vi, afterEach } from 'vitest';
import type { RequestEvent } from './$types';
import { POST } from './+server';

const post = (body: string) =>
	POST({
		request: new Request('https://fahrradchor.de/csp-report', {
			method: 'POST',
			headers: { 'content-type': 'application/csp-report' },
			body
		})
	} as RequestEvent);

describe('POST /csp-report', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('logs the report and answers without content', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		const response = await post('{"csp-report":{"violated-directive":"script-src"}}');

		expect(response.status).toBe(204);
		expect(warn).toHaveBeenCalledWith('CSP violation', expect.stringContaining('script-src'));
	});

	it('truncates oversized reports', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		await post('x'.repeat(100_000));

		expect((warn.mock.calls[0][1] as string).length).toBeLessThanOrEqual(4096);
	});
});
