"""Makes the two CV PDFs from the built site.  Needs: pip install playwright (+ a Chrome/Chromium).
Usage:  npm run build:export && python3 scripts/make-cv-pdf.py && npm run build:export
(first build creates the pages, this prints them to public/cv/*.pdf, the second build copies the PDFs into out/)"""
import functools, http.server, pathlib, threading
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
out, dest = root / "out", root / "public" / "cv"
dest.mkdir(parents=True, exist_ok=True)
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(out))
handler.log_message = lambda *a, **k: None
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 3199), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    try: b = p.chromium.launch()
    except Exception: b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for loc, name in (("en", "EN"), ("fa", "FA")):
        pg = b.new_page()
        pg.goto(f"http://127.0.0.1:3199/{loc}/cv/", wait_until="networkidle")
        pg.emulate_media(media="print"); pg.wait_for_timeout(400)
        pg.pdf(path=str(dest / f"Hamidreza-Ramezani-CV-{name}.pdf"), format="A4", print_background=True, margin={"top": "13mm", "bottom": "13mm", "left": "15mm", "right": "15mm"})
        print("wrote", f"Hamidreza-Ramezani-CV-{name}.pdf")
    b.close()
srv.shutdown()
