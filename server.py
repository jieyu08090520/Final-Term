import http.server
import socketserver
import json
import os
from datetime import datetime
import webbrowser

# 設定連接埠
PORT = 8000
# 設定 TXT 檔案名稱
TXT_FILE = 'grade.txt'

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200, "ok")
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header("Access-Control-Allow-Headers", "X-Requested-With, Content-Type")
        self.end_headers()

    def do_POST(self):
        # 處理網頁傳來的成績資料
        if self.path == '/submit':
            try:
                content_length = int(self.headers['Content-Length'])
                post_data = self.rfile.read(content_length)
                
                # 解析 JSON 資料
                data = json.loads(post_data.decode('utf-8'))
                
                # 準備寫入 TXT 的內容 (排版格式)
                record = (
                    f"時間: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n"
                    f"系級: {data.get('dept', '')}\n"
                    f"學號: {data.get('id', '')}\n"
                    f"姓名: {data.get('name', '')}\n"
                    f"模式: {data.get('mode', 'unknown')}\n"
                    f"得分: {data.get('score', 0)}\n"
                    f"答對: {data.get('correct_count', 0)} / {data.get('total_count', 0)}\n"
                    f"----------------------------------------\n"
                )

                # 寫入 TXT 檔案
                with open(TXT_FILE, 'a', encoding='utf-8') as f:
                    f.write(record)
                
                # 回傳成功狀態
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'success'}).encode('utf-8'))
                
            except PermissionError:
                print("Error: Permission denied. grade.txt is likely open.")
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'error', 'message': '無法寫入檔案！請先關閉 grade.txt 視窗後再試一次。'}).encode('utf-8'))
                
            except Exception as e:
                print(f"Error processing request: {e}")
                self.send_error(500, str(e))
        else:
            self.send_error(404)

print(f"伺服器已啟動！請在瀏覽器輸入: http://localhost:{PORT}")
print(f"成績將會自動記錄在: {os.path.abspath(TXT_FILE)}")
print("請勿關閉此視窗，直到測驗結束...")

# 啟動伺服器
with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
    webbrowser.open(f'http://localhost:{PORT}')
    httpd.serve_forever()