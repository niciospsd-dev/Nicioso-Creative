"""Gera a Nicioso Bit (TTF e WOFF2). Uso: python3 construir.py"""
import os
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.agl import UV2AGL
from glifos import GL, G, PESOS, X, C
import extras  # noqa: F401  (registra pontuação e acentos)

PX = 50                 # unidades por pixel
EM = 32 * PX
ASC, DESC = 29, -8      # em pixels
INCL = 0.25             # inclinação do itálico
FAMILIA = "Nicioso Bit"
AQUI = os.path.dirname(os.path.abspath(__file__))

ADL = {v: k for k, v in UV2AGL.items()}


def codigo(nome):
    especiais = {"dotlessi": 0x131, "dotlessj": 0x237, "guillemetleft": 0xAB, "guillemetright": 0xBB, "Euro": 0x20AC}
    if nome in especiais:
        return especiais[nome]
    if len(nome) == 1:
        return ord(nome)
    return ADL[nome]


def pixels(nome, S, H, italico):
    """Conjunto de pixels acesos e largura de avanço (em pixels)."""
    g = G(S, H, italico)
    w, formas, cortes = GL[nome](g)
    sb = 1                                  # respiro lateral
    acesos = set()
    for py in range(-10, 30):
        y = py + .5
        desvio = INCL * (y - 7) if italico else 0
        for px in range(-14, w + 18):
            x = px + .5 - desvio
            if any(f(x, y) for f in formas) and not any(c(x, y) for c in cortes):
                acesos.add((px, py))
    return {(px + sb, py) for px, py in acesos}, w + 2 * sb


def contornos(acesos):
    """Contorna a união dos pixels (externos no sentido horário)."""
    arestas = {}
    for x, y in acesos:
        for viz, a, b in (((x - 1, y), (x, y), (x, y + 1)), ((x, y + 1), (x, y + 1), (x + 1, y + 1)),
                          ((x + 1, y), (x + 1, y + 1), (x + 1, y)), ((x, y - 1), (x + 1, y), (x, y))):
            if viz not in acesos:
                arestas.setdefault(a, []).append(b)
    saida = []
    while arestas:
        ini = min(arestas)
        atual, ant, cont = ini, None, [ini]
        while True:
            op = arestas[atual]
            if len(op) > 1 and ant:            # cantos que só se tocam: vira à direita
                dx, dy = atual[0] - ant[0], atual[1] - ant[1]
                prox = next((p for p in op if (p[0] - atual[0], p[1] - atual[1]) == (dy, -dx)), op[0])
            else:
                prox = op[0]
            op.remove(prox)
            if not op:
                del arestas[atual]
            ant, atual = atual, prox
            if atual == ini:
                break
            cont.append(atual)
        limpo = [p for i, p in enumerate(cont)
                 if not (cont[i - 1][0] == p[0] == cont[(i + 1) % len(cont)][0]
                         or cont[i - 1][1] == p[1] == cont[(i + 1) % len(cont)][1])]
        saida.append(limpo)
    return saida


def kerning(dados):
    """Aproxima pares com muito ar entre eles (AV, To, LT...), medindo os contornos."""
    def perfil(nome, lado):
        p = {}
        for x, y in dados[nome][0]:
            p[y] = max(p.get(y, -99), x) if lado == "dir" else min(p.get(y, 99), x)
        return p

    def classe(nomes):
        return [n for n in nomes if n in dados]

    esq = classe("A F K L P T V W Y X r f v w y seven Aacute Agrave Acircumflex Atilde".split())
    dir_ = classe("A J T V W Y a c d e g o q s u v w y m n r p x z period comma "
                  "Aacute Atilde aacute agrave acircumflex atilde ccedilla eacute ecircumflex oacute ocircumflex otilde".split())
    pares = []
    for a in esq:
        pa = perfil(a, "dir")
        for b in dir_:
            pb = perfil(b, "esq")
            vaos = []
            for y in pa:
                viz = [pb[k] for k in (y - 1, y, y + 1) if k in pb]
                if viz:
                    vaos.append(dados[a][1] - pa[y] - 1 + min(viz))
            menor = min(vaos, default=8)
            ajuste = min(menor - 3, 4)
            if ajuste >= 1:
                pares.append(f"pos {a} {b} -{ajuste * PX};")
    return "feature kern {\n" + "\n".join(pares) + "\n} kern;\n"


def construir(peso, italico):
    S, H, css = PESOS[peso]
    estilo = (peso + " Italic").replace("Regular Italic", "Italic") if italico else peso
    dados = {n: pixels(n, S, H, italico) for n in GL}
    ordem = [".notdef"] + sorted(dados, key=codigo)
    cmap = {codigo(n): n for n in dados}
    cmap[0xA0] = "space"

    glifos, metr = {}, {}
    for nome in ordem:
        if nome == ".notdef":
            acesos = {(x, y) for x in range(1, 10) for y in range(C) if x in (1, 9) or y in (0, C - 1)}
            larg = 11
        else:
            acesos, larg = dados[nome]
        pen = TTGlyphPen(None)
        for cont in contornos(acesos):
            pts = [(x * PX, y * PX) for x, y in cont]
            pen.moveTo(pts[0])
            for p in pts[1:]:
                pen.lineTo(p)
            pen.closePath()
        glifos[nome] = pen.glyph()
        metr[nome] = (larg * PX, min((x for x, _ in acesos), default=0) * PX)

    fb = FontBuilder(EM, isTTF=True)
    fb.setupGlyphOrder(ordem)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glifos)
    fb.setupHorizontalMetrics(metr)
    fb.setupHorizontalHeader(ascent=ASC * PX, descent=DESC * PX, lineGap=0,
                             caretSlopeRise=4 if italico else 1, caretSlopeRun=1 if italico else 0)
    ribbi = peso in ("Regular", "Bold")
    fam1 = FAMILIA if ribbi else f"{FAMILIA} {peso}"
    sub1 = ("Bold Italic" if italico else "Bold") if peso == "Bold" else ("Italic" if italico else "Regular")
    ps = f"NiciosoBit-{estilo.replace(' ', '')}"
    nomes = dict(familyName=fam1, styleName=sub1, uniqueFontIdentifier=f"1.000;{ps}", fullName=f"{FAMILIA} {estilo}",
                 psName=ps, version="Version 1.000")
    if not ribbi:
        nomes.update(typographicFamily=FAMILIA, typographicSubfamily=estilo)
    fb.setupNameTable(nomes)
    sel = (1 if italico else 0) | (32 if peso == "Bold" else 0) | (64 if peso == "Regular" and not italico else 0)
    fb.setupOS2(sTypoAscender=ASC * PX, sTypoDescender=DESC * PX, sTypoLineGap=0, usWinAscent=ASC * PX,
                usWinDescent=-DESC * PX, sxHeight=X * PX, sCapHeight=C * PX, usWeightClass=css,
                fsSelection=sel | 128, fsType=0, achVendID="NCSO", version=4)
    fb.setupPost(italicAngle=-14 if italico else 0, underlinePosition=-4 * PX, underlineThickness=max(1, H) * PX)
    fb.font["head"].macStyle = (1 if peso == "Bold" else 0) | (2 if italico else 0)
    addOpenTypeFeaturesFromString(fb.font, kerning(dados))

    arq = ps
    for pasta, sabor in (("ttf", None), ("woff2", "woff2")):
        os.makedirs(os.path.join(AQUI, pasta), exist_ok=True)
        fb.font.flavor = sabor
        fb.save(os.path.join(AQUI, pasta, f"{arq}.{pasta}"))
    return len(ordem)


if __name__ == "__main__":
    for peso in PESOS:
        for it in (False, True):
            n = construir(peso, it)
            print(peso, "Italic" if it else "", n, "glifos")
