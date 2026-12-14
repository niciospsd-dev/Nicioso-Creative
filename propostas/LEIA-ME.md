# Propostas comerciais

Cada arquivo `.md` desta pasta é uma proposta, publicada em `https://nicioso.com/p/<slug>`.
As páginas não aparecem no menu, na home, em links internos nem no Google (noindex).

1. `bun run nova-proposta "Nome do cliente"` cria o arquivo com um código aleatório e mostra o link.
2. Preencha o arquivo: nomeCliente, apelido, fotoCliente e o texto (2 a 3 parágrafos, com **negrito** e *itálico*).
   Opcionais: `senha`, `validade` (AAAA-MM-DD), `planos` e `cases` (thumbs escolhidas para o cliente;
   sem isso, entram Jovirone e Nicole, de LoL, e Sofia, de Valorant).
   Também opcionais: `bannerCliente` (banner do canal, na prévia do topo), `thumbsAtuais` (thumbs atuais do canal do cliente: aparecem na prévia do topo e em "Como o canal está hoje")
   e `antes` dentro de um case (thumbs antigas daquele canal, mostradas como "Antes" e "Depois").
3. Coloque a foto do cliente em `public/media/propostas/`.
4. Envie para o GitHub (main): o site publica sozinho.

Arquivos começando com `_` e este LEIA-ME são ignorados.
