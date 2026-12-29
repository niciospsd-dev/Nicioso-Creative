"""Desenho da Nicioso Bit.

Cada glifo é descrito por formas em "pixels" (baseline em y=0, y para cima) e
depois amostrado na grade. Os pesos mudam a haste (S) e o traço fino (H); o
itálico inclina as formas antes da amostragem e usa alguns desenhos próprios.
"""
import math

X, C, A, D = 15, 21, 23, -6          # altura-x, caixa-alta, ascendente, descendente

# nome: (haste, fino, peso CSS)
PESOS = {"Light": (2, 1, 300), "Regular": (3, 2, 400), "Medium": (4, 2, 500),
         "Bold": (5, 2, 700), "Black": (6, 3, 900)}


# ---------------------------------------------------------------- primitivas
def R(x0, y0, x1, y1):
    return lambda x, y: x0 <= x < x1 and y0 <= y < y1


def L(x0, y0, x1, y1, w):
    """Traço inclinado; (x0,y0) e (x1,y1) são a borda esquerda das pontas."""
    if y1 < y0:
        x0, y0, x1, y1 = x1, y1, x0, y0

    def f(x, y):
        if not y0 <= y < y1:
            return False
        e = x0 + (x1 - x0) * (y - y0) / (y1 - y0)
        return e <= x < e + w
    return f


def O(x0, y0, x1, y1, tx, ty, clip=None, n=2.3):
    """Anel arredondado (superelipse) com espessuras tx (lados) e ty (topo/base)."""
    cx, cy, a, b = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
    ai, bi = a - tx, b - ty

    def f(x, y):
        if clip and not (clip[0] <= x < clip[2] and clip[1] <= y < clip[3]):
            return False
        if abs((x - cx) / a) ** n + abs((y - cy) / b) ** n > 1:
            return False
        if ai <= 0 or bi <= 0:
            return True
        return abs((x - cx) / ai) ** n + abs((y - cy) / bi) ** n > 1
    return f


class G:
    """Contexto de um peso/estilo + atalhos usados pelos glifos."""

    def __init__(self, S, H, italic):
        self.S, self.H, self.it = S, H, italic
        self.e = 2                      # quanto a serifa sai da haste
        self.T = max(1, H)              # altura da serifa

    # haste vertical
    def v(self, x, y0, y1, w=None):
        return R(x, y0, x + (w or self.S), y1)

    # barra horizontal
    def h(self, x0, x1, y, t=None):
        return R(x0, y, x1, y + (t or self.H))

    def serif(self, x, y=0, l=True, r=True, w=None):
        w = w or self.S
        return R(x - (self.e if l else 0), y, x + w + (self.e if r else 0), y + self.T)

    def pe(self, x, y=0, l=True, r=True):
        """Pé de uma haste minúscula: serifa no romano, cauda no itálico."""
        if not self.it:
            return [self.serif(x, y, l, r)]
        if not r:
            return []
        S, H = self.S, self.H
        return [R(x + 1, y, x + S + 1, y + H), R(x + S, y + 1, x + S + 2, y + H + 2)]

    def bandeira(self, x, y):
        """Serifa de topo, só para a esquerda."""
        return R(x - self.e, y - self.T, x + 1, y)

    def terminal(self, x, y):
        """Gota quadrada na ponta de curvas (a, c, f, r, y)."""
        t = self.H + 1
        return R(x, y, x + max(2, self.S - 1), y + t)

    def bojo(self, x0, y0, x1, y1, tx=None, ty=None):
        """Bojo com lado esquerdo reto (B, D, P, R)."""
        tx, ty = tx or self.S, ty or self.H
        meio = max(x0, x1 - max(tx + 3, int((x1 - x0) * .6)))
        cx = (meio + x1) / 2
        return [R(x0, y1 - ty, cx, y1), R(x0, y0, cx, y0 + ty),
                O(2 * cx - x1, y0, x1, y1, tx, ty, clip=(cx, y0, x1, y1))]


# ---------------------------------------------------------------- glifos
# cada função devolve (largura, [formas], [cortes])
GL = {}


def glifo(*nomes):
    def d(f):
        for n in nomes:
            GL[n] = f
        return f
    return d


# --- minúsculas
@glifo("a")
def a(g):
    S, H, e = g.S, g.H, g.e
    if g.it:                                   # a de um andar
        w = 6 + 2 * S
        x = w - S
        return w + e, [O(0, 0, w, X, S, H, clip=(0, 0, x + 1, X)), g.v(x, 1, X), R(x, X - 1, x + S + 1, X),
                           *g.pe(x)], []
    w = 6 + 2 * S
    x = w - S
    by = 9 if H < 3 else 10
    return w + e, [g.v(x, 0, X - 3), O(1, X - 9, w, X, S, H, clip=(0, X - 4, w, X)),
                   g.terminal(1, X - H - 3), O(0, 0, w + 1, by, S, H, clip=(0, 0, x + 1, by)),
                   R(S + 1, by - H, x + 1, by), R(x, 0, w + e, g.T)], []


@glifo("b")
def b(g):
    S, H, e = g.S, g.H, g.e
    w = e + 7 + 2 * S
    return w + 1, [g.v(e, 0, A), g.bandeira(e, A), O(e, 0, w, X, S, H, clip=(e + S - 1, 0, w, X)),
                   R(e, 0, e + S + 1, H) if not g.it else R(e + 1, 0, e + S + 3, H)], []


@glifo("c")
def c(g):
    S, H = g.S, g.H
    w = 7 + 2 * S
    return w, [O(0, 0, w, X, S, H)], [R(S + 2, 4, w + 1, X - 5)]


@glifo("d")
def d(g):
    S, H, e = g.S, g.H, g.e
    w = 7 + 2 * S
    x = w - S
    pe = g.pe(x) if g.it else [R(x, 0, w + e, g.T)]
    return w + e + 1, [g.v(x, 0, A), g.bandeira(x, A), O(0, 0, w, X, S, H, clip=(0, 0, x + 1, X)), *pe], []


@glifo("e")
def e_(g):
    S, H = g.S, g.H
    w = 7 + 2 * S
    m = 7
    return w, [O(0, 0, w, X, S, H), R(1, m, w - 1, m + H)], [R(w - S - 1, max(H + 1, 4), w + 1, m)]


@glifo("f")
def f(g):
    S, H, e = g.S, g.H, g.e
    w = e + S + 5
    topo = [g.v(e, 0, A - 4), O(e, A - 9, e + S + 7, A, S, H, clip=(e, A - 5, w + 1, A)),
            g.terminal(w - max(2, S - 1) + 1, A - H - 2), g.h(0, w, X - H)]
    if g.it:                                   # f com descendente
        return w + 1, topo + [g.v(e, D + 3, 1), O(e - 4, D, e + S, D + 8, S, H, clip=(0, D, e + S, D + 4))], []
    return w + 1, topo + [g.serif(e)], []


@glifo("g")
def g_(g):
    S, H = g.S, g.H
    w = 7 + 2 * S
    x = w - S
    return w + 2, [O(0, 0, w, X, S, H, clip=(0, 0, x + 1, X)), g.v(x, -1, X), R(x, X - g.T, w + 2, X),
                   O(1, D, w, 5, S, H, clip=(0, D, w, -.5)), R(1, D + 1, 1 + max(2, S - 1), D + 3)], []


@glifo("h")
def h(g):
    S, H, e = g.S, g.H, g.e
    x = e + S + 5
    w = x + S
    return w + e, [g.v(e, 0, A), g.bandeira(e, A), O(e, X - 10, w, X, S, H, clip=(e + S - 1, X - 5, w, X)),
                   g.v(x, 0, X - 4), g.serif(e, l=not g.it, r=not g.it), *g.pe(x)], []


@glifo("dotlessi")
def dotlessi(g):
    S, e = g.S, g.e
    return S + 2 * e, [g.v(e, 0, X), g.bandeira(e, X), *g.pe(e)], []


@glifo("i")
def i(g):
    w, s, c_ = dotlessi(g)
    return w, s + [R(g.e, X + 3, g.e + g.S, X + 3 + max(3, g.H + 1))], c_


@glifo("dotlessj")
def dotlessj(g):
    S, H, e = g.S, g.H, g.e
    x = 4
    return x + S + e, [g.v(x, D + 4, X), R(x - e, X - g.T, x + 1, X),
                       O(x + S - (S + 6), D, x + S, D + 9, S, H, clip=(-2, D, x + S, D + 4.5))], []


@glifo("j")
def j(g):
    w, s, c_ = dotlessj(g)
    return w, s + [R(4, X + 3, 4 + g.S, X + 3 + max(3, g.H + 1))], c_


@glifo("k")
def k(g):
    S, H, e = g.S, g.H, g.e
    x = e + S
    w = x + 6 + S
    return w + e, [g.v(e, 0, A), g.bandeira(e, A), L(x - 1, 5, w - S + 1, X, max(2, H)), R(x - 1, 5, x + 2, 7),
                   L(w - S, 0, x, 9, S), R(w - S - 1, X - g.T, w + e - 1, X),
                   g.serif(e, l=not g.it, r=not g.it), R(w - S - 1, 0, w + e, g.T)], []


@glifo("l")
def l_(g):
    S, e = g.S, g.e
    return S + 2 * e, [g.v(e, 0, A), g.bandeira(e, A), *g.pe(e)], []


@glifo("m")
def m(g):
    S, H, e = g.S, g.H, g.e
    vao = 4 if S > 3 else 5
    x1 = e + S + vao
    x2 = x1 + S + vao
    w = x2 + S
    return w + e, [g.v(e, 0, X), g.bandeira(e, X),
                   O(e, X - 10, x1 + S, X, S, H, clip=(e + S - 1, X - 5, x1 + S, X)),
                   O(x1, X - 10, w, X, S, H, clip=(x1 + S - 1, X - 5, w, X)),
                   g.v(x1, 0, X - 4), g.v(x2, 0, X - 4),
                   g.serif(e, l=not g.it, r=not g.it), *([] if g.it else [g.serif(x1, l=False, r=False)]), *g.pe(x2)], []


@glifo("n")
def n(g):
    S, H, e = g.S, g.H, g.e
    x = e + S + 5
    w = x + S
    return w + e, [g.v(e, 0, X), g.bandeira(e, X), O(e, X - 10, w, X, S, H, clip=(e + S - 1, X - 5, w, X)),
                   g.v(x, 0, X - 4), g.serif(e, l=not g.it, r=not g.it), *g.pe(x)], []


@glifo("o")
def o(g):
    w = 7 + 2 * g.S
    return w, [O(0, 0, w, X, g.S, g.H)], []


@glifo("p")
def p(g):
    S, H, e = g.S, g.H, g.e
    w = e + 7 + 2 * S
    return w + 1, [g.v(e, D, X), g.bandeira(e, X), O(e, 0, w, X, S, H, clip=(e + S - 1, 0, w, X)), g.serif(e, D)], []


@glifo("q")
def q(g):
    S, H, e = g.S, g.H, g.e
    w = 7 + 2 * S
    x = w - S
    return w + e, [O(0, 0, w, X, S, H, clip=(0, 0, x + 1, X)), g.v(x, D, X), g.serif(x, D)], []


@glifo("r")
def r(g):
    S, H, e = g.S, g.H, g.e
    w = e + S + 6
    return w, [g.v(e, 0, X), g.bandeira(e, X), O(e, X - 10, w + 1, X, S, H, clip=(e + S - 1, X - 5, w, X)),
               g.terminal(w - max(2, S - 1), X - H - 3), g.serif(e)], []


@glifo("s")
def s(g):
    S, H = g.S, g.H
    w = 6 + 2 * S
    t = max(2, S)
    m0 = (X - H) // 2
    return w, [O(0, m0, w, X, t, H, clip=(0, m0 + H, w * .6, X)), O(0, m0, w, X, t, H, clip=(w * .6 - 1, X - 4, w, X)),
               O(0, 0, w, m0 + H, t, H, clip=(w * .4, 0, w, m0)), O(0, 0, w, m0 + H, t, H, clip=(0, 0, w * .4 + 1, 4)),
               R(t - 1, m0, w - t + 1, m0 + H),
               R(w - max(2, S - 1), X - 5, w, X - 2), R(0, 2, max(2, S - 1), 5)], []


@glifo("t")
def t(g):
    S, H = g.S, g.H
    x = 2
    w = x + S + 5
    return w, [g.v(x, 3, X + 4), O(x, 0, x + S + 8, 8, S, H, clip=(x, 0, w, 4)), g.h(0, w - 1, X - H),
               R(x + 1, X + 4, x + S, X + 5)], []


@glifo("u")
def u(g):
    S, H, e = g.S, g.H, g.e
    x = e + S + 5
    w = x + S
    pe = g.pe(x) if g.it else [R(x, 0, w + e, g.T)]
    return w + e, [g.v(e, 4, X), g.bandeira(e, X), O(e, 0, w, 10, S, H, clip=(e, 0, x + 1, 5)),
                   g.v(x, 0, X), g.bandeira(x, X), *pe], []


@glifo("v")
def v(g):
    S, H = g.S, g.H
    w = 9 + S + H
    m = (w - S) / 2
    return w, [L(m, 0, 1, X, S), L(m + S - H - 1, 0, w - H - 1, X, H),
               R(0, X - g.T, S + 3, X), R(w - H - 3, X - g.T, w, X)], []


@glifo("w")
def w_(g):
    S, H = g.S, g.H
    meio = 6 + S
    w = 2 * meio + H
    return w, [L(3, 0, 1, X, S), L(3, 0, meio - 1, X, H), L(meio + 2, 0, meio - 2, X, S),
               L(meio + 3, 0, w - H - 1, X, H),
               R(0, X - g.T, S + 2, X), R(meio - 3, X - g.T, meio + 3, X), R(w - H - 3, X - g.T, w, X)], []


@glifo("x")
def x_(g):
    S, H, e = g.S, g.H, g.e
    w = 9 + S + H
    return w, [L(w - S - 1, 0, 1, X, S), L(1, 0, w - H - 1, X, H),
               R(0, X - g.T, S + 3, X), R(w - H - 3, X - g.T, w, X),
               R(0, 0, H + 3, g.T), R(w - S - 3, 0, w, g.T)], []


@glifo("y")
def y_(g):
    S, H = g.S, g.H
    w = 9 + S + H
    m = (w - S) / 2
    return w, [L(m, 0, 1, X, S), L(m - 2.4, D, w - H - 1, X, H),
               R(0, X - g.T, S + 3, X), R(w - H - 3, X - g.T, w, X), R(int(m - 5), D, int(m), D + max(2, H))], []


@glifo("z")
def z(g):
    S, H = g.S, g.H
    w = 7 + S + 2
    return w, [g.h(0, w, X - H), g.h(0, w, 0), L(0, H, w - S, X - H, S),
               R(0, X - H - 2, max(1, H), X - H), R(w - max(1, H), H, w, H + 2)], []


# --- maiúsculas
def cap_serif(g, x, y=0, w=None):
    return g.serif(x, y, w=w)


@glifo("A")
def A_(g):
    S, H, e = g.S, g.H, g.e
    w = 13 + S + H
    ax = (w - S) / 2 + 1
    return w, [L(1, 0, ax - 1, C, H), L(w - S - 1, 0, ax - 1, C, S), R(int(ax) - 1, C - H, int(ax) + S - 1, C),
               g.h(4, w - 5, 6), R(0, 0, H + 4, g.T), R(w - S - 3, 0, w, g.T)], []


@glifo("B")
def B(g):
    S, H, e = g.S, g.H, g.e
    w = e + 9 + 2 * S
    m = 11
    return w, [g.v(e, 0, C), R(0, 0, e + 1, g.T), R(0, C - g.T, e + 1, C),
               *g.bojo(e, m - H // 2 - 1, w - 1, C), *g.bojo(e, 0, w, m + (H + 1) // 2)], []


@glifo("C")
def C_(g):
    S, H = g.S, g.H
    w = 10 + 2 * S
    return w, [O(0, 0, w, C, S, H), R(w - H - 1, C - 6, w, C - 2), R(w - H - 1, 2, w, 5)], [R(S + 3, 5, w + 1, C - 6)]


@glifo("D")
def D_(g):
    S, H, e = g.S, g.H, g.e
    w = e + 10 + 2 * S
    return w, [g.v(e, 0, C), R(0, 0, e + 1, g.T), R(0, C - g.T, e + 1, C), *g.bojo(e, 0, w, C)], []


def EF(g, base):
    S, H, e = g.S, g.H, g.e
    w = e + S + 8
    s = [g.v(e, 0, C), g.h(0, w, C - H), g.h(e, w - 2, 10), R(w - max(1, H), C - 5, w, C - H),
         R(w - 2 - max(1, H), 8, w - 2, 10 + H + 2)]
    if base:
        s += [g.h(0, w, 0), R(w - max(1, H), H, w, 5)]
    else:
        s += [g.serif(e)]
    return w, s, []


GL["E"] = lambda g: EF(g, True)
GL["F"] = lambda g: EF(g, False)


@glifo("G")
def G_(g):
    S, H = g.S, g.H
    w = 11 + 2 * S
    return w + 1, [O(0, 0, w, C, S, H), R(w - H - 1, C - 6, w, C - 2), g.v(w - S, 0, 9), R(w - S - 3, 9 - g.T, w + 1, 9)], [R(S + 3, 9, w + 2, C - 6)]


@glifo("H")
def H_(g):
    S, H, e = g.S, g.H, g.e
    x = e + S + 7
    w = x + S + e
    return w, [g.v(e, 0, C), g.v(x, 0, C), g.h(e, x, 10), g.serif(e), g.serif(x), g.serif(e, C - g.T), g.serif(x, C - g.T)], []


@glifo("I")
def I(g):
    S, e = g.S, g.e
    return S + 2 * e, [g.v(e, 0, C), g.serif(e), g.serif(e, C - g.T)], []


@glifo("J")
def J(g):
    S, H, e = g.S, g.H, g.e
    x = 6
    return x + S + e, [g.v(x, 5, C), g.serif(x, C - g.T), O(x + S - (S + 8), 0, x + S, 11, S, H, clip=(0, 0, x + S, 5.5)),
                       g.terminal(0, 3)], []


@glifo("K")
def K(g):
    S, H, e = g.S, g.H, g.e
    x = e + S
    w = x + 9 + S
    return w, [g.v(e, 0, C), L(x - 1, 8, w - S + 1, C, max(2, H)), L(w - S - 1, 0, x, 13, S),
               g.serif(e), g.serif(e, C - g.T), R(w - S - 1, C - g.T, w, C), R(w - S - 3, 0, w, g.T)], []


@glifo("L")
def L_(g):
    S, H, e = g.S, g.H, g.e
    w = e + S + 8
    return w, [g.v(e, 0, C), g.serif(e, C - g.T), g.h(0, w, 0), R(w - max(1, H), H, w, 7)], []


@glifo("M")
def M(g):
    S, H, e = g.S, g.H, g.e
    esq = max(1, H)
    x = e + 12 + S
    w = x + S + e
    meio = (e + x + S) / 2
    return w, [g.v(e, 0, C, esq), g.v(x, 0, C), L(meio - S / 2, 5, e, C, S), L(meio - esq / 2, 5, x + S - esq - 1, C, max(2, esq)),
               g.serif(e, w=esq), g.serif(x), R(0, C - g.T, e + S, C), R(x, C - g.T, w, C)], []


@glifo("N")
def N(g):
    S, H, e = g.S, g.H, g.e
    fi = max(1, H)
    x = e + 9 + S
    w = x + fi + e
    return w, [g.v(e, 0, C, fi), g.v(x, 0, C, fi), L(x + fi - S, 0, e, C, S),
               g.serif(e, w=fi), R(0, C - g.T, e + S, C), R(x - e, C - g.T, w, C)], []


@glifo("O")
def O_(g):
    w = 11 + 2 * g.S
    return w, [O(0, 0, w, C, g.S, g.H)], []


@glifo("P")
def P(g):
    S, H, e = g.S, g.H, g.e
    w = e + 9 + 2 * S
    return w, [g.v(e, 0, C), g.serif(e), R(0, C - g.T, e + 1, C), *g.bojo(e, 9, w, C)], []


@glifo("Q")
def Q(g):
    S, H = g.S, g.H
    w = 11 + 2 * S
    return w + 2, [O(0, 0, w, C, S, H), L(w - 3, -5, w / 2 - 2, 3, max(2, S - 1)), R(w - 3, -5, w + 2, -5 + H)], []


@glifo("R")
def R_(g):
    S, H, e = g.S, g.H, g.e
    w = e + 9 + 2 * S
    return w + 1, [g.v(e, 0, C), g.serif(e), R(0, C - g.T, e + 1, C), *g.bojo(e, 9, w - 1, C),
                   L(w - S, 0, e + S + 1, 10, S), R(w - S, 0, w + 1, g.T)], []


@glifo("S")
def S_(g):
    S, H = g.S, g.H
    w = 8 + 2 * S
    t = max(2, S)
    m0 = (C - H) // 2
    return w, [O(0, m0, w, C, t, H, clip=(0, m0 + H, w * .6, C)), O(0, m0, w, C, t, H, clip=(w * .6 - 1, C - 6, w, C)),
               O(0, 0, w, m0 + H, t, H, clip=(w * .4, 0, w, m0)), O(0, 0, w, m0 + H, t, H, clip=(0, 0, w * .4 + 1, 6)),
               R(t, m0, w - t, m0 + H), R(w - max(2, H), C - 7, w, C - 3), R(0, 2, max(2, H), 8)], []


@glifo("T")
def T(g):
    S, H, e = g.S, g.H, g.e
    w = 12 + S
    if w % 2 != S % 2:
        w += 1
    x = (w - S) // 2
    return w, [g.h(0, w, C - H), g.v(x, 0, C), g.serif(x), R(0, C - 6, max(1, H), C - H), R(w - max(1, H), C - 6, w, C - H)], []


@glifo("U")
def U(g):
    S, H, e = g.S, g.H, g.e
    fi = max(1, H)
    x = e + S + 8
    w = x + fi + e
    return w, [g.v(e, 7, C), g.v(x, 7, C, fi), O(e, 0, x + fi, 15, S, H, clip=(0, 0, w, 7.5)),
               g.serif(e, C - g.T), g.serif(x, C - g.T, w=fi)], []


@glifo("V")
def V(g):
    S, H = g.S, g.H
    w = 13 + S + H
    m = (w - S) / 2 - 1
    return w, [L(m, 0, 1, C, S), L(m + S - H, 0, w - H - 1, C, H), R(0, C - g.T, S + 3, C), R(w - H - 4, C - g.T, w, C)], []


@glifo("W")
def W_(g):
    S, H = g.S, g.H
    meio = 9 + S
    w = 2 * meio + H
    return w, [L(4, 0, 1, C, S), L(4, 0, meio - 1, C, H), L(meio + 3, 0, meio - 2, C, S), L(meio + 4, 0, w - H - 1, C, H),
               R(0, C - g.T, S + 3, C), R(meio - 4, C - g.T, meio + 4, C), R(w - H - 4, C - g.T, w, C)], []


@glifo("X")
def Xc(g):
    S, H = g.S, g.H
    w = 12 + S + H
    return w, [L(w - S - 1, 0, 1, C, S), L(1, 0, w - H - 1, C, H), R(0, C - g.T, S + 3, C), R(w - H - 4, C - g.T, w, C),
               R(0, 0, H + 4, g.T), R(w - S - 3, 0, w, g.T)], []


@glifo("Y")
def Y_(g):
    S, H = g.S, g.H
    w = 12 + S
    x = (w - S) // 2
    return w, [L(x, 9, 1, C, S), L(x + S - H, 9, w - H - 1, C, H), g.v(x, 0, 10), g.serif(x),
               R(0, C - g.T, S + 3, C), R(w - H - 4, C - g.T, w, C)], []


@glifo("Z")
def Z(g):
    S, H = g.S, g.H
    w = 11 + S
    return w, [g.h(0, w, C - H), g.h(0, w, 0), L(0, H, w - S, C - H, S),
               R(0, C - 6, max(1, H), C - H), R(w - max(1, H), H, w, 6)], []


# --- números (todos com a mesma largura: tabulares)
def num(f):
    def g_num(g):
        w = 9 + 2 * g.S
        s, c_ = f(g, w, g.S, g.H)
        return w, s, c_
    return g_num


def digito(n):
    def d(f):
        GL[n] = num(f)
        return f
    return d


@digito("zero")
def _0(g, w, S, H):
    return [O(1, 0, w - 1, C, S, H)], []


@digito("one")
def _1(g, w, S, H):
    x = (w - S) // 2 + 1
    return [g.v(x, 0, C), L(x - 5, C - 6, x, C - 1, max(2, H) + 1), R(x - 3, 0, x + S + 3, g.T)], []


@digito("two")
def _2(g, w, S, H):
    return [O(1, C - 13, w - 1, C, S, H, clip=(0, C - 6.5, w, C)), R(1, C - 8, 1 + max(2, S - 1), C - 5),
            L(1, H, w - 1 - S, C - 6, S), g.h(1, w - 1, 0, H), R(w - 1 - max(1, H), H, w - 1, 5)], []


@digito("three")
def _3(g, w, S, H):
    return [O(1, 10, w - 2, C, S, H, clip=(w * .3, 10, w, C)), O(1, 10, w - 2, C, S, H, clip=(0, C - 5, w * .3 + 1, C)),
            O(0, 0, w - 1, 10 + H, S, H, clip=(w * .3, 0, w, 10 + H)), O(0, 0, w - 1, 10 + H, S, H, clip=(0, 0, w * .3 + 1, 5)),
            R(int(w * .3), 10, w - S, 10 + H)], []


@digito("four")
def _4(g, w, S, H):
    x = w - S - 3
    fi = max(1, H)
    return [g.v(x, 0, C), L(0, 6, x, C - 1, fi + 1), g.h(0, w, 6), R(x - 2, 0, x + S + 2, g.T)], []


@digito("five")
def _5(g, w, S, H):
    return [g.h(2, w - 2, C - H), R(w - 2 - max(1, H), C - 4, w - 2, C - H), g.v(2, 11, C, max(2, H)),
            O(0, 0, w - 1, 14, S, H, clip=(w * .35, 0, w, 14)), R(2, 12, int(w * .35) + 1, 12 + H),
            O(0, 0, w - 1, 14, S, H, clip=(0, 0, w * .35 + 1, 5))], []


@digito("six")
def _6(g, w, S, H):
    return [O(1, 0, w - 1, 13, S, H), g.v(1, 7, C - 7), O(1, C - 14, w, C, S, H, clip=(0, C - 7.5, w - 1, C)),
            g.terminal(w - 2 - max(2, S - 1), C - H - 2)], []


@digito("seven")
def _7(g, w, S, H):
    return [g.h(1, w - 1, C - H), L(3, 0, w - 1 - S, C - H, S), R(1, C - 6, 1 + max(1, H), C - H), R(1, 0, S + 5, g.T)], []


@digito("eight")
def _8(g, w, S, H):
    return [O(2, 10, w - 2, C, S, H), O(1, 0, w - 1, 10 + H, S, H)], []


@digito("nine")
def _9(g, w, S, H):
    return [O(1, C - 13, w - 1, C, S, H), g.v(w - 1 - S, 7, C - 7), O(0, 0, w - 1, 14, S, H, clip=(1, 0, w, 7.5)),
            g.terminal(2, H - 1)], []
