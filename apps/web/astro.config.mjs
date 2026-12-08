// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://puholet-sketch.github.io',
  base: '/TITAN/',
  vite: {
    plugins: [tailwindcss()],
  },
});
