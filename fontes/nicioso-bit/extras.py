"""Pontuação, símbolos e acentos."""
from glifos import GL, G, R, L, O, X, C, A, D, glifo


def pt(g):                      # lado do ponto
    return max(2, g.S)


def simples(nome, f):
    GL[nome] = f


def d(nome):
    def w(f):
        simples(nome, f)
        return f
    return w


@d("space")
def _sp(g):
    return 6 + g.S // 2, [], []


@d("period")
def _pe(g):
    p = pt(g)
    return p, [R(0, 0, p, p)], []


def virgula(g, x, y):
    p = pt(g)
    return [R(x, y, x + p, y + p), L(x - 2, y - 4, x + p - max(1, g.H), y, max(1, g.H))]


@d("comma")
def _co(g):
    return pt(g) + 1, virgula(g, 1, 0), []


@d("colon")
def _cl(g):
    p = pt(g)
    return p, [R(0, 0, p, p), R(0, X - p - 1, p, X - 1)], []


@d("semicolon")
def _sc(g):
    p = pt(g)
    return p + 1, virgula(g, 1, 0) + [R(1, X - p - 1, p + 1, X - 1)], []


@d("exclam")
def _ex(g):
    p = pt(g)
    return p, [R(0, 0, p, p), R(0, p + 3, p, C)], []


@d("exclamdown")
def _exd(g):
    p = pt(g)
    return p, [R(0, X - p, p, X), R(0, D, p, X - p - 3)], []


@d("question")
def _qu(g):
    S, H, p = g.S, g.H, pt(g)
    w = 7 + 2 * S
    x = (w - p) // 2
    return w, [O(0, C - 12, w, C, S, H, clip=(w * .4, C - 12, w, C)), O(0, C - 12, w, C, S, H, clip=(0, C - 5, w * .4 + 1, C)),
               R(x, p + 3, x + p, C - 11), R(x, 0, x + p, p)], []


@d("questiondown")
def _qud(g):
    w, s, c = _qu(g)
    f = [(lambda h: (lambda x, y: h(w - x, D + C - y)))(h) for h in s]
    return w, f, c


def aspa(g, x, y):
    w = max(2, g.S - 1)
    return [R(x, y, x + w, y + 4), R(x, y - 2, x + max(1, w - 1), y)]


@d("quotesingle")
def _qs(g):
    w = max(2, g.S - 1)
    return w, [R(0, C - 6, w, C)], []


@d("quotedbl")
def _qd(g):
    w = max(2, g.S - 1)
    return 2 * w + 2, [R(0, C - 6, w, C), R(w + 2, C - 6, 2 * w + 2, C)], []


def aspas(n, forma):
    def f(g):
        w = max(2, g.S - 1) + 1
        out = []
        for i in range(n):
            x = 1 + i * (w + 2)
            y = 0 if forma.startswith("base") else C - 4
            if forma == "abre":
                out += [R(x, y - 2, x + w - 1, y + 2), R(x + 1, y + 2, x + w, y + 4)]
            else:
                out += [R(x, y, x + w - 1, y + 4), R(x - 1, y - 2, x + max(1, w - 2), y)]
        return n * (w + 2) - 1, out, []
    return f


GL["quoteleft"] = aspas(1, "abre")
GL["quoteright"] = aspas(1, "fecha")
GL["quotedblleft"] = aspas(2, "abre")
GL["quotedblright"] = aspas(2, "fecha")
GL["quotesinglbase"] = aspas(1, "base")
GL["quotedblbase"] = aspas(2, "base")


def traco(w):
    def f(g):
        return w, [R(0, 7, w, 7 + max(2, g.H))], []
    return f


GL["hyphen"] = lambda g: (6 + g.S // 2, [R(0, 7, 6 + g.S // 2, 7 + max(2, g.H))], [])
GL["endash"] = traco(12)
GL["emdash"] = traco(20)
GL["underscore"] = lambda g: (12, [R(0, -3, 12, -3 + g.H)], [])


def parent(lado):
    def f(g):
        w = 3 + g.S
        if lado < 0:
            return w, [O(0, D + 1, 2 * w + 4, A, max(2, g.S - 1), 1, clip=(0, D, w, A), n=2)], []
        return w, [O(-w - 4, D + 1, w, A, max(2, g.S - 1), 1, clip=(0, D, w, A), n=2)], []
    return f


GL["parenleft"] = parent(-1)
GL["parenright"] = parent(1)


def colch(lado):
    def f(g):
        t = max(2, g.S - 1)
        w = t + 3
        x = 0 if lado < 0 else w - t
        return w, [R(x, D + 1, x + t, A), R(0, A - g.H, w, A), R(0, D + 1, w, D + 1 + g.H)], []
    return f


GL["bracketleft"] = colch(-1)
GL["bracketright"] = colch(1)


def chave(lado):
    def f(g):
        t = max(2, g.S - 1)
        w = t + 6
        m = (A + D) // 2
        s = [R(3, m + 2, 3 + t, A - 2), R(3, D + 3, 3 + t, m - 1), R(4, A - 2, w, A), R(4, D + 1, w, D + 3), R(0, m - 1, 4, m + 2)]
        if lado > 0:
            s = [(lambda h: (lambda x, y: h(w - x, y)))(h) for h in s]
        return w, s, []
    return f


GL["braceleft"] = chave(-1)
GL["braceright"] = chave(1)

GL["bar"] = lambda g: (max(1, g.S - 1), [R(0, D, max(1, g.S - 1), A)], [])
GL["slash"] = lambda g: (8 + g.S, [L(0, -2, 8, C + 1, g.S)], [])
GL["backslash"] = lambda g: (8 + g.S, [L(8, -2, 0, C + 1, g.S)], [])


def mat(*formas):
    def f(g):
        t = max(2, g.H)
        return 11, [h(t) for h in formas], []
    return f


GL["plus"] = mat(lambda t: R(0, 8, 11, 8 + t), lambda t: R(5 - t // 2, 3, 5 - t // 2 + t, 13 + t % 2))
GL["minus"] = mat(lambda t: R(0, 8, 11, 8 + t))
GL["equal"] = mat(lambda t: R(0, 10, 11, 10 + t), lambda t: R(0, 5, 11, 5 + t))
GL["multiply"] = mat(lambda t: L(1, 4, 9 - t, 14, t), lambda t: L(9 - t, 4, 1, 14, t))
GL["divide"] = mat(lambda t: R(0, 8, 11, 8 + t), lambda t: R(4, 12, 7, 12 + t + 1), lambda t: R(4, 3 - t + 1, 7, 6))
GL["plusminus"] = mat(lambda t: R(0, 10, 11, 10 + t), lambda t: R(5 - t // 2, 5, 5 - t // 2 + t, 16), lambda t: R(0, 1, 11, 1 + t))


def angulo(lado, n=1, baixo=3, alto=15):
    def f(g):
        t = max(2, g.S - 1)
        m = (baixo + alto) / 2
        base = 6
        s = []
        for i in range(n):
            o = i * (t + 3)
            if lado < 0:
                s += [L(o + base, baixo, o, m, t), L(o, m, o + base, alto, t)]
            else:
                s += [L(o, baixo, o + base, m, t), L(o + base, m, o, alto, t)]
        return (n - 1) * (t + 3) + base + t, s, []
    return f


GL["less"] = angulo(-1)
GL["greater"] = angulo(1)
GL["guillemetleft"] = angulo(-1, 2, 2, 13)
GL["guillemetright"] = angulo(1, 2, 2, 13)
GL["guilsinglleft"] = angulo(-1, 1, 2, 13)
GL["guilsinglright"] = angulo(1, 1, 2, 13)


@d("asciicircum")
def _circ(g):
    t = max(2, g.H)
    return 10, [L(0, C - 8, 4, C, t), L(10 - t, C - 8, 6 - t, C, t)], []


@d("asciitilde")
def _tl(g):
    t = max(2, g.H)
    return 11, [R(1, 9, 4, 9 + t), R(0, 7, 2, 9), R(4, 8, 7, 8 + t), R(7, 7, 10, 7 + t), R(9, 9, 11, 9 + t)], []


GL["grave"] = lambda g: (6, [L(3, C - 5, 0, C, max(2, g.S - 1))], [])


@d("asterisk")
def _as(g):
    t = max(2, g.S - 1)
    w = 8 + t
    x = (w - t) // 2
    return w, [R(x, C - 9, x + t, C), L(0, C - 7, w - t, C - 2, t), L(w - t, C - 7, 0, C - 2, t)], []


@d("periodcentered")
def _pc(g):
    p = pt(g)
    return p, [R(0, 7, p, 7 + p)], []


@d("bullet")
def _bu(g):
    n = 6 + g.S // 2
    return n, [O(0, 5, n, 5 + n, n, n)], []


@d("ellipsis")
def _el(g):
    p = pt(g)
    return 3 * p + 6, [R(i * (p + 3), 0, i * (p + 3) + p, p) for i in range(3)], []


@d("degree")
def _dg(g):
    n = 7 + g.S // 2
    return n, [O(0, C - n, n, C, max(2, g.S - 2), max(1, g.H - 1), n=2)], []


def ordinal(letra):
    def f(g):
        t = max(2, g.S - 1)
        h = max(1, g.H - 1)
        w = 5 + 2 * t
        s = [O(0, C - 10, w, C, t, h), R(0, C - 13, w, C - 13 + max(1, g.H))]
        if letra == "a":
            s = [O(0, C - 10, w, C - 4, t, h), R(w - t, C - 10, w, C - 2), O(0, C - 6, w, C, t, h, clip=(0, C - 3, w, C)), s[1]]
        return w, s, []
    return f


GL["ordfeminine"] = ordinal("a")
GL["ordmasculine"] = ordinal("o")


@d("percent")
def _pct(g):
    t = max(2, g.S - 1)
    h = max(1, g.H - 1)
    b = 4 + 2 * t
    w = 2 * b + 3
    return w, [O(0, C - 10, b, C, t, h), O(w - b, 0, w, 10, t, h), L(3, 0, w - 3 - t, C, t)], []


@d("numbersign")
def _ns(g):
    t = max(2, g.S - 1)
    w = 12 + t
    return w, [L(1, 0, 5, C, t), L(7, 0, 11, C, t), R(1, 6, w, 6 + max(2, g.H)), R(0, 13, w - 1, 13 + max(2, g.H))], []


@d("dollar")
def _do(g):
    from glifos import S_
    w, s, c = S_(g)
    t = max(2, g.S - 1)
    x = (w - t) // 2
    return w, s + [R(x, C, x + t, C + 3), R(x, -3, x + t, 0)], c


@d("cent")
def _ce(g):
    w, s, c = GL["c"](g)
    t = max(2, g.S - 1)
    x = (w - t) // 2 + 1
    return w, s + [R(x, X, x + t, X + 3), R(x, -3, x + t, 0)], c


@d("Euro")
def _eu(g):
    S, H = g.S, g.H
    w = 10 + 2 * S
    return w + 2, [O(2, 0, w + 2, C, S, H), R(0, 11, 11 + S, 11 + max(2, H)), R(0, 7, 10 + S, 7 + max(2, H))], [R(S + 8, 4, w + 3, C - 4)]


@d("sterling")
def _st(g):
    S, H = g.S, g.H
    w = 9 + 2 * S
    return w, [O(2, C - 12, w, C, S, H, clip=(0, C - 6, w, C)), g.v(2, 0, C - 5), g.h(0, w, 0), g.h(0, w - 3, 9, max(2, H))], []


@d("ampersand")
def _am(g):
    S, H = g.S, g.H
    w = 11 + 2 * S
    t = max(2, S - 1)
    return w + 1, [O(2, 11, w - 4, C, t, H), O(0, 0, w - 3, 13, S, H, clip=(0, 0, w - 4, 8)),
                   O(0, 0, w - 3, 13, S, H, clip=(0, 8, S + 3, 13)), L(w - S, 0, 4, 13, S),
                   L(w - S - 3, 2, w - S + 1, 10, t), R(w - S - 2, 10, w + 1, 10 + g.T), R(w - S, 0, w + 1, g.T)], []


@d("at")
def _at(g):
    t = max(1, min(3, g.S - 1))
    return 21, [O(0, -3, 21, C - 1, t, max(1, g.H - 1)), O(5, 4, 14, 13, t, max(1, g.H - 1)), R(14 - t, 4, 14, 13),
                R(14, 4, 17, 4 + max(1, g.H - 1))], [R(17, -4, 22, 4)]


@d("copyright")
def _cp(g):
    h = 1 if g.S < 5 else 2
    return 19, [O(0, 2, 19, C, h, h, n=2), O(5, 7, 14, C - 5, h + 1, h, n=2)], [R(10, 10, 14, C - 8)]


# ------------------------------------------------------------------ acentos
def acento(tipo, g, cx, y):
    """Formas do acento centrado em cx, com a base em y."""
    t = max(2, g.S - 1)
    h = max(1, g.H)
    if tipo == "acute":
        return [L(cx - t / 2 - 1.5, y, cx - t / 2 + 1.5, y + 4, t)]
    if tipo == "grave":
        return [L(cx - t / 2 + 1.5, y, cx - t / 2 - 1.5, y + 4, t)]
    if tipo == "circ":
        return [L(cx - 4, y, cx - t / 2, y + 4, t), L(cx + 4 - t, y, cx - t / 2, y + 4, t)]
    if tipo == "tilde":
        h = max(2, g.H)
        x = math_floor(cx - 4.5)
        return [R(x, y, x + 2, y + h), R(x + 1, y + 1, x + 4, y + 1 + h), R(x + 4, y, x + 6, y + h + 1),
                R(x + 5, y, x + 8, y + h), R(x + 7, y + 1, x + 9, y + 1 + h)]
    if tipo == "uml":
        q = max(2, min(4, g.S))
        x = math_floor(cx)
        return [R(x - q - 1, y, x - 1, y + 3), R(x + 1, y, x + q + 1, y + 3)]
    raise ValueError(tipo)


def math_floor(v):
    return int(v // 1)


COMPOSTOS = {}
for letra, tipos in {"A": "acute grave circ tilde uml", "E": "acute grave circ uml", "I": "acute grave circ uml",
                     "O": "acute grave circ tilde uml", "U": "acute grave circ uml", "N": "tilde"}.items():
    for base in (letra, letra.lower()):
        for t in tipos.split():
            nome = base + {"circ": "circumflex", "uml": "dieresis"}.get(t, t)
            COMPOSTOS[nome] = (base, t)

for nome, (base, tipo) in COMPOSTOS.items():
    def comp(g, base=base, tipo=tipo):
        src = "dotlessi" if base == "i" else base
        w, s, c = GL[src](g)
        y = (C if base.isupper() else X) + 2
        cx = w / 2
        if base == "a" and not g.it:
            cx = w / 2 - 1
        return w, s + acento(tipo, g, cx, y), [] if not c else [(lambda h, y=y: (lambda px, py: py < y - 1 and h(px, py)))(h) for h in c]
    GL[nome] = comp


def cedilha(base):
    def f(g):
        w, s, c = GL[base](g)
        t = max(2, g.S - 1)
        x = math_floor(w / 2 - t / 2)
        return w, s + [R(x, -2, x + t, 1), R(x, -3, x + t + 2, -1), R(x + 1, -5, x + t + 2, -3), R(x - 2, -6, x + t + 1, -5 + (g.H > 1))], c
    return f


GL["Ccedilla"] = cedilha("C")
GL["ccedilla"] = cedilha("c")
