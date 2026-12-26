# MAGLIA — Diretrizes de identidade para desenvolvimento do site

## 1. Fonte de verdade
A referência visual é a apresentação de identidade da Maglia (agosto de 2026), com a atualização de cor aprovada posteriormente, e o arquivo oficial de logos fornecidos pelo cliente. Esta documentação guia o desenvolvimento, mas **não autoriza redesenhar nem reinterpretar a marca**. O site em construção no Webflow é a referência de layout a ser reproduzida seção por seção.

## 2. Conceito e posicionamento
Maglia: escritório boutique de estratégias em saúde mental. O nome vem de “malha”: integrar informações, pessoas, decisões e recursos para transformar jornadas fragmentadas em percursos mais claros e coerentes. A linguagem equilibra sofisticação e acolhimento, clareza e profundidade, estrutura e sensibilidade. A ideia-chave da identidade é transformar complexidade em direção.

## 3. Cores — versão atualizada e aprovada
A apresentação de agosto de 2026 é uma referência anterior à atualização da cor **Vínculo**. Para o site, a paleta vigente é:
- **Fundamento** — azul-marinho `#1C2442`: estrutura, confiança, direção.
- **Vínculo** — rosa `#AF5656`: humanidade, proximidade e sensibilidade. **Esta é a cor aprovada e obrigatória para o site.**
- **Amparo** — neutro quente `#EEE5D6`: sustentação e serenidade.
- **Clareza** — cinza claro `#E8E8E8`: respiro e organização.

**Regra de prevalência:** onde a apresentação antiga mostrar a cor vinho `#631A1A`, interpretar como referência histórica **substituída** pelo rosa `#AF5656`. Não usar `#631A1A` na implementação do site, nem sugerir uma reconciliação de cores. As outras cores permanecem como definidas no manual.

Criar tokens CSS centralizados, por exemplo:
```css
:root {
  --color-foundation: #1C2442;
  --color-bond: #AF5656;
  --color-support: #EEE5D6;
  --color-clarity: #E8E8E8;
}
```
Não inventar novas cores institucionais sem aprovação.

## 4. Tipografia
A apresentação (página 34) indica:
- Primária: **Bomboniere** (títulos, chamadas editoriais).
- Secundária: **Supreme** (textos, navegação, conteúdos).

Não substituir por fontes parecidas como se fossem oficiais. Antes de aplicá-las, solicitar os arquivos legalmente licenciados para uso web (preferencialmente WOFF2). Até lá, usar fontes temporárias explicitamente marcadas como placeholders, sem alterar o design aprovado.

## 5. Logo e símbolo
Usar os arquivos originais fornecidos, preservando proporções, margens, formas e cores. O logo horizontal combina símbolo e palavra; a versão vertical prioriza o símbolo em composições com mais respiro. Não recriar em CSS, não gerar com IA, não esticar e não alterar contornos. Converter PDF em SVG somente quando a conversão preservar fidelidade e for conferida visualmente.

O símbolo representa a integração entre pessoa acompanhada, rede de apoio e rede de cuidado, articuladas pela Maglia. A letra “m” é uma leitura secundária e subjetiva; não deve ser forçada como elemento visual dominante.

## 6. Elementos e texturas
Formas orgânicas, camadas, percursos, espaços negativos e conexões. Evitar ícones literais/genéricos de cérebro, coração ou estetoscópio. Os arquivos de textura enviados (`textura.png` e `Txt3.png`) são ativos de marca; não redesenhar, distorcer ou colorir sem orientação. Preservar as origens e registrar os arquivos usados.

## 7. Fotografia
Tom realista, editorial e sofisticado, humano sem ser sentimentalista. Priorizar respiro e composição natural. As imagens do manual são referências de direção de arte; verificar direitos/licenças antes de publicá-las no site.

## 8. Interface e motion
Site minimalista, editorial, sofisticado e acolhedor. Priorizar hierarquia tipográfica, espaços negativos generosos e alto contraste de leitura. Interações discretas e com propósito; a biblioteca GSAP está disponível para animações mais complexas, especialmente as sete etapas do método. Respeitar `prefers-reduced-motion` e acessibilidade do teclado. Otimizar performance e responsividade.

## 9. Regras obrigatórias de implementação
1. Trabalhar seção por seção, replicando as telas aprovadas do Webflow com máxima fidelidade, sem inventar novos layouts.
2. Não modificar outras seções já aprovadas sem autorização explícita.
3. Não publicar, configurar DNS ou alterar o domínio; desenvolver apenas em `localhost` até aprovação.
4. Para alterações maiores, explicar o plano e criar versão recuperável no Git antes de editar.
5. Separar conteúdo, estilos e scripts, utilizar componentes/estilos reutilizáveis quando fizer sentido.
6. Antes de gerar ou substituir logo, ícone, foto ou textura, consultar os arquivos originais e solicitar aprovação.
7. Não tratar o site como prestação de psicoterapia direta por padrão; respeitar o posicionamento do escritório de estratégias em saúde mental.
8. Não inventar dados da empresa, depoimentos, credenciais, promessas clínicas nem descrições de serviços.
9. Validar comportamento desktop, tablet e mobile antes de dar uma seção por concluída.

## 10. Ativos a organizar no repositório
- `brand/originals/`: apresentações e originais enviados, sem alterações.
- `public/assets/logos/`: versões web autorizadas do logo.
- `public/assets/textures/`: texturas fornecidas.
- `public/assets/images/`: fotografias autorizadas.
- `public/assets/icons/`: ícones aprovados.
- `src/styles/`: tokens globais e estilos.

## 11. Questões pendentes antes da implementação visual
- Obter fontes Bomboniere e Supreme licenciadas para web.
- Definir variação específica do logo para header claro/escuro.
- Receber screenshot do header/hero aprovado no Webflow.
