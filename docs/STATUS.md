# Estado em 21/12/2026

## Implementado localmente

- One-page estática, conteúdo em português, oito soluções, seis estudos conceituais com filtros e diálogos, comércio local, processo, sobre, FAQ, contato e privacidade.
- Chatbot e assistente pessoal aparecem apenas como possibilidades. Não há backend, integrações de chat, rastreadores nem formulário.
- Referência visual [Nocturno](https://nocturnoo.framer.website/) observada em Chrome via Playwright em desktop e celular. A escala do título, a sequência editorial e o objeto à direita orientaram o desenho. A direção The name as a monument, seed 786811396, foi adaptada para destacar a proposta comercial. Sem novo sorteio. Arte e mockups próprios.
- A inspeção estética inicial automatizada indicou 13 divergências e 5 alertas. Foram revistos tamanhos, margens, CTA e movimento. Mantivemos por decisão visual o título em três linhas, as divisórias, a numeração solicitada e ilustrações em vez de fotos ou vídeo. Não há aprovação integral dessa heurística. A movimentação foi confirmada separadamente no Playwright.
- Node 24.24.0 no diretório local ignorado, Astro 7.5.2, TypeScript 7.1.2, Tailwind CSS e plugin Vite 4.3.5, GSAP e ScrollTrigger 3.15.1, Lucide 1.94.0, ESLint 10.17.0, Prettier 3.10.3, Playwright 1.66.1, Wrangler 4.176.1, Lighthouse 13.9.1. Lockfile com origens registry.npmjs.org.

## Validação

npm run validate passou. tsc cobre arquivos TypeScript, ESLint cobre módulos MJS e o Astro compila os templates. Não foi instalado verificador extra de templates Astro.

Chrome local automatizado nas larguras 320, 360, 375, 390, 412, 430, 768, 1024, 1366, 1440 e 1920 px. Sem excesso horizontal ou erros de console detectados na matriz. Testados menu, Tab, Escape, âncoras, CTA de contato, troca de escultura, acordeão, seis filtros, seis modais, retorno de foco, movimento e acesso sem JavaScript. Sem validação em Safari ou dispositivos físicos.

| Lighthouse local | Desempenho | Acessibilidade | Boas práticas | SEO |   LCP | CLS |
| ---------------- | ---------: | -------------: | ------------: | --: | ----: | --: |
| Mobile           |         96 |            100 |           100 |  66 | 2,6 s |   0 |
| Desktop          |        100 |            100 |           100 |  66 | 0,5 s |   0 |

A prévia bloqueia indexação. O único item SEO reprovado foi is-crawlable. Em outro build local isolado com SITE_URL=https://localhost, canonical e sitemap conferidos, a medição exclusiva de SEO marcou 100 nos dois perfis. Nenhuma medição de produção. Resultados individuais, sujeitos a variação.

Capturas em screenshots/ e relatórios em .local/mobile.json, .local/desktop.json e .local/seo-*.json, fora do Git. Wrangler em simulação local reconheceu 15 arquivos e nenhum binding.

## Pendente

Confirmar WhatsApp comercial e origem HTTPS, rever textos e validar em aparelhos reais. GitHub e Cloudflare não foram acessados para autenticação ou verificação de contas. Skills Cloudflare e Wrangler e ferramenta MCP identificadas no ambiente. Nenhuma integração ou permissão configurada. Sem URL pública, push, deploy ou automação confirmada. Nenhum custo recorrente contratado. Ver o roteiro de revisão no README.

## Atualização do botão de contato

SVG monocromático de 20 px extraído de www.whatsapp.com. npm run validate passou nas 11 larguras. Centro vertical e destino #contato conferidos em 1440 e 390 px. O repositório remoto e o Worker já existem. Verificar o deploy automático após o push.

## Contato da seção 07

Título preservado. Instagram oficial em nova aba. WhatsApp apenas com ícone desativado até confirmação do número. npm run validate passou nas 11 larguras. Verificados o destino do Instagram e o espaçamento de 16 px, com empilhamento abaixo de 350 px.

## WhatsApp ativo

Número configurado em src/config.ts. Os quatro links usam wa.me com a mensagem de company.whatsappMessage. No computador, src/client.ts troca o destino para o WhatsApp Web, sem a página intermediária. No celular e sem JavaScript, permanece wa.me. WhatsApp e Instagram abrem em outra guia. tests/site.mjs confere os três casos. Pendente executar npm run validate com Node 24 após essa mudança.

## Projeto real na seção 02

Studio Fátima Pereira adicionado como primeiro projeto, identificado como real. Os outros seis continuam como demonstrações conceituais. A tela é uma ilustração, sem dados de clientes e sem link para o sistema. Citação do nome autorizada, segundo o responsável pelo projeto. npm run validate passou nas 11 larguras.

## Painel de impressão 3D na seção 02

Segundo projeto real, em implantação. Todos os cards da seção usam o mesmo formato, com imagem, título e categoria. A imagem do card é uma versão resumida do protótipo. A descrição aberta usa public/painel-impressao.webp, captura do protótipo com dados simulados. Nome do cliente, produtos e quantidade de máquinas foram trocados ou retirados, porque não há autorização registrada para citar o cliente. Sem link para o sistema nem para o protótipo. Tipos, lint, build e testes passaram nas 11 larguras.
