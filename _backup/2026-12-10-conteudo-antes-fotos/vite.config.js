import { defineConfig } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  server: {
    port: 5173,
    open: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sobre: resolve(__dirname, 'sobre/index.html'),
        orientacaoFamiliar: resolve(__dirname, 'servicos/orientacao-familiar/index.html'),
        planejamentoEstrategico: resolve(__dirname, 'servicos/planejamento-estrategico-de-caso/index.html'),
        conciergeSaudeMental: resolve(__dirname, 'servicos/concierge-em-saude-mental/index.html'),
      },
    },
  },
});
