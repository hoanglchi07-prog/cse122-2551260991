# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang cẩm nang du lịch kết hợp carousel và hệ thống tab (`ex28`) xây dựng bằng HTML5, CSS3, biến CSS tùy chỉnh (`:root`), JavaScript và **Bootstrap 6.0.0-alpha.2**, tập trung vào trình chiếu danh thắng, điều khiển nổi an toàn con trỏ và chuyển đổi nội dung theo tab.
- Khu vực `.carousel` (`#trinh`) hiển thị các slide du lịch với ảnh `.carousel-item img` (`height: 360px`, `object-fit: cover`), bo góc `.carousel-inner` (`8px`) và hộp chú thích nổi `.caption-box` (`z-index: 2`).
- Thanh điều khiển `.carousel-overlay-controls` sử dụng `pointer-events: none` trên vùng chứa và bật lại `pointer-events: auto` cho từng nút `.btn-icon` (36×36px), hai mũi tên xoay (`.carousel-icon-prev` / `.carousel-icon-next`) cùng dải chấm chỉ báo `.carousel-indicators`.
- Khu vực `.tabs-wrapper` xây dựng thanh `.nav-pills` dạng viên thuốc (`#t1`, `#t2`, `#t3`) với trạng thái hover/active dùng `--primary-color` và khung `.tab-content` có đổ bóng nhẹ.
- Tệp `js/script.js` lắng nghe `DOMContentLoaded`, kiểm tra sự tồn tại của `#trinh` (cảnh báo nếu thiếu) và ghi log trạng thái sẵn sàng của trang.
- Tích hợp responsive tại `max-width: 600px` và `max-width: 360px`, đồng thời tôn trọng tùy chọn giảm chuyển động qua `@media (prefers-reduced-motion: reduce)`.

## 2. Project Structure
```text
ex28/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── screenshot.png
├── js/
│   └── script.js
├── index.html
└── README.md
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
1. Vào thư mục bài tập `ex28`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**
4. Trình duyệt sẽ hiển thị giao diện trang Carousel & Tabs

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Trình chiếu ảnh Carousel & Tabs](images/screenshot.png)