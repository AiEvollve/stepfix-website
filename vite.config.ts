import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [react()], server: { host: true }, ssr: { noExternal: ['lucide-react', 'react-router-dom'] } });
