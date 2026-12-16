import adapter from '@sveltejs/adapter-vercel';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		mdsvex({
			extensions: ['.md', '.svx'],
			templates: {
				default: new URL('./src/lib/MarkdownLayout.svelte', import.meta.url),
				konzert: new URL('./src/lib/KonzerteLayout.svelte', import.meta.url)
			}
		}),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			preprocess: [vitePreprocess()],
			adapter: adapter({
				regions: ['fra1']
			}),
			csp: {
				directives: {
					'script-src': ['self']
				},
				reportOnly: {
					'script-src': ['self'],
					'report-uri': ['/csp-report']
				},
				mode: 'auto'
			}
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}'],
		environment: 'jsdom',
		globals: true
	}
});
