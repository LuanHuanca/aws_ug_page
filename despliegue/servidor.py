#!/usr/bin/env python3
"""Sirve la carpeta /out. Solo lectura, solo biblioteca estándar.

Uso: servidor.py CARPETA [PUERTO] [DIRECCIÓN]
"""
import functools
import http.server
import os
import sys

TIPOS_GZIP = (".html", ".js", ".css", ".svg", ".txt", ".xml", ".json")


class Sitio(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version, sys_version = "web", ""
    timeout = 20  # corta conexiones lentas o abandonadas
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".avif": "image/avif", ".webp": "image/webp", ".woff2": "font/woff2",
                      ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".txt": "text/plain; charset=utf-8"}

    def list_directory(self, path):
        self.send_error(404)

    def send_error(self, code, message=None, explain=None):
        pagina = os.path.join(self.directory, "404.html")
        if code != 404 or not os.path.isfile(pagina):
            return super().send_error(code, message, explain)
        with open(pagina, "rb") as f:
            cuerpo = f.read()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(cuerpo)

    def send_head(self):
        """Entrega la copia .gz si existe y el navegador la acepta."""
        ruta = self.translate_path(self.path)
        if os.path.isdir(ruta) and self.path.split("?")[0].endswith("/"):
            ruta = os.path.join(ruta, "index.html")
        if not (ruta.endswith(TIPOS_GZIP) and os.path.isfile(ruta + ".gz") and "gzip" in self.headers.get("Accept-Encoding", "")):
            return super().send_head()
        f = open(ruta + ".gz", "rb")
        self.send_response(200)
        self.send_header("Content-Type", self.guess_type(ruta))
        self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(os.fstat(f.fileno()).st_size))
        self.end_headers()
        return f

    def end_headers(self):
        fijo = self.path.startswith("/_next/static/")
        self.send_header("Cache-Control", "public, max-age=31536000, immutable" if fijo else "public, max-age=300")
        self.send_header("Vary", "Accept-Encoding")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("X-Robots-Tag", "noindex")  # dirección provisional: quitar con el dominio definitivo
        super().end_headers()

    def log_message(self, *_):
        pass


if __name__ == "__main__":
    carpeta = os.path.abspath(sys.argv[1])
    puerto = int(sys.argv[2]) if len(sys.argv) > 2 else 5003
    direccion = sys.argv[3] if len(sys.argv) > 3 else "127.0.0.1"
    http.server.ThreadingHTTPServer((direccion, puerto), functools.partial(Sitio, directory=carpeta)).serve_forever()
