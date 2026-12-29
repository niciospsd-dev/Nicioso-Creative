# Nicioso Bit

Fonte pixel serifada, desenho próprio (o clima se inspira em fontes como a
Mondwest, da Pangram Pangram; nenhum glifo foi copiado).

- Pesos: Light, Regular, Medium, Bold, Black, cada um com itálico (10 estilos).
- Acentos do português, algarismos (largura fixa, bons para tabelas), pontuação e símbolos.
- Arquivos: `ttf/` (instalar no computador) e `woff2/` (web).
- Pixel nítido em tamanhos múltiplos de 32 px (32, 64, 96...).

Gerar de novo depois de editar `glifos.py` ou `extras.py`:

```bash
pip install fonttools brotli pillow
python3 construir.py
python3 especime.py
```
