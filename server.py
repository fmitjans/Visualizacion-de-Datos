#!/usr/bin/env python3
"""Tiny zero-dependency launcher for the NASA Astronauts visualization.

The page loads data with d3.csv(), which browsers block when opened directly
from a file:// URL. This script serves the project folder over HTTP and opens
the visualization in your default browser.

Usage:
    python3 server.py            # serves on http://localhost:8000
    python3 server.py 9000       # serves on a custom port
"""

import http.server
import os
import socketserver
import sys
import webbrowser

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
PAGE = "main.html"


def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    handler = http.server.SimpleHTTPRequestHandler
    socketserver.TCPServer.allow_reuse_address = True

    with socketserver.TCPServer(("", PORT), handler) as httpd:
        url = f"http://localhost:{PORT}/{PAGE}"
        print(f"Serving NASA Astronauts at {url}")
        print("Press Ctrl+C to stop.")
        try:
            webbrowser.open(url)
        except Exception:
            pass
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
