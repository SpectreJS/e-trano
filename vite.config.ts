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
				detailsAgence: 'templates/details_agence.html',
				detailsOffres: 'templates/details_offres.html',
				annonce: 'templates/form_annonce.html',
				agences: 'templates/liste_agence.html',
			},
		},
	},
});