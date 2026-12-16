import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	BLOB_READ_WRITE_TOKEN: {},
	INTERNAL_TOKEN: {},
	PUBLIC_HIGHLIGHT_COUNT: {
		public: true,
		static: true,
		schema: (value) => Number(value) || 5
	}
});
