# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang giới thiệu du lịch và hỏi đáp tương tác (`ex27`) xây dựng bằng HTML5, CSS3, biến CSS tùy chỉnh (`:root`) và JavaScript (`"use strict"`), tập trung vào bố cục thẻ/lưới, accordion thu gọn, hộp thoại động và khả năng truy cập bàn phím.
- Khu vực `.tourism-section` trình bày tiêu đề `<h2>` tông đỏ (`--danger-color`), lưới `.row` (`display: flex; flex-wrap: wrap;`) và các thẻ `.card` có hiệu ứng nâng thẻ (`translateY(-4px)`), đổ bóng khi hover cùng ảnh `.card-img-top` (`height: 175px`, `object-fit: cover`).
- Hệ thống nút `.btn-solid` hỗ trợ biến thể `.theme-danger` và `.theme-secondary`, kết hợp viền `:focus-visible` rõ ràng cho `.btn-solid`, `.btn-close` và `.accordion-header`.
- Thành phần `.accordion-section` / `.accordion.theme-primary` sử dụng trạng thái `[open]` để đổi nền tiêu đề sang `--info-background`, đổi màu chữ `#084298` và xoay `.accordion-icon` 180 độ.
- Hộp thoại `.dialog` (kèm `::backdrop`, header, body, footer) được điều khiển qua sự kiện `show.bs.dialog` trên `#md` trong `js/script.js`: đọc `data-title` và `data-info` từ `event.relatedTarget` rồi gán an toàn bằng `textContent` vào `#mdTitle` và `#mdBody`.
- Tích hợp responsive tại breakpoint `max-width: 576px` và tôn trọng tùy chọn giảm chuyển động qua `@media (prefers-reduced-motion: reduce)`.

## 2. Project Structure
```text
ex27/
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
- JavaScript

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập `ex27`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**
4. Trình duyệt sẽ hiển thị giao diện trang Danh lam thắng cảnh

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Danh lam thắng cảnh](images/screenshot.png)
