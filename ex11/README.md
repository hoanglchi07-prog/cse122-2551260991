# BÀI TẬP HTML & CSS - CSE122

## 1. Description
Trang thư viện ảnh giới thiệu 6 danh thắng tiêu biểu của Việt Nam được xây dựng bằng HTML5 và CSS3 thuần, sử dụng các thẻ ngữ nghĩa `<figure>` và `<figcaption>`.
- Hiển thị bộ sưu tập 6 danh thắng: *Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long* và *Động Phong Nha*
- Sử dụng cặp thẻ ngữ nghĩa `<figure>`, `<img>` (kích thước tham chiếu `320x170`) và `<figcaption>` cho từng mục ảnh
- Khung thư viện rộng tối đa `1000px`, chia lưới 3 cột đều nhau (`repeat(3, 1fr)`) với khoảng cách lưới `18px`
- Ảnh hiển thị đồng nhất chiều cao `170px` với `object-fit: cover` và bo góc thẻ `10px`
- Tương thích đa màn hình (`768px`, `520px`) và hỗ trợ nền tối qua `@media (prefers-color-scheme: dark)`

## 2. Project Structure
ex11/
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
    └── 6-phong-nha.jpg

## 3. Technologies
- HTML5
- CSS3

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập ex11.
2. Mở file index.html.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị trang **Thư viện ảnh Việt Nam** gồm 6 danh thắng.

## 6. Author
Sinh viên thực hiện: HOANG LINH CHI
MSV: 2551260991
Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Thư viện ảnh Việt Nam](images/screenshot.png)