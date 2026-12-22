import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Trocar pelo domínio de vocês (usado na imagem de preview do link)
  site: 'https://seu-dominio.com.br',
  vite: { plugins: [tailwindcss()] },
});
