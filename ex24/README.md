# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang bảng giá dịch vụ đáp ứng đa màn hình (`ex24`) xây dựng bằng HTML5 và CSS3, sử dụng biến CSS tùy chỉnh (custom design tokens), bố cục lưới 3 cột và hiệu ứng tương tác cho gói nổi bật.
- Khung `.pricing-page` và `.pricing-section` tổ chức phần đầu `.pricing-header` cùng lưới `.pricing-grid` (3 cột trên desktop, tự xếp chồng 1 cột từ `max-width: 768px` và tinh chỉnh khoảng cách tiếp tại `max-width: 480px`).
- Thẻ gói cước `.plan` dùng flexbox dọc với `.plan-features` (`flex: 1`) để đẩy `.plan-button` (`margin-top: auto`) xuống đáy đồng đều, kết hợp `.plan h2`, `.plan-price`, `.price-value` (`36px`, `font-weight: 800`) và `.price-unit`.
- Biến thể `.plan.hot` tạo điểm nhấn với viền `--color-primary`, bóng đổ `--shadow-primary`, nâng `translateY(-10px)` (`translateY(-15px)` khi hover, đặt về `transform: none` trên màn hình nhỏ) và đổi màu nút CTA sang tông chủ đạo.
- Đảm bảo khả năng truy cập bàn phím với `:focus-visible` (`outline: 3px solid #818cf8; outline-offset: 3px`) trên `.plan-button` và tôn trọng `@media (prefers-reduced-motion: reduce)` áp dụng cho `*, *::before, *::after`.

## 2. Project Structure
```text
ex24/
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

1. Vào thư mục bài tập `ex24`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện trang bảng giá dịch vụ

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Bảng giá dịch vụ](images/screenshot.png)
