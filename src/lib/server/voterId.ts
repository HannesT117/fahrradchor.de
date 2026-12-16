import { createHmac } from 'node:crypto';

const VOTER_ID_PATTERN = /^[0-9a-f]{64}$/;

export const voterId = (name: string, secret: string) =>
	createHmac('sha256', secret).update(name.trim().normalize('NFC').toLowerCase()).digest('hex');

export const toVoterIds = (people: string[], secret: string) =>
	people.map((entry) => (VOTER_ID_PATTERN.test(entry) ? entry : voterId(entry, secret)));
