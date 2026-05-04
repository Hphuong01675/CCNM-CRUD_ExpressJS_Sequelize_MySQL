# Node.js CRUD với Express, Sequelize & MySQL

Dự án này là một ứng dụng quản lý người dùng (CRUD) cơ bản được xây dựng dựa trên kiến trúc MVC (Model-View-Controller). Dự án sử dụng Babel để viết code JavaScript hiện đại (ES6) và Sequelize ORM để quản lý cơ sở dữ liệu MySQL.

## 📋 Mục lục

- [✨ Tính năng](#-tính-năng)
- [💻 Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [🛠 Cài đặt](#-cài-đặt)
- [📂 Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [🔗 Các đường dẫn chính (Routes)](#-các-đường-dẫn-chính-routes)
- [👨‍🏫 Tác giả](#👨‍🏫-tác-giả)

## ✨ Tính năng

- **Create:** Thêm mới người dùng qua form giao diện.
- **Read:** Hiển thị danh sách người dùng lấy từ database.
- **Update:** Cập nhật thông tin người dùng.
- **Delete:** Xóa người dùng khỏi hệ thống.
- **Seed Data:** Tự động chèn tài khoản admin mặc định khi khởi động server lần đầu.

## 💻 Yêu cầu hệ thống

- Node.js: Phiên bản **14.x** hoặc mới hơn.
- MySQL: Sử dụng **XAMPP** hoặc **MySQL Installer**.
- Trình duyệt: Chrome, Edge, Firefox...

## 🛠 Cài đặt

1. Clone dự án hoặc tải mã nguồn về máy.
2. Mở terminal trong thư mục gốc của dự án.
3. Cài đặt các thư viện liên quan:

```bash
npm install
```

4. Cấu hình Database:

- Mở file `src/config/config.json` hoặc `src/config/configdb.js`.
- Thay đổi `username`, `password` và `database` cho phù hợp với máy của bạn.

5. Tạo bảng dữ liệu (Migrations):

```bash
npx sequelize-cli db:migrate
```

6. Chạy ứng dụng:

```bash
npm start
```

7. Server sẽ chạy tại địa chỉ:

```text
http://localhost:8088
```

## 📂 Cấu trúc thư mục

```
src/
 ├── config/       # Cấu hình kết nối DB, View Engine
 ├── controller/   # Điều hướng và xử lý logic (homeController.js)
 ├── models/       # Định nghĩa các bảng Database (Sequelize models)
 ├── route/        # Khai báo các đường dẫn URL (web.js)
 ├── services/     # Tầng xử lý nghiệp vụ, tương tác trực tiếp với DB
 ├── views/        # Giao diện người dùng (.ejs)
 └── server.js     # File khởi tạo server chính
```

## 🔗 Các đường dẫn chính (Routes)

- Trang chủ: `http://localhost:8088/home`
- Trang giới thiệu: `http://localhost:8088/about`
- Form tạo người dùng: `http://localhost:8088/crud`
- Danh sách người dùng: `http://localhost:8088/get-crud`

## 👨‍🏫 Tác giả

- ThS. Nguyễn Hữu Trung - Giảng viên hướng dẫn.
- Sinh viên thực hiện: **Huỳnh Hoài Phương - 23110289** - Khoa CNTT - HCM-UTE.
