from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys


class PortfolioPreviewHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".png": "image/png",
        ".txt": "text/plain; charset=utf-8",
    }


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8081
    dist_dir = Path(__file__).parent / "dist"
    handler = lambda *args, **kwargs: PortfolioPreviewHandler(
        *args, directory=str(dist_dir), **kwargs
    )
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"Serving portfolio at http://127.0.0.1:{port}/")
    server.serve_forever()
