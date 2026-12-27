```markdown
# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang chuyển đổi chế độ sáng/tối (`ex22`) xây dựng bằng HTML5, CSS3 với biến giao diện (`--the`, `--vien`, `--nhan`, `--chu`), chuyển tiếp màu mượt mà và JavaScript quản lý trạng thái truy cập bàn phím.
- Thẻ thông tin `.info-card` sử dụng viền `1px solid var(--vien)`, bo góc `8px`, nền `var(--the)` và hiệu ứng `transition` (`0.4s ease`) cho nền, viền và chữ để đồng bộ giữa chế độ sáng và `body.toi`.
- Hệ thống phân cấp chữ gồm tiêu đề `.info-card h2` màu `var(--nhan)` (`12px`), đoạn mô tả `.info-card p` (`10px`, `line-height: 1.5`) và dòng trạng thái `.status-text` (`10px`, chuyển màu `0.4s ease`).
- Tích hợp responsive tại breakpoint `max-width: 480px` (thu gọn padding `.container` và `.info-card`, chỉnh `.thanh-dau h1` về `15px`) cùng `@media (prefers-reduced-motion: reduce)` để hạ `transition-duration` xuống `0.01ms !important`.
- Logic trong `js/script.js` lắng nghe sự kiện `click` trên `#theme-toggle`, bật/tắt class `toi` trên `document.body`, đồng bộ thuộc tính `aria-checked` và cập nhật thông báo trong `#theme-status`.

## 2. Project Structure
```text
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── dark-mode.png
│   └── light-mode.png
└── js/
    └── script.js
```

## 3. Technologies

- HTML5
- CSS3
- JavaScript

## 4. Installation

1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage

1. Vào thư mục bài tập `ex22`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện và cho phép chuyển đổi giữa chế độ SÁNG và TỐI.

## 6. Author

- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Chuyển đổi giao diện Sáng/Tối](images/dark-mode.png)
![Giao diện trang Chuyển đổi giao diện Sáng/Tối](images/light-mode.png)