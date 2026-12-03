"""Export the deck to a 16:9 PDF, one page per slide, with clickable links.

python scripts/export_pdf.py --group 05            -> dist/Kelompok05-skillhub.pdf
python scripts/export_pdf.py --png dist/png        -> also keep one PNG per slide
Every run also refreshes assets/thumbs, the previews shown in the presenter window.
Needs: pip install playwright pillow pypdf, and Google Chrome or `playwright install chromium`.
"""
import argparse
import functools
import http.server
import io
import socketserver
import threading
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from pypdf.generic import RectangleObject

ROOT = Path(__file__).resolve().parent.parent
W, H, DSF = 1920, 1080, 1.5


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=str(ROOT))
    httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def capture(png_dir=None, only=None):
    httpd = serve()
    url = f'http://127.0.0.1:{httpd.server_address[1]}/index.html?export'
    shots, links = [], []
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel='chrome', args=['--use-angle=default', '--ignore-gpu-blocklist'])
        except Exception:
            browser = p.chromium.launch(args=['--ignore-gpu-blocklist'])
        page = browser.new_page(viewport={'width': W, 'height': H}, device_scale_factor=DSF)
        page.on('console', lambda m: m.type in ('error', 'warning') and print('console', m.type, m.text))
        page.goto(url)
        page.wait_for_function('window.deck && window.deck.ready')
        count = page.evaluate('deck.count')
        for i in range(count):
            if only and (i + 1) not in only:
                continue
            page.evaluate(f'deck.go({i})')
            page.wait_for_timeout(900)
            png = page.screenshot(clip={'x': 0, 'y': 0, 'width': W, 'height': H})
            shots.append(png)
            links.append(page.evaluate('deck.links()'))
            thumbs = ROOT / 'assets' / 'thumbs'
            thumbs.mkdir(parents=True, exist_ok=True)
            Image.open(io.BytesIO(png)).convert('RGB').resize((1280, 720), Image.LANCZOS).save(
                thumbs / f'slide-{i + 1:02d}.jpg', quality=84, optimize=True)
            if png_dir:
                Path(png_dir).mkdir(parents=True, exist_ok=True)
                (Path(png_dir) / f'slide-{i + 1:02d}.png').write_bytes(png)
        browser.close()
    httpd.shutdown()
    return shots, links


def build_pdf(shots, links, out):
    pages = [Image.open(io.BytesIO(s)).convert('RGB') for s in shots]
    dpi = pages[0].width / (W / 144)
    buf = io.BytesIO()
    pages[0].save(buf, 'PDF', save_all=True, append_images=pages[1:], resolution=dpi, quality=92)
    reader = PdfReader(io.BytesIO(buf.getvalue()))
    writer = PdfWriter()
    for i, page in enumerate(reader.pages):
        writer.add_page(page)
        pw, ph = float(page.mediabox.width), float(page.mediabox.height)
        for l in links[i]:
            x0, x1 = l['x'] / W * pw, (l['x'] + l['w']) / W * pw
            y1, y0 = ph - l['y'] / H * ph, ph - (l['y'] + l['h']) / H * ph
            writer.add_annotation(page_number=i, annotation=Link(rect=RectangleObject([x0, y0, x1, y1]), url=l['href']))
    writer.add_metadata({'/Title': 'SkillHub, Validation dan Usability Testing'})
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    with open(out, 'wb') as f:
        writer.write(f)
    print(f'{out}  {len(pages)} pages')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--group', default='XX')
    ap.add_argument('--out')
    ap.add_argument('--png')
    ap.add_argument('--only', help='comma separated slide numbers, PNG only')
    a = ap.parse_args()
    only = {int(x) for x in a.only.split(',')} if a.only else None
    shots, links = capture(a.png, only)
    if not only:
        build_pdf(shots, links, a.out or str(ROOT / 'dist' / f'Kelompok{a.group}-skillhub.pdf'))
