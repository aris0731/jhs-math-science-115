import argparse
import json
import os
import socket
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


def get_resource_dir():
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return os.path.join(sys._MEIPASS, "web")
    return os.path.join(os.path.dirname(os.path.abspath(__file__)), "web")


def get_user_data_file():
    if getattr(sys, "frozen", False):
        base_dir = os.path.dirname(sys.executable)
    else:
        base_dir = os.path.dirname(os.path.abspath(__file__))
    return os.path.join(base_dir, "user_math_science_data.json")


def get_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def find_free_port(preferred=8790):
    for port in range(preferred, preferred + 50):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("0.0.0.0", port))
                return port
            except OSError:
                continue
    return 0


class MathScienceAppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, directory=None, lan_url="", **kwargs):
        self.lan_url = lan_url
        super().__init__(*args, directory=directory, **kwargs)

    def end_headers(self):
        if self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if self.path.startswith("/api/lan-info"):
            payload = json.dumps({"url": self.lan_url, "ok": True}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        if self.path.startswith("/api/load-user-data"):
            data_path = get_user_data_file()
            if os.path.exists(data_path):
                try:
                    with open(data_path, "r", encoding="utf-8") as f:
                        raw = f.read().encode("utf-8")
                except Exception:
                    raw = b"{}"
            else:
                raw = b"{}"
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)
            return

        super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/save-user-data"):
            try:
                length = int(self.headers.get("Content-Length", "0"))
                body = self.rfile.read(length).decode("utf-8")
                parsed = json.loads(body)
                data_path = get_user_data_file()
                tmp_path = data_path + ".tmp"
                with open(tmp_path, "w", encoding="utf-8") as f:
                    json.dump(parsed, f, ensure_ascii=False, indent=2)
                os.replace(tmp_path, data_path)
                resp = json.dumps({"ok": True}).encode("utf-8")
                self.send_response(200)
            except Exception as e:
                resp = json.dumps({"ok": False, "error": str(e)}).encode("utf-8")
                self.send_response(500)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(resp)))
            self.end_headers()
            self.wfile.write(resp)
            return

        self.send_response(404)
        self.end_headers()

    def log_message(self, format, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description="115學年度國中數學／理化錯題本與互動測驗 App")
    parser.add_argument("--port", type=int, default=8790, help="指定啟動埠號 (預設 8790)")
    parser.add_argument("--server-only", action="store_true", help="僅啟動網頁伺服器，不開啟桌面視窗")
    args = parser.parse_args()

    web_dir = get_resource_dir()
    port = find_free_port(args.port)
    lan_ip = get_lan_ip()
    lan_url = f"http://{lan_ip}:{port}"
    local_url = f"http://127.0.0.1:{port}"

    def handler_factory(*h_args, **h_kwargs):
        return MathScienceAppHandler(*h_args, directory=web_dir, lan_url=lan_url, **h_kwargs)

    server = ThreadingHTTPServer(("0.0.0.0", port), handler_factory)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()

    print(f"[115學年度 國中數理錯題本與互動測驗 App]")
    print(f"  本機網址: {local_url}")
    print(f"  區網手機/平板網址: {lan_url}")

    if args.server_only:
        try:
            server_thread.join()
        except KeyboardInterrupt:
            pass
        finally:
            server.shutdown()
        return

    title = f"115學年度 國中數學／理化錯題本與互動測驗 App | 手機連線: {lan_url}"

    try:
        import webview

        webview.create_window(
            title=title,
            url=local_url,
            width=1280,
            height=860,
            min_size=(420, 660),
            text_select=True,
        )
        webview.start()
    except Exception:
        webbrowser.open(local_url)
        try:
            server_thread.join()
        except KeyboardInterrupt:
            pass
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
