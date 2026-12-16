import adapter from '@sveltejs/adapter-vercel';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			preprocess: [
				mdsvex({
					extensions: ['.md', '.svx'],
					layout: {
						konzert: join(import.meta.dirname, 'src/lib/KonzerteLayout.svelte'),
						_: join(import.meta.dirname, 'src/lib/MarkdownLayout.svelte')
					}
				}),
				vitePreprocess()
			],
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
