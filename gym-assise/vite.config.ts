import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Tout est réuni dans un seul dist/index.html (polices comprises) : aucun accès réseau,
// et le fichier s'ouvre aussi d'un double-clic dans un navigateur.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { target: 'chrome87', assetsInlineLimit: 10_000_000 },
});
