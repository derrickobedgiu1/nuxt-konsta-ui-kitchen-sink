import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/eslint'
	],
	ssr: false,
	devtools: {
		enabled: false
	},
	css: ['~/assets/css/main.css'],
	build: {
		transpile: ['konsta']
	},
	compatibilityDate: '2025-07-15',
	vite: {
		optimizeDeps: {
			include: [
				'framework7-icons/vue'
			]
		},
		plugins: [tailwindcss()]
	},
	eslint: {
		config: {
			stylistic: {
				commaDangle: 'never',
				braceStyle: '1tbs',
				indent: 'tab',
				semi: true
			}
		}
	}
});
