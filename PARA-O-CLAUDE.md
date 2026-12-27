Quero continuar este portfólio existente, sem redesenhar nem remover funcionalidades.

Leia primeiro LEIA-ME.md e AGENTS.md; examine package.json, src/styles.css e as páginas em src/routes.
O projeto utiliza React 19, TanStack Start, Tailwind CSS v4 e TypeScript.
A cópia já usa mídia local em public/media e execução Node.js; não precisa de conta Lovable.
Preserve verde/preto, Bricolage Grotesque nos títulos, Archivo complementar e Instrument Serif nos itálicos.
Mantenha as animações existentes: letras que mudam de peso com o cursor, a faixa verde contínua, título Noticioso/Nicioso com digitação, cabeçalho recolhível,
entrada suave das seções e contador de visualizações e curtidas (números em src/lib/thumbnail-stats.ts) com movimento reduzido respeitado.
Os clientes permanecem numa grade estática: não adicionar carrossel à seção de clientes.
Por decisão do dono, a home não tem carrossel de projetos: as thumbnails ficam numa grade de
destaque e os demais trabalhos na seção "Outros projetos" (capas quadradas em P&B que ganham
cor e mostram nome e ano no hover; 3 colunas, no máximo 6), com página própria em /projetos/$slug (dados em src/lib/projects.ts)
e lista completa em /projetos. Só material real do dono; fotos de terceiros ficam de fora.
Em projetos de identidade visual, não separar as peças por tema (sem títulos de grupo).
Mantenha os textos e as traduções PT/EN (as reportagens têm versão em inglês em src/lib/articles-en,
sempre com o aviso de tradução automática marcado com *), as reportagens hospedadas, o PDF e os links reais de contato.
Não invente projetos, números, preços, depoimentos, currículo ou retrato.
A página /thumbnails mantém abertura, galeria (12 por vez, "Ver mais", filtro por criador; dados em
src/lib/thumbnail-gallery.ts), faixa "Como aparece no feed" com thumbs se revezando,
faixa verde do vídeo pendente, números de views e curtidas e fechamento com 3 planos
(src/lib/thumbnail-plans.ts — Ouro, Diamante e Desafiante em 3 colunas, avulsa menor embaixo).
Não altere src/routeTree.gen.ts manualmente: a ferramenta o regenera.
Faça somente as mudanças que eu pedir a partir daqui e teste navegação, imagens e versão mobile.

- ZIP manual para a HostGator: antes de zipar, normalize permissões em `.output/public` (`find . -type f -exec chmod 644 {} +; find . -type d -exec chmod 755 {} +`). Se as imagens sumirem do ar, mande o site completo (com `media/`) em vez da atualização parcial.

- Deploy automático FUNCIONANDO (dez/2026): conta FTP `deploy@nicioso.com` com diretório `public_html`, segredos FTP_SERVER/FTP_USERNAME/FTP_PASSWORD/FTP_DIR=./. Cada push na main publica sozinho; não mande mais ZIP, a não ser que o deploy falhe.

## Propostas comerciais (/p/<slug>) — dez/2026
- Dados: `propostas/<slug>.md` (frontmatter + texto). `scripts/propostas.mjs` gera `public/p-dados/<slug>.json` (gitignored) antes de dev/build; com `senha`, grava cifrado (AES-GCM/PBKDF2); vencida, grava sem conteúdo.
- Página: `src/routes/p.$slug.tsx` (ssr: false). Monta a proposta com as PEÇAS REAIS do site (Navbar, Hero, StatsMarquee, AboutSection, PlanCards/SingleThumbOffer/PlanTerms, Footer), que aceitam props para o conteúdo da proposta. O dono recusou duas versões que só imitavam o site ("ficou num limbo"): não criar visual próprio para a proposta; seções novas seguem os padrões existentes (título font-black + itálico, cards do "Como funciona", área de contato verde). Conteúdo fixo em `src/lib/propostas.ts`; sempre em português (`FixedLanguage`).
- Topo da proposta: prévia ilustrativa do canal do cliente (`CanalMockup`: banner opcional `bannerCliente`, `fotoCliente`, `thumbsAtuais` ou espaços vazios). Com `thumbTeste`, ela abre a grade em destaque (largura toda, borda verde, etiqueta "Nova" e brilho animado `.pp-brilho`) e as 3 atuais ficam em linha embaixo; sem ela, grade 2x2; o retrato do dono fica na trajetória (`AboutSection compact portrait`). Depois dos cases, botão "Ver mais thumbs" (abre /thumbnails em nova aba). Sem botões de PDF (o dono não quer). Todo título da proposta usa `Titulo` (parte forte com `WeightText heavy`, que reage ao cursor, + destaque em serifada itálica verde), como no site.
- PADRÃO DE ATENDIMENTO (combinado com o dono, dez/2026): ele manda canal, apelido, vídeos por mês, imagens (foto, banner, thumbs atuais, thumb de teste e a original, se houver) e observações; eu faço o resto, conforme `propostas/LEIA-ME.md`:
  1. `bun run nova-proposta "Nome"`.
  2. Imagens convertidas para webp em `public/media/propostas/<slug>/` (foto 400×400; banner com 2048 de largura; thumbs 1280×720, qualidade ~82, com Pillow). Permissões 644.
  3. Texto de 3 parágrafos: o que o canal já tem, o problema e o que a proposta faz. Escrito a partir das observações dele; não inventar números do canal. O container não abre o YouTube, então trabalho com os prints que ele mandar.
  4. Plano indicado pelo ritmo: até ~5 vídeos/mês → ouro; 6–10 → diamante; 11–15, ou se ele quiser testes A/B → desafiante; mais de 15 → `planoSobMedida` (nome do canal; preço confirmado com o dono). O motivo vai numa frase.
  5. Validade padrão de 15 dias. Build, prints no computador, no celular e no PDF, depois commit/push; mandar o link para ele.
- Planos: os mesmos da página de thumbs (`THUMBNAIL_PLANS` + avulsa), pedido do dono. `planos` no .md só para exceções.
- Ordem (combinada com o dono): topo → "Fiz uma thumb para você" (só com thumb de teste) → por que → objetivo/etapas → cases (thumbs escolhidas por canal, `cases` no .md ou `CASES_PADRAO`) → planos → trajetória → contato. A trajetória fica depois do preço de propósito.
- Impressão ("Baixar PDF"): o Chrome avalia media queries com a largura do papel padrão, então o layout de PDF usa variantes `print:` explícitas (inclusive nos componentes compartilhados) e o bloco `@media print` no fim de `src/styles.css` (`.pp-secao` = uma página, `.pp-compacto` = zoom para caber).
- Estático: `spa` do TanStack gera `/_shell.html` (maskPath `/p/_shell`); o `.htaccess` reescreve `/p/<slug>` para ele e manda `X-Robots-Tag: noindex`.
- Nova proposta: `bun run nova-proposta "Nome" [link]` (link padrão `nome-mêsano`, ex. ana-dez26; sem códigos aleatórios, a pedido do dono). O formulário que o dono preenche está em propostas/LEIA-ME.md. Ritmo acima de 15 vídeos/mês → `planoSobMedida` (entra ao lado dos 2 maiores planos; preço sempre confirmado com o dono). Banners e fotos de canal vêm de yt3.googleusercontent.com (liberado no ambiente). Idioma: `idioma: en` deixa a proposta toda em inglês (textos próprios via `tr()` em p.$slug.tsx, constantes *_EN em src/lib/propostas.ts, componentes do site pelo dicionário de translations.ts); preços continuam em R$ até o dono decidir outra moeda. Aba do navegador: `useAbaDaProposta` (muda o título quando a pessoa sai da aba). Nunca linkar /p/ no site nem bloquear /p/ no robots.txt.
- Duda (proposta já enviada): foto em public/media/propostas/duda-lw9pbz/foto.webp (recorte provisório do PDF); thumbs atuais tiradas do YouTube dela (atual-1..3); plano indicado Diamante e validade até 29/12/2026 a pedido do dono. A Duda é a proposta-simulação do modelo: o teste.webp dela é uma thumb da Sofia (Valorant), publicada a pedido do dono só para avaliar o resultado final. Depois de aprovado o modelo, o dono manda dados novos e se cria outra proposta.
- JB Sniper (/p/jhonny-dez26, cliente Jhonny): Plano JB sob medida, R$ 900/mês por 30 thumbs com entrega em 24h, preço confirmado pelo dono em 15/12/2026.
- Propostas de SITE (dez/2026): `tipo: site` no .md troca as seções (mesmas peças do site): topo com janela de navegador (print atual ou `mockup` da pasta, com etiqueta "Novo") → por que + "Como o site está hoje" (`prints`: imagem + legenda) → diagnóstico (`diagnostico` em grupos + `custo`) → objetivo/etapas (`etapas` com `quando`, `prazo`) → escopo (`escopo`, `foraDoEscopo`) → "A marca eu já conheço" (`projeto`: slug de src/lib/projects.ts) → pacotes (`planos` obrigatório; `precoCheio` mostra valor cheio riscado e "Desconto de amigo"; `unidade: /mês` só na manutenção) + `custosFixos` + `pagamento` → trajetória → contato.
- Maracayá (/p/maracaya-dez26): site, Essencial R$ 700 (cheio R$ 1.000), Completo R$ 1.050, manutenção R$ 60/mês, 50/50 via Pix, prazo 2 semanas. Valores sugeridos pelo Claude a partir de "uns R$ 700"; confirmar com o dono antes de publicar.

## Design esportivo (/sports) — dez/2026
Página oculta (noindex, sem link no site) para candidaturas em clubes, em ES (padrão), EN e PT; `?lang=pt|en|es` escolhe o idioma do link. Textos em `src/lib/sports.ts`; galerias por tipo em `GALLERIES` (Goiás, Cruzeiro e 442FX; "trends" primeiro), com recortes do mídia kit em `public/media/sports/`. CVs em `public/cv` (ES e EN) e `public/media` (PT). O seletor do resto do site segue só PT/EN.
Ordem das artes: o dono edita em `/sports-editor` (grava `src/lib/sports-order.json` direto na main com o token dele). Antes de mexer no repositório, `git pull`.
