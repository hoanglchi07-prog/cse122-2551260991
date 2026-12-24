# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Ứng dụng quản lý công việc (To-Do List) xây dựng bằng HTML5, CSS3 và JavaScript thuần, chú trọng bố cục responsive (mobile-first) và khả năng truy cập (WCAG 2.2 / ARIA).
- Thêm công việc mới qua biểu mẫu (`todo-form`), tự động loại bỏ khoảng trắng thừa bằng `.trim()` và cảnh báo khi để trống
- Đánh dấu hoàn thành bằng checkbox, click vào tên công việc hoặc nhấn phím `Enter` / `Space` trên `.todo-name`
- Xoá công việc trực tiếp qua event delegation trên `#todo-list` và tự động cập nhật bộ đếm số việc chưa hoàn thành (`#todo-stats`)
- Dùng biến CSS (`:root`), vòng focus bàn phím `:focus-visible`, thuộc tính `aria-label` / `aria-checked`, và bố cục responsive cho màn hình tối đa `600px` và `480px`

## 2. Project Structure
ex16/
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
1. Vào thư mục bài tập ex16
2. Mở file index.html
3. Nhấn chuột phải và chọn Open with Live Server.
4. Thử thêm công việc mới, gửi ô trống, đánh dấu hoàn thành 

## 6. Author
Sinh viên thực hiện: HOANG LINH CHI
MSV: 2551260991
Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện Ứng dụng Quản lý danh sách việc cần làm (To-do List)](images/screenshot.png)