# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Trang đồng hồ điện tử hiển thị thời gian thực theo ảnh GIF và lời chào tự động (`ex13`), xây dựng bằng HTML5, CSS3 (biến `:root`, Flexbox, media queries) và JavaScript, chú trọng khả năng truy cập (screen reader) và bố cục thích ứng.
- Khu vực `<main class="clock-page">` chứa tiêu đề ẩn `.visually-hidden` (`<h1>Đồng hồ điện tử</h1>`), khung hiển thị `.clock-display` gồm 6 chữ số (`#hour-tens`, `#hour-units`, `#minute-tens`, `#minute-units`, `#second-tens`, `#second-units`) xen kẽ 2 dấu phân cách `.colon` (`images/haicham.gif`).
- Bảng `.greeting-panel` sử dụng `aria-live="polite"` để thông báo lời chào (`#greeting`) với kiểu chữ nghiêng đậm màu `--color-greeting` (`#c62828`).
- Hệ thống biến CSS trong `:root` (`--bg-page`, `--bg-card`, `--bg-clock`, `--color-greeting`, `--color-text`, `--digit-height`, `--colon-width`, `--greeting-size`, `--border-radius`) kết hợp reset `box-sizing`, căn giữa Flexbox và giới hạn chiều rộng `min(100%, 760px)`.
- Responsive qua hai breakpoint `max-width: 600px` (`--digit-height: 42px`, `--colon-width: 16px`, `--greeting-size: 20px`, giảm `gap` và `padding` của `.clock-display`) và `max-width: 380px` (`--digit-height: 34px`, `--colon-width: 13px`, `--greeting-size: 18px`).
- Logic trong `js/script.js` ánh xạ các phần tử DOM, tách cặp số qua `displayDigit()` / `displayPair()` để cập nhật `images/00.gif`–`09.gif` và `alt`, phân loại lời chào bằng `getGreeting()` (sáng `5–11h`, chiều `12–17h`, tối còn lại), chạy `updateClock()` ngay khi tải và lặp mỗi giây qua `setInterval(updateClock, 1000)`.

## 2. Project Structure
```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 00.gif
│   ├── 01.gif
│   ├── 02.gif
│   ├── 03.gif
│   ├── 04.gif
│   ├── 05.gif
│   ├── 06.gif
│   ├── 07.gif
│   ├── 08.gif
│   ├── 09.gif
│   ├── haicham.gif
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

1. Vào thư mục bài tập `ex13`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện đồng hồ điện tử và lời chào theo thời gian thực.

## 6. Author

* Sinh viên thực hiện: HOANG LINH CHI
* MSV: 2551260991
* Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang đồng hồ điện tử](images/screenshot.png)