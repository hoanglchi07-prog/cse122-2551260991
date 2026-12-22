# BÀI TẬP WEB - CSE122

## 1. Description
Ứng dụng web **In lịch bloc** (Bài 12) được xây dựng theo kiến trúc tách biệt HTML5, CSS3 và JavaScript thuần, cho phép tra cứu và hiển thị tờ lịch theo ngày, tháng, năm cùng lời chào tự động theo khung giờ.
- Hiển thị tờ lịch bloc 4 dòng: năm, tháng, ngày và thứ tiếng Việt định dạng qua `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`
- Tự động cập nhật lời chào theo giờ hiện tại (*Chào buổi sáng!*, *Chào buổi chiều!*, *Chào buổi tối!*) và khởi tạo mặc định ngày `24/12/2026`
- Kiểm tra tính hợp lệ của ngày thực bằng đối tượng `Date` (chặn các ngày không tồn tại như `30/02`) và chặn tải lại trang khi gửi form (`#calendar-form`)
- Giao diện Flexbox với biến màu CSS (`:root`), nền lặp `images/Nen.gif`, hỗ trợ `:focus-visible`, breakpoint `550px` và `@media (prefers-reduced-motion: reduce)`

## 2. Project Structure
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── Nen.gif
│   └── screenshot.png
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
1. Vào thư mục bài tập ex12.
2. Mở file index.html.
3. Nhấn chuột phải và chọn Open with Live Server.
4. Nhập Ngày, Tháng, Năm vào form rồi bấm In lịch để cập nhật tờ lịch trên màn hình.

## 6. Author
Sinh viên thực hiện: HOANG LINH CHI
MSV: 2551260991
Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện ứng dụng In lịch](images/screenshot.png)