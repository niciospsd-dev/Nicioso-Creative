"""Gera o especime.png (precisa de Pillow)."""
import os
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))


def fonte(estilo, px):
    return ImageFont.truetype(os.path.join(AQUI, "ttf", f"NiciosoBit-{estilo}.ttf"), px * 32)


im = Image.new("RGB", (1600, 2000), "#f4f4ef")
d = ImageDraw.Draw(im)
d.fontmode = "1"
d.text((80, 40), "abc", font=fonte("Regular", 12), fill="black")
d.text((80, 380), "abc", font=fonte("Italic", 12), fill="black")
d.text((900, 150), "Nicioso Bit", font=fonte("Black", 3), fill="black")
d.text((900, 270), "5 pesos + itálico", font=fonte("Italic", 2), fill="black")
y = 800
for peso in ("Light", "Regular", "Medium", "Bold", "Black"):
    it = "Italic" if peso == "Regular" else peso + "Italic"
    d.text((80, y), f"{peso} Ação", font=fonte(peso, 3), fill="black")
    d.text((820, y), "coração 2026", font=fonte(it, 3), fill="black")
    y += 120
d.rectangle((0, 1440, 1600, 2000), fill="#0b0b0b")
for i, (estilo, texto) in enumerate((("Regular", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"), ("Regular", "abcdefghijklmnopqrstuvwxyz 0123456789"),
                                     ("Medium", "ÁÀÂÃÉÊÍÓÔÕÚÜÇ áàâãéêíóôõúüç"), ("Italic", "R$ 1.250,00 (50%) “não é?” — @#&!"),
                                     ("Bold", "Pão, maçã e três pêssegos."))):
    d.text((80, 1490 + i * 96), texto, font=fonte(estilo, 2), fill="#f4f4ef")
im.save(os.path.join(AQUI, "especime.png"))
