# Hướng dẫn Import Dữ liệu Tin tức Mẫu

## 📁 Files đã tạo:

1. **sample-news-data.json** - File chứa 10 bài tin tức mẫu với đa dạng loại
2. **import-sample-news.js** - Script import dữ liệu vào database  
3. **view-news-data.js** - Script xem dữ liệu đã import

## 🚀 Cách sử dụng:

### Bước 1: Import dữ liệu
```bash
cd backend
node import-sample-news.js
```

### Bước 2: Kiểm tra dữ liệu (tùy chọn)
```bash
node view-news-data.js
# hoặc
node check-news-data.js
```

### Bước 3: Test API
Sau khi import, bạn có thể test các endpoint:

```bash
# Lấy tin tức công khai (đã xuất bản)
GET http://localhost:3000/api/news

# Lấy tất cả tin tức
GET http://localhost:3000/api/news/all  

# Lấy tin tức cho admin (cần authentication)
GET http://localhost:3000/api/news/admin
```

## 📊 Dữ liệu mẫu bao gồm:

- **10 bài viết** với các loại khác nhau:
  - Tuyển sinh (1 bài)
  - Sự kiện (1 bài) 
  - Tin tức khoa học công nghệ (1 bài)
  - Học bổng (1 bài)
  - Hoạt động khoa học công nghệ (1 bài)
  - Chương trình - dự án (1 bài)
  - Thông báo (1 bài)
  - Hoạt động sinh viên (1 bài)
  - Trao đổi học bổng (1 bài)
  - Hỗ trợ sinh viên (1 bài)

- **Tất cả đều ở trạng thái Published** (`isPublished: true`)
- **Có hình ảnh mẫu** cho mỗi bài viết
- **Nội dung chi tiết** phù hợp với từng loại tin tức

## ⚠️ Lưu ý:

1. Script sẽ **xóa tất cả tin tức cũ** trước khi import
2. Nếu chưa có admin user, script sẽ tạo một admin mẫu:
   - Username: `admin_sample`
   - Email: `admin@university.edu.vn` 
   - Password: `admin123`

3. Đảm bảo MongoDB đang chạy và connection string đúng

## 🧪 Test với Postman:

Bạn có thể import collection test API đã có sẵn:
```
backend/test/News_API_Postman_Collection.json
```

Hoặc test bằng curl:
```bash
# Test lấy danh sách tin tức
curl http://localhost:3000/api/news

# Test lấy chi tiết một bài viết (thay {id} bằng ID thực)  
curl http://localhost:3000/api/news/{id}
```
