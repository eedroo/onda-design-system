"""Renderiza a família Matéria 3D da ONDA para assets/materia/ (PNG transparente).

Uso, na raiz do repositório (precisa de `npm install` e de `pip install playwright pillow`
com `playwright install chromium`):

    python3 scripts/materia/shoot.py            # tudo
    python3 scripts/materia/shoot.py clay-cacho # só um

A geometria, os materiais e a luz estão em scripts/materia/render.html (three.js).
"""
import base64, http.server, os, socketserver, sys, threading
from functools import partial
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "assets", "materia")
JOBS = {
    "clay-icosaedro": "shape=icosaedro&mat=clay&flat=1",
    "clay-cacho": "shape=cacho&mat=clay",
    "clay-torcido": "shape=torcido&mat=clay",
    "clay-onda": "shape=onda&mat=clay&fit=0.8",
    "vidro-blob": "shape=blob&mat=vidro",
    "vidro-torcido": "shape=torcido&mat=vidro",
    "vidro-cacho": "shape=cacho&mat=vidro",
    "wire-coracao-tinta": "shape=coracao&ink=%23151412&fit=0.72",
    "wire-coracao-areia": "shape=coracao&ink=%23F2EEE6&fit=0.72",
    "wire-esfera-tinta": "shape=esfera-wire&ink=%23151412",
    "wire-esfera-areia": "shape=esfera-wire&ink=%23F2EEE6",
    "wire-onda-tinta": "shape=onda-wire&ink=%23151412&fit=0.8",
    "wire-onda-areia": "shape=onda-wire&ink=%23F2EEE6&fit=0.8",
}

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def serve():
    handler = partial(QuietHandler, directory=ROOT)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

def trim(path):
    im = Image.open(path); bb = im.getbbox(); w, h = im.size
    m = int(max(bb[2] - bb[0], bb[3] - bb[1]) * 0.06)
    im.crop((max(bb[0] - m, 0), max(bb[1] - m, 0), min(bb[2] + m, w), min(bb[3] + m, h))).save(path, optimize=True)

def main(names):
    httpd = serve(); port = httpd.server_address[1]
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        page = browser.new_page(viewport={"width": 1600, "height": 1600})
        for name in names:
            page.goto(f"http://127.0.0.1:{port}/scripts/materia/render.html?{JOBS[name]}&size=1600")
            page.wait_for_function("window.__done === true", timeout=180000)
            out = os.path.join(OUT, f"{name}.png")
            open(out, "wb").write(base64.b64decode(page.evaluate("window.__png").split(",")[1]))
            trim(out); print("ok", name)
        browser.close()
    httpd.shutdown()

if __name__ == "__main__":
    main(sys.argv[1:] or list(JOBS))
