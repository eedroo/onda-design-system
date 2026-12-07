"""Farol redesign: generate star geometry + logo lockups as outlined SVG."""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib.instancer import instantiateVariableFont

OUT = sys.argv[1]
FONTDIR = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

# ---------- Farol geometry ----------
# Centre (0,0). Horizontal tips longer than vertical: "farol no horizonte".
RH, RV = 100.0, 84.0   # tip reach horizontal / vertical
K = 0.035              # nudge toward neighbouring tip (body plumpness)
W = 0.09               # control distance from centre (lower = deeper curves, finer needles)

def star_path(rh=RH, rv=RV, k=K, w=W, cx=0.0, cy=0.0):
    # tips: top, right, bottom, left
    T = (0, -rv); R = (rh, 0); B = (0, rv); L = (-rh, 0)
    sgn = lambda v: (v > 0) - (v < 0)
    def seg(p, q):
        # cubic from tip p to tip q: each control sits on its tip's axis at fraction w
        # from the centre, nudged by k toward the other tip (plumpness of the body)
        c1 = (p[0] * w + sgn(q[0]) * k * rh, p[1] * w + sgn(q[1]) * k * rv)
        c2 = (q[0] * w + sgn(p[0]) * k * rh, q[1] * w + sgn(p[1]) * k * rv)
        return c1, c2, q
    pts = [T, R, B, L, T]
    d = f"M{T[0]+cx:.2f} {T[1]+cy:.2f}"
    for p, q in zip(pts, pts[1:]):
        c1, c2, e = seg(p, q)
        d += f" C{c1[0]+cx:.2f} {c1[1]+cy:.2f} {c2[0]+cx:.2f} {c2[1]+cy:.2f} {e[0]+cx:.2f} {e[1]+cy:.2f}"
    return d + "Z"

RING = 46.0      # circle radius
RING_W = 3.0     # stroke

def farol_group(ink, ring=True, cx=0, cy=0, scale=1.0, ring_w=RING_W):
    s = f'<g transform="translate({cx} {cy}) scale({scale})">'
    if ring:
        s += f'<circle r="{RING}" fill="none" stroke="{ink}" stroke-width="{ring_w}"/>'
    s += f'<path d="{star_path()}" fill="{ink}"/></g>'
    return s

def orbit_group(ink, cx=0, cy=0, scale=1.0):
    s = f'<g transform="translate({cx} {cy}) scale({scale})">'
    s += f'<ellipse rx="118" ry="66" transform="rotate(35)" fill="none" stroke="{ink}" stroke-width="4"/>'
    s += f'<path d="{star_path(76, 76, 0.045, 0.11)}" fill="{ink}"/></g>'
    return s

def svg(w, h, body, vb=None):
    vb = vb or f"0 0 {w} {h}"
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}">{body}</svg>\n'

# ---------- text to outlines ----------
def text_path(font, text, size, x, y, tracking=0.0):
    gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font["head"].unitsPerEm
    hm = font["hmtx"]; sc = size / upm
    d_all = []; pen_x = 0.0
    for ch in text:
        if ch == " ":
            pen_x += hm[cmap[32]][0] + tracking * upm; continue
        gname = cmap[ord(ch)]
        sp = SVGPathPen(gs)
        tp = TransformPen(sp, (sc, 0, 0, -sc, x + pen_x * sc, y))
        gs[gname].draw(tp)
        d_all.append(sp.getCommands())
        pen_x += hm[gname][0] + tracking * upm
    return " ".join(d_all), pen_x * sc

anton = TTFont(os.path.join(FONTDIR, "Anton.ttf"))
jbm_var = TTFont(os.path.join(FONTDIR, "JBM.ttf"))
jbm = instantiateVariableFont(jbm_var, {"wght": 500})

# wordmark metrics
CAP = 200.0                      # target cap height px
anton_cap = anton["OS/2"].sCapHeight
anton_upm = anton["head"].unitsPerEm
ASIZE = CAP * anton_upm / anton_cap
wd, ww = text_path(anton, "ONDA", ASIZE, 0, 0, tracking=0.0)

def wordmark_svg(ink, with_farol=True, descriptor=None):
    pad = 24
    farol_h = CAP * 0.74            # farol tip-to-tip vertical size relative to cap
    fscale = farol_h / (2 * RV)
    fw = 2 * RH * fscale
    gap = CAP * 0.16
    x0 = pad + (fw + gap if with_farol else 0)
    base = pad + CAP
    body = ""
    if with_farol:
        body += farol_group(ink, True, pad + fw / 2, pad + CAP / 2, fscale, ring_w=RING_W * 1.3)
    d, w = text_path(anton, "ONDA", ASIZE, x0, base)
    body += f'<path d="{d}" fill="{ink}"/>'
    W_ = x0 + w + pad; H_ = base + pad
    if descriptor:
        dsize = CAP * 0.15
        dd, dw = text_path(jbm, descriptor, dsize, 0, 0, tracking=0.22)
        dx = x0 + (w - dw) / 2
        dy = base + CAP * 0.36
        dd, _ = text_path(jbm, descriptor, dsize, dx, dy, tracking=0.22)
        body += f'<path d="{dd}" fill="{ink}"/>'
        H_ = dy + pad
    return svg(round(W_), round(H_), body)

INKS = {"tinta": "#151412", "areia": "#F2EEE6"}
for name, ink in INKS.items():
    open(f"{OUT}/onda-principal-{name}.svg", "w").write(wordmark_svg(ink))
    open(f"{OUT}/onda-wordmark-{name}.svg", "w").write(wordmark_svg(ink, with_farol=False))
    for sub in ["TEAM", "SPACE", "OS", "LAB"]:
        open(f"{OUT}/onda-{sub.lower()}-{name}.svg", "w").write(wordmark_svg(ink, descriptor=sub))
    open(f"{OUT}/farol-{name}.svg", "w").write(svg(240, 200, farol_group(ink, True, 120, 100, 1.0)))
    open(f"{OUT}/farol-solido-{name}.svg", "w").write(
        svg(240, 200, f'<g transform="translate(120 100)"><path d="{star_path(100, 84, 0.06, 0.16)}" fill="{ink}"/></g>'))
    open(f"{OUT}/orbita-{name}.svg", "w").write(svg(280, 220, orbit_group(ink, 140, 110, 1.0)))

# avatar: farol on gradient Mare
avatar = ('<defs><radialGradient id="g" cx="0.25" cy="0.85" r="1.1">'
          '<stop offset="0" stop-color="#08090C"/><stop offset="0.5" stop-color="#2340FF"/>'
          '<stop offset="1" stop-color="#F2EEE6"/></radialGradient></defs>'
          '<rect width="512" height="512" fill="url(#g)"/>' + farol_group("#FFFFFF", True, 256, 256, 1.9, ring_w=2.6))
open(f"{OUT}/avatar-farol-mare.svg", "w").write(svg(512, 512, avatar))
# favicon
fav = '<rect width="64" height="64" rx="14" fill="#08090C"/>' + \
      f'<g transform="translate(32 32) scale(0.27)"><path d="{star_path(100, 84, 0.06, 0.16)}" fill="#F2EEE6"/></g>'
open(f"{OUT}/favicon.svg", "w").write(svg(64, 64, fav))
# old-vs-new comparison helper
print("ok", ASIZE, ww)

# ---------- graphic elements ----------
import math
def frequencia(ink, w=1200, h=600, n=18, op=1.0):
    paths = []
    for i in range(n):
        t = i / (n - 1) - 0.5
        pts = []
        for s in range(0, 241):
            x = w * s / 240
            u = s / 240
            node = 0.4
            spread = (abs(u - node) ** 0.9) * 1.6 + 0.02
            y = h * 0.5 + math.sin(u * math.pi * 2.1 + 0.6) * h * 0.22 + t * h * 0.55 * spread
            pts.append(f"{x:.1f} {y:.1f}")
        paths.append('<path d="M' + " L".join(pts) + f'" fill="none" stroke="{ink}" stroke-width="1" opacity="{op}"/>')
    return svg(w, h, "".join(paths))
open(f"{OUT}/frequencia-areia.svg", "w").write(frequencia("#F2EEE6"))
open(f"{OUT}/frequencia-tinta.svg", "w").write(frequencia("#151412"))

def luz(name, stops, w=1080, h=1350):
    grad = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    body = ('<defs><radialGradient id="g" cx="0.3" cy="0.75" r="0.95">' + grad + '</radialGradient>'
            '<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90"/></filter>'
            '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>'
            '<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0"/></filter></defs>'
            f'<rect width="{w}" height="{h}" fill="#08090C"/>'
            f'<g filter="url(#b)"><path d="M-600 {h*0.95} C {w*0.2} {h*0.35}, {w*0.55} {h*0.55}, {w+600} {h*0.15} L {w+600} {h+600} L -600 {h+600} Z" fill="url(#g)"/></g>'
            f'<rect width="{w}" height="{h}" filter="url(#n)"/>')
    open(f"{OUT}/luz-{name}.svg", "w").write(svg(w, h, body))
luz("mare", [(0, "#F2EEE6"), (0.35, "#2340FF"), (1, "#08090C")])
luz("iridescente", [(0, "#3EE6D4"), (0.3, "#E03CFF"), (0.6, "#7A2BFF"), (0.85, "#2340FF"), (1, "#08090C")])
luz("brasa", [(0, "#FFB49A"), (0.3, "#FF4D1F"), (0.65, "#8A1020"), (1, "#08090C")])

grid = '<rect width="640" height="640" fill="#F2EEE6"/>' + "".join(
    f'<path d="M{i*64} 0V640M0 {i*64}H640" stroke="#D9D6CE" stroke-width="1"/>' for i in range(11))
open(f"{OUT}/grelha-areia.svg", "w").write(svg(640, 640, grid))
