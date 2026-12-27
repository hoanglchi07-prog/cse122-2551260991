# BÀI TẬP HTML & CSS - CSE122

## 1. Description

Trang bài viết giới thiệu ẩm thực và nguyên liệu (`ex18`) xây dựng bằng HTML5 và CSS3 theo hệ thống biến tùy chỉnh tại `:root` (`--color-bg`, `--color-text`, `--color-primary: #E65100`, `--color-green: #2E7D32`, `--color-green-bg: #EAF5FF`, `--radius: 8px`, `--gap: 24px`) trong `css/style.css`.
- Bố cục khung chứa `.container` (`max-width: 1100px`) căn giữa trang với phần tiêu đề `.page-header h1` nổi bật tông cam (`--color-primary`) và phụ đề `span` hiển thị dạng khối (`display: block`).
- Vùng nội dung `.article-layout` sử dụng CSS Grid hai cột (`2fr 1fr`, khoảng cách `var(--gap)`, `align-items: start`), kết hợp hình ảnh minh họa (`images/Diendien.jpg`) trong `.article-image` co giãn đầy chiều rộng (`width: 100%; height: auto`) và bo góc `--radius`.
- Đoạn văn đầu tiên trong `.article-content` tạo điểm nhấn biên tập bằng chữ hoa đầu dòng (drop cap) `::first-letter` cỡ `3rem`, tô màu `--color-primary`, cùng các đoạn văn căn đều (`text-align: justify`).
- Hộp thông tin `.food-box` nổi bật với viền `2px solid var(--color-green)`, nền `--color-green-bg`, tiêu đề `h2` in nghiêng và danh sách `.food-list` chia hai cột (`columns: 2`, `column-gap: 40px`) kèm `break-inside: avoid` để tránh ngắt dòng mục.
- Tích hợp responsive tại breakpoint `@media (max-width: 650px)`: thu gọn `padding` của `body`, chuyển `.article-layout` về 1 cột và `.food-list` về `columns: 1` cho màn hình nhỏ.

## 2. Project Structure

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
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
1. Vào thư mục bài tập `ex18`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện trang Bông điên điển - Món ngon nước nổi

## 6. Author
- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact
GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang Bông điên điển - Món ngon nước nổi](images/screenshot.png) 