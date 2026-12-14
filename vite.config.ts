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
								// SvelteKit does not hash ModeWatcher's initial-mode inline script
								// injected via {@html}; update this hash if mode-watcher changes.
								'script-src': [
									'self',
									'https://umami.vitormisumi.com',
									'sha256-Cr3r+iKjDTUxJaxM3r/Iq0ow6clOB9AqoT6j0wMFMIM='
								],
								'script-src-attr': ['none'],
								'style-src': ['self', 'unsafe-inline', 'https://fonts.googleapis.com'],
								'font-src': ['self', 'https://fonts.gstatic.com'],
								'img-src': ['self', 'data:', 'https://directus.vitormisumi.com'],
								'connect-src': [
									'self',
									'https://directus.vitormisumi.com',
									'https://umami.vitormisumi.com',
									'https://api.web3forms.com',
									'https://api.iconify.design',
									'https://api2.iconify.design'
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
