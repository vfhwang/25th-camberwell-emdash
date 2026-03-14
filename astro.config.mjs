import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://25thcamberwell.netlify.app',
	vite: {
		plugins: [tailwindcss()],
	},
});
