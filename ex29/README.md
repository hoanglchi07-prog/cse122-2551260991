# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang hiển thị bảng kết quả học tập sinh viên (`ex29`) xây dựng bằng HTML5, CSS3 (biến `:root`, media queries), Bootstrap `6.0.0-alpha.2` (ES module) và JavaScript module, tập trung vào bảng dữ liệu responsive, huy hiệu trạng thái, phân trang động và khả năng truy cập bàn phím.
- Khung nội dung `.card` / `.card-body` đặt trên nền `--page-background` (`#F3F4F6`) với bảng biến thiết kế `:root` (`--card-background`, `--text-color`, `--border-color`, `--table-min-width: 650px`).
- Khu vực bảng bọc trong `.table-responsive`, kết hợp `.table` (`min-width: var(--table-min-width)`, `white-space: nowrap`) và huy hiệu `.badge-lg` / `.badge` phân biệt trạng thái `Đạt` (`.theme-success`) và `Thi lại` (`.theme-warning`).
- Hệ thống phân trang `.pagination` điều khiển qua `updatePagination(page)` và event delegation trong `<script type="module">`: giới hạn trang `1..3`, đồng bộ `.active`, `aria-current="page"`, `.disabled`, `aria-disabled` và `tabIndex` (`-1` / `0`) cho nút `Trước` / `Sau`.
- Tích hợp vòng `:focus-visible` rõ ràng cho `.page-link`, breakpoint responsive tại `max-width: 575.98px` và quy tắc `@media (prefers-reduced-motion: reduce)`.

## 2. Project Structure
```text
ex29/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.png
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
1. Vào thư mục bài tập `ex29`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**
4. Trình duyệt sẽ hiển thị giao diện trang Bảng kết quả học tập

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Bảng kết quả học tập](images/screenshot.png)
