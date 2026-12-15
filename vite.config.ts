import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	build: {
		rollupOptions: {
			input: {
				index: 'index.html',
				connexion: 'templates/connexion.html',
				dashboard: 'templates/dashboard.html',
				annonce: 'templates/form_annonce.html',
			},
		},
	},
});