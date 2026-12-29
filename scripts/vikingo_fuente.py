"""Genera public/fonts/runa.ttf: letra rúnica propia de trazos rectos y puntas talladas.

Requiere fonttools (pip install fonttools). Uso: python scripts/vikingo_fuente.py
"""
import math
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

OUT = Path(__file__).resolve().parent.parent / 'public' / 'fonts' / 'runa.ttf'
GROSOR = 78
H, M = 700, 350

# caracter: (ancho, trazos). Cada trazo es una lista de puntos (x, y) unidos por rectas.
L = {
    'A': (420, [[(0, 0), (210, H), (420, 0)], [(80, 210), (350, 320)]]),
    'B': (360, [[(0, 0), (0, H)], [(0, H), (330, 525), (0, M)], [(0, M), (360, 175), (0, 0)]]),
    'C': (340, [[(340, H), (0, 500), (0, 200), (340, 0)]]),
    'D': (380, [[(0, 0), (0, H), (380, M), (0, 0)]]),
    'E': (320, [[(0, 0), (0, H)], [(0, H), (320, 610)], [(0, M), (260, 340)], [(0, 0), (320, 90)]]),
    'F': (320, [[(0, 0), (0, H)], [(0, H), (320, 560)], [(0, 450), (270, 320)]]),
    'G': (370, [[(350, H), (0, 500), (0, 200), (220, 0), (370, 150), (370, 340), (190, 340)]]),
    'H': (360, [[(0, 0), (0, H)], [(360, 0), (360, H)], [(0, 420), (360, 280)]]),
    'I': (0, [[(0, 0), (0, H)]]),
    'J': (280, [[(280, H), (280, 190), (140, 0), (0, 150)]]),
    'K': (340, [[(0, 0), (0, H)], [(320, H), (0, M), (340, 0)]]),
    'L': (290, [[(0, H), (0, 0), (290, 170)]]),
    'M': (480, [[(0, 0), (0, H), (240, 340), (480, H), (480, 0)]]),
    'N': (360, [[(0, 0), (0, H), (360, 0), (360, H)]]),
    'O': (440, [[(220, H), (440, 500), (440, 200), (220, 0), (0, 200), (0, 500), (220, H)], [(220, 190), (220, 510)]]),
    'P': (330, [[(0, 0), (0, H)], [(0, H), (330, 500), (0, 300)]]),
    'Q': (440, [[(220, H), (440, 500), (440, 200), (220, 0), (0, 200), (0, 500), (220, H)], [(230, 250), (440, 0)]]),
    'R': (340, [[(0, 0), (0, H)], [(0, H), (330, 520), (0, 320), (340, 0)]]),
    'S': (320, [[(320, H), (0, 500), (320, 210), (0, 0)]]),
    'T': (380, [[(190, 0), (190, H)], [(0, 540), (190, H), (380, 540)]]),
    'U': (360, [[(0, H), (0, 180), (180, 0), (360, 180), (360, H)]]),
    'V': (400, [[(0, H), (200, 0), (400, H)]]),
    'W': (560, [[(0, H), (140, 0), (280, 440), (420, 0), (560, H)]]),
    'X': (370, [[(0, 0), (370, H)], [(0, H), (370, 0)]]),
    'Y': (380, [[(0, H), (190, M), (380, H)], [(190, M), (190, 0)]]),
    'Z': (340, [[(0, H), (340, H), (0, 0), (340, 0)]]),
    '0': (380, [[(190, H), (380, 540), (380, 160), (190, 0), (0, 160), (0, 540), (190, H)]]),
    '1': (220, [[(0, 540), (170, H), (170, 0)]]),
    '2': (340, [[(0, 540), (170, H), (340, 540), (340, 440), (0, 0), (340, 0)]]),
    '3': (330, [[(0, H), (330, H), (130, 420), (330, 260), (330, 170), (170, 0), (0, 120)]]),
    '4': (380, [[(270, 0), (270, H), (0, 210), (380, 210)]]),
    '5': (340, [[(320, H), (20, H), (0, 390), (200, 440), (340, 300), (340, 160), (170, 0), (0, 110)]]),
    '6': (350, [[(300, H), (0, 340), (0, 150), (175, 0), (350, 150), (350, 280), (175, 410), (40, 320)]]),
    '7': (340, [[(0, H), (340, H), (100, 0)]]),
    '8': (350, [[(175, H), (330, 560), (175, 390), (20, 560), (175, H)], [(175, 390), (350, 210), (175, 0), (0, 210), (175, 390)]]),
    '9': (350, [[(50, 0), (350, 360), (350, 550), (175, H), (0, 550), (0, 420), (175, 290), (310, 380)]]),
    '.': (0, [[(0, 0), (0, 30)]]),
    ',': (60, [[(60, 60), (0, -100)]]),
    ':': (0, [[(0, 140), (0, 170)], [(0, 450), (0, 480)]]),
    ';': (60, [[(60, 450), (60, 480)], [(60, 170), (0, 0)]]),
    '-': (220, [[(0, 300), (220, 300)]]),
    '·': (0, [[(0, 320), (0, 350)]]),
    '_': (340, [[(0, -80), (340, -80)]]),
    '!': (0, [[(0, H), (0, 220)], [(0, 0), (0, 30)]]),
    '?': (320, [[(0, 540), (160, H), (320, 540), (160, 350), (160, 220)], [(160, 0), (160, 30)]]),
    '/': (300, [[(0, -40), (300, 740)]]),
    '(': (150, [[(150, 760), (0, 520), (0, 180), (150, -60)]]),
    ')': (150, [[(0, 760), (150, 520), (150, 180), (0, -60)]]),
    '+': (320, [[(160, 180), (160, 500)], [(0, 340), (320, 340)]]),
    '=': (320, [[(0, 420), (320, 420)], [(0, 240), (320, 240)]]),
    "'": (0, [[(0, H), (0, 540)]]),
    '"': (130, [[(0, H), (0, 540)], [(130, H), (130, 540)]]),
    '&': (400, [[(400, 0), (60, 500), (180, H), (300, 540), (0, 200), (0, 120), (130, 0), (400, 280)]]),
    '#': (380, [[(100, 0), (160, H)], [(250, 0), (310, H)], [(0, 230), (340, 230)], [(40, 470), (380, 470)]]),
    '$': (320, [[(320, 580), (160, 660), (0, 520), (320, 190), (160, 40), (0, 120)], [(160, -80), (160, 780)]]),
    '%': (440, [[(40, 0), (400, H)], [(80, H), (160, 590), (80, 480), (0, 590), (80, H)], [(360, 220), (440, 110), (360, 0), (280, 110), (360, 220)]]),
    '<': (300, [[(300, 600), (0, 350), (300, 100)]]),
    '>': (300, [[(0, 600), (300, 350), (0, 100)]]),
    '°': (160, [[(80, H), (160, 620), (80, 540), (0, 620), (80, H)]]),
}


def volteado(car):
    ancho, trazos = L[car]
    return ancho, [[(x, 560 - y) for x, y in t] for t in trazos]


L['¡'], L['¿'] = volteado('!'), volteado('?')
for base, acento in zip('AEIOU', 'ÁÉÍÓÚ'):
    ancho, trazos = L[base]
    c = ancho / 2
    L[acento] = (ancho, trazos + [[(c - 20, 815), (c + 70, 920)]])
ancho, trazos = L['U']
L['Ü'] = (ancho, trazos + [[(90, 850), (90, 880)], [(270, 850), (270, 880)]])
ancho, trazos = L['N']
L['Ñ'] = (ancho, trazos + [[(40, 830), (130, 900), (230, 830), (320, 900)]])


def capsula(pen, p0, p1):
    """Un trazo con puntas en bisel, como tallado a cuchillo. Todos giran igual."""
    (x0, y0), (x1, y1) = p0, p1
    largo = math.hypot(x1 - x0, y1 - y0)
    ux, uy = (x1 - x0) / largo, (y1 - y0) / largo
    h, t = GROSOR / 2, GROSOR * .55
    nx, ny = -uy * h, ux * h
    puntos = [(x0 - ux * t, y0 - uy * t), (x0 + nx, y0 + ny), (x1 + nx, y1 + ny),
              (x1 + ux * t, y1 + uy * t), (x1 - nx, y1 - ny), (x0 - nx, y0 - ny)]
    puntos = [(round(x), round(y)) for x, y in puntos]
    pen.moveTo(puntos[0])
    for p in puntos[1:]:
        pen.lineTo(p)
    pen.closePath()


orden, glifos, metricas, mapa = ['.notdef', 'space'], {}, {}, {32: 'space', 160: 'space'}
for nombre, avance in (('.notdef', 500), ('space', 250)):
    glifos[nombre] = TTGlyphPen(None).glyph()
    metricas[nombre] = (avance, 0)

margen = GROSOR / 2 + 34
for car, (ancho, trazos) in L.items():
    nombre = f'u{ord(car):04X}'
    pen = TTGlyphPen(None)
    xs = []
    for trazo in trazos:
        desplazado = [(x + margen, y) for x, y in trazo]
        for a, b in zip(desplazado, desplazado[1:]):
            capsula(pen, a, b)
        xs += [x for x, _ in desplazado]
    glifos[nombre] = pen.glyph()
    metricas[nombre] = (round(ancho + 2 * margen), round(min(xs) - GROSOR / 2))
    orden.append(nombre)
    mapa[ord(car)] = nombre
    if car.isalpha():
        mapa[ord(car.lower())] = nombre  # las minusculas usan la misma forma

fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(orden)
fb.setupCharacterMap(mapa)
fb.setupGlyf(glifos)
fb.setupHorizontalMetrics(metricas)
fb.setupHorizontalHeader(ascent=940, descent=-200)
fb.setupNameTable({'familyName': 'Runa', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=940, sTypoDescender=-200, usWinAscent=960, usWinDescent=220, sCapHeight=H)
fb.setupPost()
OUT.parent.mkdir(parents=True, exist_ok=True)
fb.save(str(OUT))
print('fuente lista:', OUT, len(orden), 'glifos')
