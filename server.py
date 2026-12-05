#!/usr/bin/env python3
"""
Cultmachine — локальный сервер для разработки.

Отдаёт статические файлы и поддерживает HTTP Range, чтобы в браузере
работала перемотка MP3 и видео. Обычный `python -m http.server` Range
не поддерживает, поэтому аудио в нём может не перематываться.

Запуск:
    python server.py 8080
"""

import http.server
import io
import os
import re
import socketserver
import sys


class RangeRequestHandler(http.server.SimpleHTTPRequestHandler):
    def handle(self):
        try:
            super().handle()
        except (ConnectionResetError, BrokenPipeError):
            pass

    def end_headers(self):
        if not any(b"Accept-Ranges" in line for line in self._headers_buffer):
            self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def send_head(self):
        range_header = self.headers.get("Range")
        if not range_header:
            return super().send_head()

        path = self.translate_path(self.path)
        if os.path.isdir(path) or not os.path.isfile(path):
            return super().send_head()

        size = os.path.getsize(path)
        match = re.match(r"bytes=(\d*)-(\d*)$", range_header.strip())
        if not match:
            return super().send_head()

        start_raw, end_raw = match.groups()
        if not start_raw and not end_raw:
            return super().send_head()

        if not start_raw:
            suffix = int(end_raw)
            start = max(0, size - suffix)
            end = size - 1
        else:
            start = int(start_raw)
            end = int(end_raw) if end_raw else size - 1

        if start < 0 or start >= size or end < start:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return None

        end = min(end, size - 1)
        length = end - start + 1

        with open(path, "rb") as file:
            file.seek(start)
            data = file.read(length)

        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(length))
        self.end_headers()
        return io.BytesIO(data)


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    port = 8080
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print("Порт должен быть числом. Пример: python server.py 8080")
            raise SystemExit(2)

    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    with Server(("127.0.0.1", port), RangeRequestHandler) as httpd:
        print(f"Cultmachine: http://127.0.0.1:{port}")
        print("Ctrl+C — остановить сервер.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nСервер остановлен.")


if __name__ == "__main__":
    main()
