# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang thư viện danh lam thắng cảnh (`ex23`) xây dựng bằng HTML5, CSS3 với biến giao diện (`:root`), bố cục CSS Grid responsive, hiệu ứng phóng ảnh/lớp phủ chú thích và khả năng truy cập bàn phím (`tabindex="0"`, `:focus-visible`).
- Khu vực `.gallery-page` / `.gallery-section` giới hạn chiều rộng tối đa `1000px`, căn giữa tiêu đề `.gallery-header` và hiển thị lưới `.gallery-grid` 3 cột (`repeat(3, minmax(0, 1fr))`) với khoảng cách `--gap` (`16px`).
- Các thẻ `.gallery-item` có chiều cao `--img-height` (`180px`), `isolation: isolate`, bo góc `--radius` (`12px`), đổ bóng `--color-shadow`, ảnh dùng `loading="lazy"` và khai báo `width`/`height` khớp tỷ lệ để hạn chế CLS.
- Lớp phủ `.gallery-overlay` chuyển gradient từ `--color-overlay-end` lên `--color-overlay-start`, mở mô tả `span` (`max-height: 3em`, `opacity: 1`) khi hover hoặc `:focus-visible` cùng viền focus `#2563eb` (`outline-offset: 4px`).
- Tích hợp responsive tại `max-width: 900px` (2 cột), `max-width: 560px` (1 cột, `padding: 16px`, `h1` `1.4rem`), `@media (hover: none)` để luôn hiện mô tả trên thiết bị cảm ứng và `@media (prefers-reduced-motion: reduce)` để tắt zoom/transition.

## 2. Project Structure
```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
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

1. Vào thư mục bài tập `ex23`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện thư viện danh lam thắng cảnh và cho phép hover hoặc dùng phím Tab để xem mô tả.

## 6. Author

* Sinh viên thực hiện: HOANG LINH CHI
* MSV: 2551260991
* Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Thư viện ảnh - Hiệu ứng Hover](images/screenshot.png)
