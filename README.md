# Website bán sách online tích hợp AI tư vấn sách

Project được xây dựng theo nội dung báo cáo phân tích hệ thống: người dùng có thể đăng ký, đăng nhập, xem/tìm kiếm sách, thêm vào giỏ hàng, đặt hàng và hỏi AI tư vấn sách.

## Công nghệ sử dụng
- Frontend: ReactJS, CSS
- Backend: Node.js, ExpressJS
- Database: MySQL
- AI: OpenAI API

## Cấu trúc thư mục
```text
bookstore-ai-project/
├── backend/      # API xử lý nghiệp vụ
├── frontend/     # Giao diện người dùng
└── database/     # File tạo CSDL và dữ liệu mẫu
```

## Cài đặt Database
1. Mở MySQL hoặc phpMyAdmin.
2. Import file `database/bookstore_ai.sql`.

## Chạy Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Chạy Frontend
```bash
cd frontend
npm install
npm start
```

## Tài khoản admin mẫu
```text
Email: admin@gmail.com
Mật khẩu: 123456
```

## Ghi chú
- Chức năng AI cần cấu hình `OPENAI_API_KEY` trong file `.env` của backend.
- Nếu chưa có API key, hệ thống vẫn có phản hồi gợi ý mẫu để dễ demo.
