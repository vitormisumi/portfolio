import { PUBLIC_DIRECTUS_API_URL } from '$app/env/public';
import { createDirectus, rest } from '@directus/sdk';

function getDirectusInstance(fetch: any) {
	const options = fetch ? { globals: { fetch } } : {};
	const directus = createDirectus(PUBLIC_DIRECTUS_API_URL, options).with(rest());
	return directus;
}

export default getDirectusInstance;
