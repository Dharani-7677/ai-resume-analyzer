import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // <-- நம்ம Tailwind v4 கம்பைலர் மேஜிக் லைன்!

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- விட் பண்டல்குள்ள டெயில்விண்ட்டை இன்ஜெக்ட் பண்றோம்
  ],
});