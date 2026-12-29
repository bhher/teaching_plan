"""문의 접수함 서버. 추가 패키지 없이 실행한다."""
from __future__ import annotations

import json
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
FRONTEND = ROOT / "frontend"
DATA_FILE = ROOT / "data" / "inquiries.json"
ALLOWED_STATUS = {"접수", "처리중", "완료"}


def load_inquiries() -> list[dict]:
    if not DATA_FILE.exists():
        return []
    return json.loads(DATA_FILE.read_text(encoding="utf-8-sig"))


def save_inquiries(items: list[dict]) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


def next_id(items: list[dict]) -> int:
    return max((item["id"] for item in items), default=0) + 1


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND), **kwargs)

    def _send_json(self, status: int, payload) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return None
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except json.JSONDecodeError:
            return None

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/inquiries":
            self._send_json(200, load_inquiries())
            return
        if path == "/":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self):
        path = urlparse(self.path).path
        if path != "/api/inquiries":
            self._send_json(404, {"error": "없는 주소입니다."})
            return
        data = self._read_json()
        if not isinstance(data, dict):
            self._send_json(400, {"error": "요청 형식이 올바르지 않습니다."})
            return
        title = str(data.get("title", "")).strip()
        content = str(data.get("content", "")).strip()
        if not title or not content:
            self._send_json(400, {"error": "제목과 내용을 입력하세요."})
            return
        if len(title) > 40 or len(content) > 500:
            self._send_json(400, {"error": "제목은 40자, 내용은 500자까지 입력할 수 있습니다."})
            return
        items = load_inquiries()
        inquiry = {
            "id": next_id(items),
            "title": title,
            "content": content,
            "status": "접수",
            "created_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        }
        items.insert(0, inquiry)
        save_inquiries(items)
        self._send_json(201, inquiry)

    def do_PATCH(self):
        path = urlparse(self.path).path
        prefix = "/api/inquiries/"
        if not path.startswith(prefix):
            self._send_json(404, {"error": "없는 주소입니다."})
            return
        try:
            inquiry_id = int(path[len(prefix):])
        except ValueError:
            self._send_json(400, {"error": "문의 번호가 올바르지 않습니다."})
            return
        data = self._read_json()
        status = "" if not isinstance(data, dict) else str(data.get("status", "")).strip()
        if status not in ALLOWED_STATUS:
            self._send_json(400, {"error": "상태는 접수, 처리중, 완료만 가능합니다."})
            return
        items = load_inquiries()
        for item in items:
            if item["id"] == inquiry_id:
                item["status"] = status
                save_inquiries(items)
                self._send_json(200, item)
                return
        self._send_json(404, {"error": "문의를 찾을 수 없습니다."})

    def log_message(self, format, *args):
        print("[%s] %s" % (self.log_date_time_string(), format % args))


if __name__ == "__main__":
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    if not DATA_FILE.exists():
        save_inquiries([])
    server = ThreadingHTTPServer(("127.0.0.1", 8081), Handler)
    print("문의 접수함: http://127.0.0.1:8081")
    server.serve_forever()
