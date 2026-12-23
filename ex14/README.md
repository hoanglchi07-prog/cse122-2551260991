# BÀI TẬP WEB - CSE122

## 1. Description
Trang web giới thiệu **6 kỳ quan thiên nhiên Việt Nam** (Bài 13) được xây dựng theo kiến trúc tách biệt HTML5, CSS3 và JavaScript thuần, render động danh sách thẻ kỳ quan từ mảng dữ liệu JS vào vùng chứa `#wonder-list`.
- Hiển thị bộ sưu tập 6 kỳ quan thiên nhiên: *Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long* và *Động Phong Nha*
- Khởi tạo mảng dữ liệu `wonders` kèm kích thước gốc (`width`, `height`) và mô tả ngắn, tự động tạo thẻ `<article class="card">` với thuộc tính `loading="lazy"` và `alt` tương ứng cho từng ảnh
- Khung nội dung `.container` rộng tối đa `1000px`, chia lưới `.wonder-grid` 3 cột đều nhau (`repeat(3, 1fr)`) với khoảng cách `18px`
- Giao diện dùng biến màu CSS (`:root`) tông xanh lá – vàng – trắng, ảnh phủ kín chiều ngang với `height: 150px` và `object-fit: cover`
- Tương thích đa màn hình với 2 breakpoint: `700px` (2 cột) và `480px` (1 cột)

## 2. Project Structure
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── screenshot.png
└── js/
    └── script.js

## 3. Technologies
- HTML5
- CSS3 (CSS Variables, CSS Grid, Media Queries)
- JavaScript (ES6+, DOM Manipulation)

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập `ex14`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị trang **6 Kỳ quan thiên nhiên Việt Nam** với 6 thẻ được nạp động từ `js/script.js`.

## 6. Author
Sinh viên thực hiện: HOANG LINH CHI
MSV: 2551260991
Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang 6 Kỳ quan thiên nhiên Việt Nam](images/screenshot.png)