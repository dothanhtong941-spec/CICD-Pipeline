# Sử dụng Node 22 Alpine (gọn nhẹ, tương thích với mongoose 9 & ít CVE hệ điều hành)
FROM node:20.0.0-bullseye

# Đặt thư mục làm việc bên trong container
WORKDIR /app

# Sao chép file khai báo thư viện trước để tối ưu Docker layer cache
COPY package.json ./

# Chỉ cài các thư viện cần cho production (bỏ qua nodemon ở devDependencies)
RUN npm install --omit=dev

# Sao chép toàn bộ mã nguồn Backend vào container
COPY . .

# Chuyển sang chạy bằng user không có quyền root (chuẩn bảo mật Container)
USER node

# Mở cổng 3000 theo cấu hình mặc định trong server.js
EXPOSE 3000

# Lệnh khởi chạy máy chủ
CMD ["node", "server.js"]