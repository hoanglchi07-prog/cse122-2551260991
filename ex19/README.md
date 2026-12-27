# BÀI TẬP HTML & CSS - CSE122

## 1. Description
Trang giới thiệu du lịch **Mũi Né – Huyền bí và quyến rũ** (`ex19`) xây dựng bằng HTML5 ngữ nghĩa (semantic HTML), quy ước đặt tên BEM, CSS3 và biến CSS tùy chỉnh (`:root`), tập trung vào bố cục lưới 2 cột, kiểu chữ serif cổ điển và thiết kế responsive.
- Bố cục HTML sử dụng các thẻ ngữ nghĩa (`<main>`, `<figure>`, `<article>`, `<header>`, `<section>`) kết hợp đặt tên lớp theo chuẩn BEM (`.page`, `.page__figure`, `.page__content`).
- Hệ thống biến tùy chỉnh trong `:root` quản lý thống nhất bảng màu nền (`--color-bg`), chữ (`--color-text`), tiêu đề vàng ánh kim (`--color-title`), viền cam nét đứt (`--color-border`), từ khóa nổi bật (`--color-keyword`) và bóng đổ.
- Lưới `.page` sử dụng CSS Grid (`grid-template-columns: 300px 1fr`, `gap: 24px`, `max-width: 1000px`), kết hợp `min-width: 0` trên `.page__content` để tránh tràn nội dung.
- Ảnh minh họa `images/muine.jpg` trong `.page__figure` được khai báo sẵn `width`/`height` để hạn chế giật bố cục (CLS), đồng thời bo góc `8px` và tạo bóng đổ mềm (`box-shadow`).
- Tiêu đề `.title` sử dụng `text-shadow` hai tầng tạo chiều sâu; nội dung nằm trong khung `.box` viền nét đứt (`2px dashed`), căn đều hai bên (`text-align: justify`), nhấn mạnh địa danh **Phan Thiết** và **Hòn Rơm** bằng lớp `.keyword`.
- Tích hợp responsive tại hai breakpoint: `max-width: 768px` (chuyển về lưới 1 cột, thu cỡ chữ tiêu đề) và `max-width: 480px` (tối ưu `padding` và `line-height` cho màn hình nhỏ).

## 2. Project Structure
```text
ex19/
├── css/
│   └── style.css
├── images/
│   ├── muine.jpg
│   └── screenshot.png
├── index.html
└── README.md
```

## 3. Technologies

- HTML5
- CSS3

## 4. Installation

1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage

1. Vào thư mục bài tập `ex19`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện trang giới thiệu Mũi Né.

## 6. Author

* Sinh viên thực hiện: HOANG LINH CHI
* MSV: 2551260991
* Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Mũi Né - Huyền bí và quyến rũ](images/screenshot.png) 