# BÀI TẬP HTML & CSS - CSE122

## 1. Description

Giao diện bảng điều khiển (dashboard) quản lý học tập và tiến độ (`ex30`) xây dựng bằng HTML5 và CSS3 theo kiến trúc design tokens tập trung tại `:root` (`--color-*`, `--sidebar-width`, `--radius-card`, `--shadow-card`, `--progress-height`) trong `css/style.css`.
- Bố cục khung toàn màn hình (`min-height: 100vh`) kết hợp thanh điều hướng cố định `.sidebar` (`230px`, nền `--color-sidebar`) với trạng thái `:hover`, `:focus-visible` (`#8bbcff`) và `.active` nổi bật (`--color-primary`), cùng vùng nội dung `main.col` (`min-width: 0; flex: 1 1 0`).
- Hệ thống lớp tiện ích nền và chữ (`.bg-1`, `.fg-white`, `.fg-3`, `.fg-primary`, `.fg-success`, `.fg-warning` ghi đè `#a77b00`, `.fg-danger`, `.fg-opacity-50`) và nút `.btn-solid` / `.theme-primary`.
- Lưới thống kê KPI 4 cột bằng CSS Grid (`main .row.g-5`) chứa các thẻ `.card` (`.shadow-sm`, `.border-0`), thanh tiến độ `.progress` / `.progress-bar` (`.theme-primary`, `.theme-success`, `.theme-warning`, `.theme-danger`), danh sách `.list-group` / `.list-group-item` và huy hiệu `.badge` đảm bảo độ tương phản (`#083344` trên `info`, `#332600` trên `warning`).
- Responsive đa tầng theo hướng mobile-first với hai mốc `@media (max-width: 767.98px)` (sidebar full-width, nav wrap, lưới KPI 2 cột) và `@media (max-width: 480px)` (lưới KPI 1 cột, `.chapter-list` xuống dòng, tinh chỉnh padding/badge).

## 2. Project Structure

```text
ex30/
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

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập `ex30`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện trang CSE.TLU Admin Dashboard

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang CSE.TLU Admin Dashboard](images/screenshot.png)