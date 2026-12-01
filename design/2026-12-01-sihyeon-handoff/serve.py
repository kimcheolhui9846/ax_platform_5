#!/usr/bin/env python3
"""Standard-library-only static preview server. No data leaves this process."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse, functools

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description='시현 개발 인계 패키지 미리보기')
    parser.add_argument('--port',type=int,default=8000)
    args=parser.parse_args()
    root=Path(__file__).resolve().parent
    handler=functools.partial(SimpleHTTPRequestHandler,directory=str(root))
    print(f'프로토타입: http://localhost:{args.port}/index.html')
    print(f'개발 가이드: http://localhost:{args.port}/handoff.html')
    print('종료: Ctrl+C')
    ThreadingHTTPServer(('127.0.0.1',args.port),handler).serve_forever()
