import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	build: {
		rollupOptions: {
			input: {
				index: 'index.html',
				accueil: 'accueil.html',
				offres: 'liste_offres.html',
				connexion: 'connexion.html',
				dashboard: 'dashboard.html',
				detailsAgence: 'details_agence.html',
				detailsOffres: 'details_offres.html',
				annonce: 'form_annonce.html',
				agences: 'liste_agence.html',
			},
		},
	},
});