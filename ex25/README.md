# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang giới thiệu du lịch Việt Nam (**CSE.TLU Travel**) xây dựng bằng HTML5, CSS3, biến CSS tùy chỉnh (`:root`), và Bootstrap `6.0.0-alpha.2` (module bundle), chú trọng bố cục responsive, phân cấp ngữ nghĩa và khả năng truy cập theo WCAG 2.2.
- Thanh điều hướng tích hợp `<dialog id="menu">` (`drawer drawer-end`) với các liên kết nội trang `#trang-chu`, `#diem-den`, `#lien-he` và `aria-current="page"`
- Khối hero tại `#trang-chu` và lưới thẻ `md:col-4` tại `#diem-den` với ảnh khai báo kích thước (`600x400`) để giảm CLS: Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan
- Thẻ `.card` dùng flex column để giữ nút `.btn-outline` thẳng hàng ở đáy, kèm hiệu ứng hover nhẹ và tôn trọng `prefers-reduced-motion`
- Viền focus rõ ràng (`:focus-visible`) cho liên kết và điều khiển bàn phím; chân trang `#lien-he` áp dụng biến `--color-black` và `--color-white`

## 2. Project Structure
```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## 3. Technologies
- HTML5
- CSS3
- Bootstrap 6.0.0-alpha.2

## 4. Installation
1. Clone repository về máy tính.
2. Mở thư mục dự án bằng Visual Studio Code.
3. Cài đặt tiện ích Live Server nếu chưa có.

## 5. Usage
1. Vào thư mục bài tập `ex25`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**
4. Trình duyệt sẽ hiển thị giao diện trang CSE.TLU Travel.

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang du lịch CSE.TLU Travel](images/screenshot.png)