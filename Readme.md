# BÀI 10 – MODULE, FILE SYSTEM VÀ CƠ SỞ DỮ LIỆU

## 1. Yêu cầu

- Tạo collection department gồm ít nhất 2 khoa.
- Tạo collection students_join gồm ít nhất 4 sinh viên.
- Sử dụng aggregate() kết hợp $lookup để liên kết sinh viên với khoa thông qua makhoa.
- Hiển thị danh sách sinh viên kèm tên khoa.
- Đảm bảo sinh viên không có mã khoa tương ứng vẫn hiển thị thông báo không tìm thấy khoa.

## 2. Các bước thực hiện

- Tạo file bai10.js.
- Kết nối MongoDB.
- Tạo dữ liệu khoa trong collection department.
- Tạo dữ liệu sinh viên trong collection students_join.
- Sử dụng aggregate() và $lookup để liên kết dữ liệu.
- Hiển thị danh sách sinh viên và tên khoa.
- Đóng kết nối MongoDB.

## 3. Lệnh chạy chương trình

Cài đặt thư viện:

npm install mongodb

Chạy chương trình:

node bai10.js

## 4. Kết quả

Chương trình kết nối MongoDB thành công, hiển thị danh sách 4 sinh viên kèm tên khoa tương ứng.

## 5. Hình ảnh minh chứng

### Ảnh 1: Code chương trình
![Code](code.png)

### Ảnh 2: Kết quả chạy chương trình
![Kết quả](ketqua.png)

### Ảnh 3: Dữ liệu MongoDB Compass
![MongoDB](mongodb.png)
