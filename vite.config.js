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
        profissionais: resolve(__dirname, 'profissionais/index.html'),
        conteudo: resolve(__dirname, 'conteudo/index.html'),
        conteudo1: resolve(__dirname, 'conteudo/como-avaliar-opcoes-sem-promessas-absolutas/index.html'),
        conteudo2: resolve(__dirname, 'conteudo/como-conversar-sobre-ajuda-respeitando-a-autonomia/index.html'),
        conteudo3: resolve(__dirname, 'conteudo/o-que-a-maglia-faz-e-o-que-nao-faz/index.html'),
        conteudo4: resolve(__dirname, 'conteudo/o-que-acontece-no-primeiro-contato-com-a-maglia/index.html'),
        conteudo5: resolve(__dirname, 'conteudo/quando-cada-profissional-acompanha-uma-parte/index.html'),
        conteudo6: resolve(__dirname, 'conteudo/uma-indicacao-e-apenas-o-inicio-do-percurso/index.html'),
        orientacaoFamiliar: resolve(__dirname, 'servicos/orientacao-familiar/index.html'),
        planejamentoEstrategico: resolve(__dirname, 'servicos/planejamento-estrategico-de-caso/index.html'),
        conciergeSaudeMental: resolve(__dirname, 'servicos/concierge-em-saude-mental/index.html'),
      },
    },
  },
});
