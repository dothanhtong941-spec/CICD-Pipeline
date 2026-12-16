# MomBabyMilk - DevSecOps CI/CD Target Application

Ứng dụng Web Thương mại điện tử MERN Stack (`MongoDB`, `Express`, `React`, `Node.js`) dùng để kiểm thử quy trình **DevSecOps CI/CD Pipeline**.

## Cấu trúc dự án

```
MomBabyMilk-Test/
├── server/            # Backend API (Node.js + Express + MongoDB + Socket.IO)
│   ├── config/        # Cấu hình DB, Swagger, Socket
│   ├── controllers/   # Xử lý logic nghiệp vụ
│   ├── middleware/    # Middleware xác thực JWT
│   ├── models/        # Mongoose Models
│   ├── routes/        # Express API Routes
│   └── server.js      # Entry point máy chủ
├── client/            # Frontend (React 19 + Vite + Tailwind CSS)
├── package.json       # Monorepo workspaces
└── package-lock.json  # Khóa phiên bản dependencies (dùng cho SCA Scan)
```

## Cài đặt & Chạy cục bộ

1. Cài đặt thư viện:
   ```bash
   npm run install-all
   ```

2. Tạo tệp biến môi trường `server/.env` dựa theo mẫu `server/.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/mombabymilk
   ACCESS_TOKEN_SECRET=your_access_token_secret
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   CLIENT_URL=http://localhost:5173
   ```

3. Chạy ứng dụng:
   ```bash
   # Chạy Backend
   npm run server

   # Chạy Frontend
   npm run client
   ```

## Công nghệ sử dụng

- **Frontend:** React 19, Vite, Tailwind CSS, Axios, Formik, TipTap
- **Backend:** Node.js, Express, Mongoose, JWT, Socket.IO, Swagger, Multer, Cloudinary
