import { describe, it, expect } from 'vitest';
import { voterId, toVoterIds } from './voterId';

describe('voterId', () => {
	it('does not contain the name', () => {
		expect(voterId('Alice Müller', 'secret')).not.toContain('Alice');
	});

	it('is stable for the same name and secret', () => {
		expect(voterId('Alice', 'secret')).toBe(voterId('Alice', 'secret'));
	});

	it('ignores case and surrounding whitespace', () => {
		expect(voterId('  alice ', 'secret')).toBe(voterId('Alice', 'secret'));
	});

	it('depends on the secret', () => {
		expect(voterId('Alice', 'secret')).not.toBe(voterId('Alice', 'other'));
	});
});

describe('toVoterIds', () => {
	it('replaces legacy plain names with voter ids', () => {
		expect(toVoterIds(['Alice'], 'secret')).toEqual([voterId('Alice', 'secret')]);
	});

	it('keeps existing voter ids unchanged', () => {
		const id = voterId('Alice', 'secret');

		expect(toVoterIds([id], 'secret')).toEqual([id]);
	});
});
