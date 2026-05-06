#!/usr/bin/env python3
"""
RADAR ASU - Servidor Local Simple
Ejecuta: python3 server.py
o: python server.py
"""

import http.server
import socketserver
import os
from pathlib import Path

PORT = 3000
DIRECTORY = Path(__file__).parent

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)

    def do_GET(self):
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

    def log_message(self, format, *args):
        # Mejora los logs
        if '200' in format or '304' in format:
            print(f"✓ {self.address_string()} - {args[0]}")
        else:
            print(f"✗ {self.address_string()} - {format % args}")

try:
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"""
╔════════════════════════════════════════╗
║   🚀 RADAR ASU - SERVIDOR LOCAL        ║
╚════════════════════════════════════════╝

✨ La aplicación está corriendo en:

   http://localhost:{PORT}

🌐 Abre en tu navegador: http://localhost:{PORT}

📱 También funciona en tu teléfono:
   Busca tu IP local (192.168.x.x) y accede desde:
   http://TU_IP_LOCAL:{PORT}

⌨️  Presiona Ctrl+C para detener el servidor
        """)
        httpd.serve_forever()
except KeyboardInterrupt:
    print("\n\n✓ Servidor detenido.")
except Exception as e:
    print(f"\n❌ Error: {e}")
    print(f"Intenta usar otro puerto o verifica los permisos.")
