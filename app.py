"""Zero-dependency HTTP & JSON Anatomy API server for AnatoLab Studio.

Run:
    python app.py
Then open http://127.0.0.1:8091 in your browser.
"""

from __future__ import annotations

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import urllib.parse

from anat_lab.anatomy_db import (
    QUIZ_BANK,
    compute_physiology_metrics,
    get_organ_by_id,
    list_organs,
)

WEB_DIR = Path(__file__).resolve().parent / "web"


class AnatoLabHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WEB_DIR), **kwargs)

    def _send_json(self, payload: dict, status: int = 200) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json({"status": "ok", "engine": "anatolab-studio"})
            return
        if parsed.path == "/api/organs":
            qs = urllib.parse.parse_qs(parsed.query)
            system = qs.get("system", ["all"])[0]
            self._send_json({"organs": list_organs(system), "quiz_count": len(QUIZ_BANK)})
            return
        if parsed.path.startswith("/api/organ/"):
            oid = parsed.path.split("/")[-1]
            organ = get_organ_by_id(oid)
            if organ:
                self._send_json(organ)
            else:
                self._send_json({"error": "Organ not found"}, status=404)
            return
        super().do_GET()

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length) if length > 0 else b"{}"
        try:
            data = json.loads(body.decode("utf-8"))
        except json.JSONDecodeError:
            self._send_json({"error": "Invalid JSON body"}, status=400)
            return

        if parsed.path == "/api/physiology":
            res = compute_physiology_metrics(
                heart_rate_bpm=float(data.get("heart_rate_bpm", 72.0)),
                stroke_volume_ml=float(data.get("stroke_volume_ml", 70.0)),
                resp_rate_bpm=float(data.get("resp_rate_bpm", 14.0)),
                tidal_volume_ml=float(data.get("tidal_volume_ml", 500.0)),
                airway_resistance=float(data.get("airway_resistance", 1.0)),
            )
            self._send_json(res)
            return

        self._send_json({"error": "Not found"}, status=404)


def main() -> None:
    parser = argparse.ArgumentParser(description="Run AnatoLab Studio web server.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address")
    parser.add_argument("--port", type=int, default=8091, help="Port number")
    args = parser.parse_args()

    os.chdir(str(Path(__file__).resolve().parent))
    server = ThreadingHTTPServer((args.host, args.port), AnatoLabHandler)
    print(f"AnatoLab Studio running at http://{args.host}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down AnatoLab Studio.")
        server.server_close()


if __name__ == "__main__":
    main()
