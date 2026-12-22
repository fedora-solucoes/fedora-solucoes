# Fedora Soluções

Site institucional estático em português para uma empresa de tecnologia de Americana e região. O Studio Fátima Pereira e o Painel de impressão 3D são projetos reais. Os outros seis são estudos conceituais. As telas, o QR ilustrativo e a placa NFC não realizam operações comerciais.

## Execução local

Use Node 24.24.0 e npm. Neste workspace Windows há uma cópia local do executável Node com hash SHA-256 verificado. Ela não é versionada. Para usá-la na sessão atual de PowerShell, execute na raiz do projeto

```powershell
$env:Path = "$PWD\.local;$env:Path"
$env:ASTRO_TELEMETRY_DISABLED = "1"
$env:WRANGLER_SEND_METRICS = "false"
node -v
npm.cmd run dev
```

O servidor de desenvolvimento exibe a URL no terminal. Para uma instalação limpa, use Node 24 com npm correspondente e execute `npm ci --ignore-scripts --registry=https://registry.npmjs.org`. O navegador Chrome já instalado atende aos testes. Não é necessário baixar navegadores adicionais. No Windows, npm.cmd do Node global pode usar o próprio Node 22 para tarefas internas. Para instalar com o Node local, use `node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" ci --ignore-scripts --registry=https://registry.npmjs.org`.

| Comando                    | Função                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| npm run check              | TypeScript strict dos arquivos .ts                                                        |
| npm run lint               | ESLint dos módulos .mjs                                                                   |
| npm run format             | Prettier nos formatos suportados. Astro fica fora por não haver plugin adicional          |
| npm run build              | Gera dist com páginas, estilos, scripts e assets                                          |
| npm run preview            | Serve o último build                                                                      |
| npm test                   | Abre prévia isolada do build na porta 4357, executa Playwright e salva screenshots locais |
| npm run validate           | Verifica tipos, lint, build e testes                                                      |
| node scripts/sculpture.mjs | Recria as três formas WebP localmente usando o Chrome                                     |

Para medir o build, inicie a prévia e execute o Lighthouse local em outro terminal. Ajuste a porta se necessário. Para desktop acrescente `--preset=desktop`.

```powershell
.\node_modules\.bin\lighthouse.cmd http://127.0.0.1:4321/ --chrome-flags="--headless --disable-background-networking" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=.local/mobile.json
```

## Manutenção

- src/pages/index.astro contém as seções, a navegação e os metadados. src/components contém os mockups e ícones Lucide.
- src/config.ts centraliza marca, navegação e WhatsApp. Use apenas dígitos com DDI e DDD após confirmar o número. Enquanto vazio, o CTA aponta para contato.
- src/data.ts reúne soluções, projetos, etapas e FAQ. Mantenha os índices sincronizados com Mock.astro e os filtros.
- src/styles/site.css define os tokens em :root, estilos e breakpoints. Manrope é distribuída localmente sob OFL em public/Manrope-OFL.txt, obtida do [Google Fonts](https://github.com/google/fonts/tree/main/ofl/manrope). A fonte serifada usa fontes do sistema.
- src/client.ts controla diálogos, filtros, menu e animações. Use ?motion=off para desativar movimento. ?motion=on usa o modo padrão e preserva a preferência do sistema por movimento reduzido.
- As esculturas foram renderizadas por código para evitar WebGL no aparelho. Os mockups são HTML e SVG embutidos, sem downloads adicionais. Ao mudar a arte, revise também public/capa.jpg.
- SITE_URL deve ser uma origem HTTPS pública confirmada, sem caminho, fornecida ao processo de build. Sem ela, a prévia usa noindex, robots restritivo, sitemap vazio e omite canonical e URLs sociais.

## Publicação futura para revisão

Nenhuma etapa remota foi executada. Antes de prosseguir, confirmar contato, origem, política de privacidade e autorização de publicação. Revisar o plano gratuito e interromper se houver custo ou necessidade de cobrança.

1. Auditar novamente o histórico e os arquivos rastreados. Conferir a disponibilidade de fedora-solucoes no GitHub, sem sobrescrever repositórios. Se aprovado, criar repositório público vazio com a descrição “Site institucional da Fedora Soluções — Desenvolvimento de sites, sistemas e soluções digitais.” e enviar main após revisão.
2. Verificar disponibilidade do Worker fedora-solucoes e do subdomínio workers.dev da conta. Usar Workers Static Assets com o wrangler.jsonc da raiz, sem bindings. Conferir a URL antes de definir SITE_URL no ambiente de build.
3. No Workers Builds, importar apenas o repositório autorizado, selecionar main como produção, raiz do projeto, Node 24.24.0, build `npm run build` e publicação `npx wrangler deploy` usando o Wrangler do lockfile. Desativar prévias de outras branches se desnecessárias. O arquivo Wrangler sozinho não estabelece essa conexão.
4. Após aprovação explícita, validar a primeira publicação e o disparo remoto com uma mudança útil em main. Conferir hash, log, HTTPS, caminhos, WhatsApp, canonical, Open Graph, sitemap, robots, Lighthouse e navegação em aparelho real. Confirmar que o build ocorre na infraestrutura remota.

Referências para revisão [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) e [Static Assets](https://developers.cloudflare.com/workers/static-assets/get-started/).
