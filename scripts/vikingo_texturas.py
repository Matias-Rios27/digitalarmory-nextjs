"""Genera las texturas rasgadas del tema vikingo en public/img/vikingo.

Cada marco es un 9-slice (border-image): los bordes y el centro son periodicos,
asi se repiten sin costuras. Uso: python scripts/vikingo_texturas.py
"""
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'public' / 'img' / 'vikingo'
rng = np.random.default_rng(7)


def ruido1d(n, corte):
    """Ruido periodico de largo n, normalizado a [-1, 1]."""
    espectro = np.fft.rfft(rng.standard_normal(n))
    espectro[corte:] = 0
    espectro[0] = 0
    r = np.fft.irfft(espectro, n)
    return r / np.abs(r).max()


def ruido2d(alto, ancho, corte_y, corte_x):
    """Ruido periodico 2D; cortes distintos dan vetas."""
    f = np.fft.fft2(rng.standard_normal((alto, ancho)))
    fy = np.fft.fftfreq(alto) * alto
    fx = np.fft.fftfreq(ancho) * ancho
    g = np.exp(-((fy[:, None] / corte_y) ** 2 + (fx[None, :] / corte_x) ** 2))
    g[0, 0] = 0
    r = np.fft.ifft2(f * g).real
    return r / np.abs(r).max()


def color(hexa):
    return np.array([int(hexa[i:i + 2], 16) for i in (1, 3, 5)], dtype=float)


def mezclar(base, tono, peso):
    return base + (color(tono) - base) * np.clip(peso, 0, 1)[..., None]


def marco(nombre, lado, corte, base, quemado, diente, fino, radio, ancho_quemado, manchas=0.0,
          vetas=False, remaches=None, filo=None):
    medio = lado - 2 * corte
    y, x = np.mgrid[0:lado, 0:lado].astype(float)
    ix = (np.arange(lado) - corte) % medio
    iy = ix.copy()

    bordes = []
    for _ in range(4):
        perfil = diente * (ruido1d(medio, 9) * .5 + .5) + fino * ruido1d(medio, 38)
        bordes.append(np.clip(perfil[ix], 0, None) + 1)
    arriba, abajo, izq, der = bordes

    dl = x - izq[:, None]
    dr = (lado - 1 - x) - der[:, None]
    dt = y - arriba[None, :]
    db = (lado - 1 - y) - abajo[None, :]
    dx, dy = np.minimum(dl, dr), np.minimum(dt, db)
    d = np.minimum(dx, dy)
    if radio:  # esquinas redondeadas e irregulares
        esquina = (dx < radio) & (dy < radio)
        d = np.where(esquina, radio - np.hypot(radio - dx, radio - dy), d)

    n_grande = ruido2d(medio, medio, 5, 5)[np.ix_(iy, ix)]
    n_fino = ruido2d(medio, medio, 70, 70)[np.ix_(iy, ix)]
    d = d + n_fino * fino * .8

    rgb = np.ones((lado, lado, 3)) * color(base)
    rgb += (n_grande * 16 + n_fino * 9)[..., None]
    if vetas:
        v = ruido2d(medio, medio, 40, 2.5)[np.ix_(iy, ix)]
        rgb += (v * 20)[..., None] * np.array([1.0, .72, .5])
    if manchas:
        m = ruido2d(medio, medio, 9, 9)[np.ix_(iy, ix)]
        rgb = mezclar(rgb, quemado, (m - .25) * manchas)

    cerca = np.clip(1 - d / ancho_quemado, 0, 1)
    rgb = mezclar(rgb, quemado, cerca ** 1.6 * (1 + n_grande * .5))
    rgb = mezclar(rgb, '#140a04', np.clip(1 - d / (ancho_quemado * .22), 0, 1))
    if filo:  # filete claro cerca del borde (metal o madera trabajada)
        rgb = mezclar(rgb, filo, np.clip(1 - np.abs(d - ancho_quemado * .55) / 2.2, 0, 1) * .85)

    if remaches:
        centro, r = remaches
        for cy in (centro, lado - 1 - centro):
            for cx in (centro, lado - 1 - centro):
                dist = np.hypot(x - cx, y - cy)
                luz = np.clip(1 - np.hypot(x - cx + r * .35, y - cy + r * .35) / (r * 1.3), 0, 1)
                clavo = color('#3b3a38') + luz[..., None] * 150
                m = np.clip(r - dist, 0, 1)[..., None]
                sombra = np.clip(1 - (dist - r) / 6, 0, 1) * (dist > r)
                rgb = mezclar(rgb, '#0b0603', sombra * .7)
                rgb = rgb * (1 - m) + clavo * m

    alfa = np.clip(d + .5, 0, 1) * 255
    img = np.dstack([np.clip(rgb, 0, 255), alfa]).astype(np.uint8)
    Image.fromarray(img, 'RGBA').save(OUT / f'{nombre}.png', optimize=True)


def fondo_madera(lado=640):
    """Tablones oscuros repetibles para el fondo de la pagina."""
    rgb = np.ones((lado, lado, 3)) * color('#1a1009')
    vetas = ruido2d(lado, lado, 3, 70)
    rgb += (vetas * 13 + ruido2d(lado, lado, 90, 90) * 4)[..., None] * np.array([1.0, .68, .45])
    tablon = lado // 4
    for i in range(4):
        x0 = i * tablon
        rgb[:, x0:x0 + tablon] += (rng.uniform(-7, 7)) * np.array([1.0, .7, .5])
        junta = (ruido1d(lado, 12) * 2).astype(int)
        for y in range(lado):
            for dx, v in ((-1, .55), (0, .3), (1, .55), (2, 1.25)):
                rgb[y, (x0 + junta[y] + dx) % lado] *= v
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(OUT / 'madera-fondo.jpg', quality=82)


def guardar(nombre, rgb, alfa):
    img = np.dstack([np.clip(rgb, 0, 255), np.clip(alfa, 0, 1) * 255]).astype(np.uint8)
    Image.fromarray(img, 'RGBA').save(OUT / f'{nombre}.png', optimize=True)


def lapida(ancho=500, alto=780):
    """Piedra rúnica con remate en arco, para las tarjetas de producto."""
    y, x = np.mgrid[0:alto, 0:ancho].astype(float)
    cx, rx, ry = ancho / 2, ancho / 2 - 8, 170.0
    lados = np.minimum(x - 8, ancho - 9 - x)
    d_base = np.minimum(lados, alto - 9 - y)
    ex, ey = x - cx, y - ry - 8
    r = np.hypot(ex / rx, ey / ry)
    pendiente = np.maximum(np.hypot(ex / rx ** 2, ey / ry ** 2), 1e-6)
    d = np.where(y < ry + 8, (1 - r) * r / pendiente, d_base)
    d = np.where((y < ry + 8) & (r < .5), np.minimum(rx, ry) * .5, d)
    grande = ruido2d(alto, ancho, 9, 6)
    medio = ruido2d(alto, ancho, 38, 24)
    fino = ruido2d(alto, ancho, 120, 80)
    d = d + medio * 7 + fino * 2.5
    rgb = np.ones((alto, ancho, 3)) * color('#dcc595') + (grande * 9 + fino * 6)[..., None]
    rgb = mezclar(rgb, '#8a5a2a', (medio - .3) * .12)
    cerca = np.clip(1 - d / 42, 0, 1)
    rgb = mezclar(rgb, '#5c3413', cerca ** 1.5)
    rgb = mezclar(rgb, '#140a04', np.clip(1 - d / 9, 0, 1))
    surco = np.clip(1 - np.abs(d - 19) / 2.0, 0, 1)
    rgb = mezclar(rgb, '#4a2a10', surco * .75)
    rgb = mezclar(rgb, '#f3e3ba', np.clip(1 - np.abs(d - 22.5) / 1.6, 0, 1) * .8)
    guardar('lapida', rgb, d + .5)


def disco(lado):
    y, x = np.mgrid[0:lado, 0:lado].astype(float)
    c = (lado - 1) / 2
    return x, y, c, np.hypot(x - c, y - c)


def hierro(rgb, x, y, c, radio, desde, hasta, remaches):
    aro = np.clip(radio - desde, 0, 1) * np.clip(hasta - radio, 0, 1)
    brillo = np.clip(1 - np.hypot(x - c * .55, y - c * .45) / (c * 1.5), 0, 1)
    metal = color('#2e2a27') + brillo[..., None] * 120 + (ruido2d(*radio.shape, 90, 90) * 12)[..., None]
    rgb = rgb * (1 - aro[..., None]) + metal * aro[..., None]
    centro = (desde + hasta) / 2
    for i in range(remaches):
        a = 2 * np.pi * (i + .5) / remaches
        px, py = c + centro * np.cos(a), c + centro * np.sin(a)
        rr = (hasta - desde) * .3
        dist = np.hypot(x - px, y - py)
        luz = np.clip(1 - np.hypot(x - px + rr * .4, y - py + rr * .4) / (rr * 1.4), 0, 1)
        m = np.clip(rr - dist, 0, 1)[..., None]
        rgb = mezclar(rgb, '#0d0805', np.clip(1 - (dist - rr) / 4, 0, 1) * (dist > rr) * .6)
        rgb = rgb * (1 - m) + (color('#453f3a') + luz[..., None] * 170) * m
    for borde in (desde, hasta):
        rgb = mezclar(rgb, '#0d0805', np.clip(1 - np.abs(radio - borde) / 2.0, 0, 1) * .85)
    return rgb


def escudo(nombre, pintura, lado=192):
    """Escudo redondo de tablas con aro de hierro."""
    x, y, c, radio = disco(lado)
    vetas = ruido2d(lado, lado, 2.5, 30)
    rgb = np.ones((lado, lado, 3)) * color(pintura) + (vetas * 30)[..., None] * np.array([1.0, .75, .55])
    for junta in range(lado // 5, lado, lado // 5):
        rgb = mezclar(rgb, '#150a04', np.clip(1 - np.abs(x - junta) / 1.8, 0, 1) * .8)
    rgb = mezclar(rgb, '#120803', np.clip((radio - c * .45) / (c * .5), 0, 1) * .55)
    rgb = hierro(rgb, x, y, c, radio, c * .76, c - 2, 10)
    guardar(nombre, rgb, c - radio - .5)


def aro(lado=560):
    """Aro de hierro remachado con centro transparente."""
    x, y, c, radio = disco(lado)
    rgb = hierro(np.zeros((lado, lado, 3)), x, y, c, radio, c * .88, c - 2, 24)
    guardar('aro', rgb, np.minimum(c - radio - .5, radio - c * .87))


def sello(lado=256):
    """Sello de lacre con borde irregular."""
    x, y, c, radio = disco(lado)
    ang = np.arctan2(y - c, x - c)
    borde = c * .9 + 7 * np.sin(ang * 7 + 1) + 4 * np.sin(ang * 13)
    d = borde - radio + ruido2d(lado, lado, 30, 30) * 4
    rgb = np.ones((lado, lado, 3)) * color('#8e241c') + (ruido2d(lado, lado, 8, 8) * 22)[..., None]
    rgb = mezclar(rgb, '#d05a45', np.clip(1 - np.abs(radio - c * .66) / 6, 0, 1) * (y < c) * .7)
    rgb = mezclar(rgb, '#3f0b08', np.clip(1 - np.abs(radio - c * .66) / 6, 0, 1) * (y >= c) * .8)
    rgb = mezclar(rgb, '#4a0f0a', np.clip(1 - d / 16, 0, 1))
    guardar('sello', rgb, d + .5)


OUT.mkdir(parents=True, exist_ok=True)
marco('pergamino', 512, 64, '#ddc28c', '#6b3812', diente=13, fino=3, radio=40, ancho_quemado=34, manchas=.12)
marco('rotulo', 320, 48, '#e8d3a4', '#7d4a1d', diente=9, fino=2.5, radio=24, ancho_quemado=20, manchas=.08)
marco('tinta', 512, 64, '#150e09', '#050302', diente=16, fino=4, radio=36, ancho_quemado=30)
marco('madera', 512, 64, '#3d2413', '#160c05', diente=8, fino=3, radio=30, ancho_quemado=30, vetas=True,
      remaches=(36, 9), filo='#8a5a2c')
marco('boton-ambar', 192, 40, '#e8952f', '#7c3a08', diente=4, fino=1, radio=30, ancho_quemado=16)
marco('boton-hueso', 192, 40, '#e9d6a8', '#8a5524', diente=4, fino=1, radio=30, ancho_quemado=16)
marco('boton-hierro', 192, 40, '#2b241f', '#0c0806', diente=4, fino=1, radio=30, ancho_quemado=16, filo='#b59766')
fondo_madera()
lapida()
escudo('escudo', '#5a371c')
escudo('escudo-activo', '#b5531a')
aro()
sello()
print('texturas listas:', sorted(p.name for p in OUT.iterdir()))
