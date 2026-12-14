import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
	plugins: [
		sveltekit({
			alias: { $lib: 'src/lib' },
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: 'index.html',
				precompress: false,
				strict: true
			}),
			...(command === 'build'
				? {
						csp: {
							mode: 'hash' as const,
							directives: {
								'default-src': ['self'],
								'script-src': ['self', 'https://umami.vitormisumi.com'],
								'script-src-attr': ['none'],
								'style-src': ['self', 'unsafe-inline', 'https://fonts.googleapis.com'],
								'font-src': ['self', 'https://fonts.gstatic.com'],
								'img-src': ['self', 'data:', 'https://directus.vitormisumi.com'],
								'connect-src': [
									'self',
									'https://umami.vitormisumi.com',
									'https://api.web3forms.com',
									'https://api.iconify.design',
									'https://api.simplesvg.com',
									'https://api.unisvg.com'
								],
								'form-action': ['self', 'https://api.web3forms.com'],
								'object-src': ['none'],
								'base-uri': ['self']
							}
						}
					}
				: {})
		})
	]
}));
