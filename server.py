import sys
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

class QuietHTTPRequestHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

if __name__ == '__main__':
    port = 8090
    if len(sys.argv) > 1:
        port = int(sys.argv[1])

    web_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(web_dir)

    server = ThreadingHTTPServer(('0.0.0.0', port), QuietHTTPRequestHandler)
    print(f"Server running on http://localhost:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
