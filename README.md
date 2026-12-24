# CloudAtlas

Trang ôn tập tiếng Việt cho hai bộ tài liệu AWS Solutions Architect Professional và DevOps Engineer Professional trong workspace. Chọn chủ đề, tìm kiếm nội dung bài học, lưu bài cần ôn và đánh dấu hoàn thành. Tiến độ chỉ lưu trong trình duyệt hiện tại; không đồng bộ giữa thiết bị.

## Chạy trên máy

Yêu cầu Node.js 20 trở lên:

```bash
npm ci
npm run dev
```

Mở địa chỉ được in ra trong terminal. `npm run build` tạo trang tĩnh trong `dist`; `npm start` phục vụ bản đã build trên cổng 3000 (có thể đặt biến `PORT`).

## Triển khai lên Vercel

Đưa toàn bộ dự án, bao gồm cả hai thư mục `AWS-SAP-VN` và `AWS-DOP-VN` cùng thư mục ảnh của chúng, lên Git repository; sau đó import repository vào Vercel. Cấu hình trong `vercel.json` chạy `npm run build` và xuất trang tĩnh từ `dist`. Không cần database hoặc biến môi trường.

Tài liệu và ảnh thuộc về nguồn gốc tương ứng; hãy kiểm tra quyền sử dụng và phân phối trước khi đưa website lên Internet. Bộ ảnh khá lớn nên thời gian build và upload có thể lâu. Các tệp Markdown là nguồn dữ liệu: sau khi sửa hoặc thêm bài, build lại để cập nhật website. Việc đổi tên một bài hoặc tệp chương sẽ làm thay đổi liên kết và tiến độ đã lưu của bài đó.
