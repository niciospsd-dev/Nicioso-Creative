# Propostas comerciais

Cada arquivo `.md` desta pasta é uma proposta, publicada em `https://nicioso.com/p/<slug>`.
As páginas não aparecem no menu, na home, em links internos nem no Google (noindex).

## Padrão: o que mandar para o Claude a cada cliente

1. **Canal:** link, nome do canal e como chamar a pessoa (apelido).
2. **Ritmo:** quantos vídeos por mês, mais ou menos, e o jogo ou tema principal.
3. **Imagens:**
   - foto da pessoa;
   - banner do canal;
   - 3 ou 4 thumbs atuais (prints do YouTube servem);
   - a **thumb de teste** que você fez para ela;
   - se a thumb de teste refaz uma que já existe, a original também.
4. **Observações:** o que você percebeu no canal (o que funciona e o que não funciona). Vira o texto "por que essa proposta é para você".
5. **Opcional:**
   - senha;
   - validade diferente de 15 dias;
   - outro plano para indicar;
   - outras thumbs para os cases.

O Claude cria o arquivo, coloca as imagens, escreve o texto, confere e publica.

## O que a página monta sozinha

- **Topo:** a prévia do canal (foto, banner, thumb de teste em destaque, maior, com a etiqueta "Nova" e um brilho animado, e as thumbs atuais embaixo), os números do site e a validade.
- **"Fiz uma thumb para você":** a thumb de teste, com antes e depois quando houver a original.
- **Planos:** os mesmos da página de thumbs, com o plano indicado em destaque e o motivo ("Minha indicação").
- Qualquer parte sem material simplesmente não aparece.

## Fazendo à mão

1. `bun run nova-proposta "Nome do cliente"` cria o arquivo com um código aleatório e validade de 15 dias, e mostra o link.
2. Preencha o arquivo: nomeCliente, apelido, planoIndicado, motivoPlano e o texto (3 parágrafos, com **negrito** e *itálico*).
3. Coloque as imagens em `public/media/propostas/<slug>/` com os nomes abaixo. Elas entram sozinhas:

   | arquivo                 | o que é                                     |
   |-------------------------|---------------------------------------------|
   | `foto`                  | foto do cliente                             |
   | `banner`                | banner do canal                             |
   | `atual-1` … `atual-4`   | thumbs atuais do canal                      |
   | `teste`                 | a thumb que você fez para o cliente         |
   | `teste-antes`           | a original que a thumb de teste refaz       |

4. Envie para o GitHub (main): o site publica sozinho.

Opcionais no arquivo: `senha`, `cases` (thumbs dos cases; sem isso entram Jovirone, Nicole e Sofia) e `planos` (só para exceções; o padrão são os planos da página de thumbs).
Arquivos começando com `_` e este LEIA-ME são ignorados.
