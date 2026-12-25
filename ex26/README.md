# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Biểu mẫu đăng ký tham gia CLB Web (`ex26`) xây dựng bằng HTML5, CSS3, biến CSS tùy chỉnh (`:root`), Bootstrap `6.0.0-alpha.2` (module bundle) và JavaScript kiểm tra dữ liệu phía client, chú trọng bố cục responsive, phân cấp ngữ nghĩa và khả năng truy cập theo WCAG 2.2.
- Biểu mẫu `<form id="frmClb">` gồm các trường: Họ và tên (`#hoTen`), Mã sinh viên (`#maSv`), Email (`#email`), Lớp (`#lop`), nhóm radio Kỹ năng yêu thích (`name="kn"`: `HTML5 / CSS3`, `JavaScript`, `Bootstrap 6`), Mục tiêu tham gia (`#mucTieu`) và checkbox cam kết (`#camKet`)
- Giao diện thẻ `.club-card` dùng hệ thống biến màu xanh chủ đạo (`--primary-color` / `--success-color: #00B765`) trong `:root`, khóa bảng màu sáng khi bật `prefers-color-scheme: dark`, và responsive theo các breakpoint `<= 767px` và `<= 400px`
- Viền focus rõ ràng (`:focus-visible`) cho nút bấm (`.btn-solid`), radio (`.radio`) và checkbox (`.check`) để hỗ trợ điều hướng bằng bàn phím
- Xử lý sự kiện `submit` và `reset` phía client: kiểm tra dữ liệu bắt buộc (kèm `trim()` và `reportValidity()`), hiển thị kết quả an toàn bằng `textContent` (chống XSS) vào vùng thông báo `#ketQua` (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`), đồng thời ẩn và xóa nội dung thông báo khi bấm **Nhập lại**

## 2. Project Structure
```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── screenshot.png
└── js/
    └── script.js
```

## 3. Technologies
- HTML5
- CSS3
- Bootstrap 6.0.0-alpha.2
- JavaScript

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập `ex26`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**
4. Trình duyệt sẽ hiển thị giao diện trang Đăng ký Câu lạc bộ Lập trình Web.

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Đăng ký Câu lạc bộ Lập trình Web.](images/screenshot.png)
