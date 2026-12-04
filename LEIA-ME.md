# Nicioso — exportação completa

Cópia do site de 1 de dezembro de 2026 para continuar no Claude e hospedar fora da Lovable.
O site original não foi alterado. Esta é uma aplicação React/TanStack Start, não um HTML isolado.

## Abrir e testar

Instale Node.js 22.12 ou mais recente e Bun. Extraia o ZIP e, nesta pasta, execute:

```sh
bun install
bun run dev
```

Abra http://localhost:3000. Para gerar a versão de produção e executá-la:

```sh
bun run build
bun run start
```

## Hospedar

Use um serviço com suporte a Node.js (como Render, Railway ou um VPS).
Comando de instalação: `bun install`; construção: `bun run build`; inicialização: `bun run start`.
Para enviar uma versão já construída a um servidor Node, mantenha a pasta `.output` inteira,
não apenas seus arquivos públicos. Defina a porta pela variável `PORT` quando o serviço solicitar.
Uma hospedagem que aceita apenas arquivos HTML não executa esta versão: peça ao Claude uma
conversão para hospedagem estática, preservando as páginas e a navegação, se esse for seu destino.

## O que está incluído

- Todas as páginas, textos, estilos e animações; tradução PT/EN; testes e configurações.
- Imagens de thumbnails, logos, clientes, reportagens e o PDF do portfólio em `public/media`.
- As referências de mídia da cópia apontam para os arquivos locais; não dependem da entrega de imagens da Lovable.
- `MEDIA-INVENTARIO.json` relaciona as referências originais às cópias locais.
- A configuração de execução usa plugins públicos e destino Node.js, sem o configurador da Lovable.

Não foram incluídos segredos, histórico Git, dependências instaladas nem arquivos de construção.
As fontes continuam carregando pelo Google Fonts; links WhatsApp, Behance e fontes de reportagens
continuam externos. Não há banco de dados nem login conectado neste projeto.
Os espaços “em breve”, retrato pendente e currículo pendente permanecem como estavam.
Não há um vídeo de destaque real configurado ainda.

## Continuar no Claude

Envie este ZIP e o texto em `PARA-O-CLAUDE.md`. Se a interface não aceitar ZIP,
extraia a pasta e forneça os arquivos em uma ferramenta que permita trabalhar com projetos.
A cópia não sincroniza alterações automaticamente com a Lovable.

## Publicação automática (HostGator)

O site é publicado como arquivos estáticos (HTML pronto), sem precisar de Node.js no servidor.

- `bun run build:static` gera o site em `.output/public` (todas as páginas pré-renderizadas,
  mais o `.htaccess` para o Apache).
- A cada envio para a branch `main`, o GitHub Actions (`.github/workflows/publicar.yml`)
  roda os testes, gera o site e envia por FTP para a HostGator.
- Segredos necessários no GitHub (Settings → Secrets and variables → Actions):
  `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` e, se a conta FTP já abrir na pasta do site,
  `FTP_DIR` com o valor `./` (o padrão é `public_html/`).
- Sem os segredos, o fluxo só gera e testa o site, sem publicar.
