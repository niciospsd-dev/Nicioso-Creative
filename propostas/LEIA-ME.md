# Propostas comerciais

Cada arquivo `.md` desta pasta é uma proposta, publicada em `https://nicioso.com/p/<slug>`.
As páginas não aparecem no menu, na home, em links internos nem no Google (noindex).

## Formulário: o que mandar para o Claude a cada cliente

Copie, preencha e mande junto com as imagens:

```
NOVA PROPOSTA
1. Canal (link do YouTube):
2. Como chamar a pessoa (e o país, se não for do Brasil):
3. Vídeos por mês (mais ou menos):
4. O que você percebeu no canal (2 ou 3 frases):
5. Thumb de teste: (anexar)
6. Thumb original que a de teste refaz: (anexar, opcional)

Opcional:
7. Plano indicado (se não, vai pelo ritmo):
8. Link (se não, nome + mês/ano, ex.: /p/ana-dez26):
9. Senha:
10. Validade (se não, 15 dias):
11. Foto ou banner diferentes do canal: (anexar)
```

A partir do link do canal, o Claude puxa o nome e as thumbs atuais do YouTube (e tenta puxar a foto e o banner; se não conseguir, pede).
Plano pelo ritmo: até 5 vídeos/mês → Ouro; 6 a 10 → Diamante; 11 a 15 → Desafiante; mais que isso → plano sob medida (`planoSobMedida`, com o nome do canal), que aparece ao lado do Diamante e do Desafiante (o Ouro sai). O preço do plano sob medida é sempre confirmado com você.
O Claude cria o arquivo, coloca as imagens, escreve o texto, confere e publica.

## O que a página monta sozinha

- **Topo:** a prévia do canal (foto, banner, thumb de teste em destaque, maior, com a etiqueta "Nova" e um brilho animado, e as thumbs atuais embaixo), os números do site e a validade.
- **"Fiz uma thumb para você":** a thumb de teste, com antes e depois quando houver a original.
- **Aba do navegador:** "Proposta para Ana · Nicioso"; quando a pessoa troca de aba, alterna "👀 Ana, volta aqui!" e "Sua proposta está esperando ✱".
- **Planos:** os mesmos da página de thumbs, com o plano indicado em destaque e o motivo ("Minha indicação").
- Qualquer parte sem material simplesmente não aparece.

## Fazendo à mão

1. `bun run nova-proposta "Nome do cliente"` cria o arquivo com o link `nome-mêsano` (ex.: `ana-dez26`; repetido vira `ana-dez26-2`) e validade de 15 dias, e mostra o link. Para escolher o link: `bun run nova-proposta "Ana" ana-thumbs`.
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

Opcionais no arquivo: `idioma: en` (página toda em inglês, para clientes de fora; o texto e o motivo do plano também vão em inglês), `senha`, `planoSobMedida` (nome, inclui, itens, preco, nota), `cases` (thumbs dos cases; sem isso entram Jovirone, Nicole e Sofia) e `planos` (só para exceções; o padrão são os planos da página de thumbs).
Arquivos começando com `_` e este LEIA-ME são ignorados.
