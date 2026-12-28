# BÀI TẬP HTML, CSS & JAVASCRIPT - CSE122

## 1. Description
Ứng dụng máy tính web (`ex15`) xây dựng bằng HTML5, CSS3 (CSS Grid, biến CSS tùy chỉnh `:root`) và JavaScript thuần, tập trung vào bố cục bàn phím đáp ứng, bộ phân tích biểu thức đệ quy, xem trước kết quả trực tiếp và khả năng truy cập bàn phím.
- Khung `.calculator` (`width: 320px`, `max-width: 100%`) và màn hình `.calculator-display` (`.expression` ngắt dòng linh hoạt, `.result` căn lề phải, cuộn ngang khi dài) hiển thị biểu thức đang nhập và kết quả tức thời.
- Bàn phím `.calculator-keypad` chia lưới 4 cột (`repeat(4, minmax(0, 1fr))`) với các biến thể phím (`.key-number`, `.key-operator`, `.key-clear`, `.key-equals`, `.key-zero` chiếm 2 cột), phản hồi `:hover`, `:active` và viền `:focus-visible` rõ ràng.
- Bộ tính toán `calculateExpression(input)` trong `js/script.js` kiểm tra cân bằng dấu ngoặc, tách token và đánh giá theo thứ tự ưu tiên (cộng/trừ, nhân/chia, dấu âm/dương đơn nguyên, phần trăm `%`, ngoặc) cùng kiểm tra chia cho `0`.
- Điều khiển sự kiện qua event delegation trên `.calculator-keypad` (`data-value`, `data-action`) kết hợp phím tắt vật lý (`keydown` cho số, toán tử, ngoặc, `Enter`/`=`, `Backspace`, `Escape`/`C`) và hàm `updateDisplay()` / `showResult()`.
- Tích hợp responsive tại breakpoint `max-width: 400px`, thang tiêu đề `min-width: 768px` và tôn trọng tùy chọn giảm chuyển động qua `@media (prefers-reduced-motion: reduce)`.

## 2. Project Structure
```text
ex15/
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

1. Vào thư mục bài tập `ex15`.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ hiển thị giao diện Máy tính bỏ túi

## 6. Author

- Sinh viên thực hiện: HOANG LINH CHI
- MSV: 2551260991
- Môn học: CSE122 - Phát triển Web

## 7. Contact

GitHub: https://github.com/hoanglchi07-prog/cse122-2551260991

## 8. Screenshots
![Giao diện trang máy tính bỏ túi](images/screenshot.png)