import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_DIRECTUS_API_URL: {
		public: true,
		static: true
	},
	PUBLIC_URL: {
		public: true,
		static: true
	}
});
