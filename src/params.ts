import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	lang: (param: string) => (param === 'pt' || param === 'en' ? param : undefined)
});
