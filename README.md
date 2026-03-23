# Windows Voice Cloning TTS (Tiếng Việt)

Ứng dụng Python chạy trên Windows, cho phép:
- Nhập văn bản cần đọc.
- Tải lên giọng mẫu từ file **mp3/wav/m4a**.
- Sinh ra giọng đọc mới mô phỏng giọng của file mẫu (voice cloning).

## 1) Yêu cầu hệ thống
- Windows 10/11
- Python 3.10 hoặc 3.11
- (Khuyến nghị) GPU NVIDIA để chạy nhanh hơn; vẫn có thể chạy CPU.

## 2) Cài đặt
Mở PowerShell tại thư mục dự án:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
```

## 3) Chạy ứng dụng
```powershell
python app.py
```

Mở trình duyệt tại: `http://127.0.0.1:7860`

## 4) Cách dùng
1. Tải lên file giọng mẫu (`mp3`, `wav`, `m4a`).
2. Chọn ngôn ngữ (mặc định: **Tiếng Việt**).
3. Nhập văn bản cần đọc.
4. Nhấn **Tạo giọng đọc**.
5. Nghe và tải file WAV kết quả.

## 5) Lưu ý
- Model XTTS sẽ tải lần đầu khi chạy ứng dụng (mất vài phút tùy mạng).
- Chất lượng clone tốt hơn khi file mẫu rõ tiếng, ít tạp âm, dài khoảng 10–30 giây.
- Nếu dùng mp3 bitrate thấp, chất lượng giọng có thể giảm.
