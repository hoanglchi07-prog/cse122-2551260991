# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Biểu mẫu đăng ký tài khoản với chức năng kiểm tra dữ liệu phía client bằng JavaScript thuần, chú trọng khả năng truy cập (ARIA) và phản hồi trực quan theo thời gian thực.
- Kiểm tra 4 trường: **Họ và tên** (tối thiểu 2 ký tự), **Email** (định dạng hợp lệ), **Mật khẩu** (tối thiểu 6 ký tự) và **Xác nhận mật khẩu** (khớp mật khẩu)
- Tự động kiểm tra lại xác nhận mật khẩu khi người dùng chỉnh sửa mật khẩu sau khi đã nhập xác nhận
- Hiển thị trạng thái hợp lệ/không hợp lệ (`valid`, `invalid`), cập nhật `aria-invalid` và vùng thông báo `aria-live="polite"` / `role="status"`
- Dùng biến CSS (`:root`), hiệu ứng focus `:focus-visible` và bố cục responsive cho màn hình `600px` và `360px`

## 2. Project Structure
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js

## 3. Technologies
- HTML5
- CSS3
- JavaScript

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập `ex17`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Thử nhập dữ liệu hợp lệ/không hợp lệ và bấm **Đăng ký** để xem phản hồi kiểm tra.

## 6. Author
Sinh viên thực hiện: HOANG LINH CHI
MSV: 2551260991
Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện biểu mẫu đăng ký ex17](images/screenshot.png)