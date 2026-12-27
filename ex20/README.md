# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang trình diễn hiệu ứng ảnh tương tác (`ex20`) xây dựng bằng HTML5, CSS3 (CSS filter, transform, gradient clip), SVG filters và JavaScript điều khiển hiệu ứng trực tiếp trên ảnh `hoahong.gif`, bám sát khung bài tập CSE122.
- Khu vực `.lab` bao quanh khung `.image-frame` (kích thước tối đa `220×150px`, `object-fit: contain`, mặc định `grayscale(1)` và chuyển tiếp mượt `0.45s ease` cho cả `filter` lẫn `transform`).
- Tiêu đề `.art-title` sử dụng gradient ánh kim vàng cắt theo chữ (`background-clip: text` / `-webkit-background-clip: text`, `color: transparent`, in nghiêng).
- Thanh nút `.effect-buttons` / `.effect-button` hỗ trợ trạng thái `:hover`, `.active` (tông xanh `#0d6efd`) và viền `:focus-visible` vàng `#ffcf40` dễ nhận diện khi điều hướng bằng bàn phím.
- Bộ lọc `.svg-filters` được đặt ẩn ngoài luồng bố cục để tham chiếu `url(#...)` cho các hiệu ứng SVG, đồng bộ với bộ điều khiển hiệu ứng trong `index.html`.
- Tích hợp responsive tại breakpoint `max-width: 600px` và tôn trọng tùy chọn giảm chuyển động qua `@media (prefers-reduced-motion: reduce)`.

## 2. Project Structure
```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── hoahong.gif
    └── screenshot.png
```

## 3. Technologies

- HTML5
- CSS3
- SVG Filters
- JavaScript

## 4. Installation

1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage

1. Vào thư mục bài tập `ex20`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện trang Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
5. Nhấn các nút hiệu ứng để thay đổi hình ảnh hoa hồng.

## 6. Author

- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter](images/screenshot.png) 
