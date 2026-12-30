import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import devGuestbook from './server/devGuestbook.js';

// https://vite.dev/config/
export default defineConfig({
  // switch to "/" for dev
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss(), devGuestbook()],
});
