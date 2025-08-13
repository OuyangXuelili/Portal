# News Management API Documentation

## Tổng quan
API quản lý tin tức cho hệ thống University Portal với đầy đủ chức năng CRUD (Create, Read, Update, Delete).

## Cấu trúc API

### Authentication
Hầu hết các endpoint đều yêu cầu authentication token trong header:
```
Authorization: Bearer <your_jwt_token>
```

### Permissions
- **Public**: Ai cũng có thể truy cập
- **Authenticated**: Yêu cầu đăng nhập
- **Admin/Teacher**: Yêu cầu role Admin hoặc Giảng Viên
- **Admin Only**: Chỉ Admin mới có thể truy cập

## Endpoints

### 1. Lấy danh sách tin tức
```
GET /api/news
```
**Permission**: Public (với tùy chọn authenticated cho admin features)

**Query Parameters**:
- `page` (number): Trang hiện tại (default: 1)
- `limit` (number): Số item per page (default: 10)
- `search` (string): Tìm kiếm theo title hoặc content
- `type` (string): Lọc theo loại tin ('Thông báo', 'Tin tức', 'Sự kiện', 'Tuyển sinh')
- `isPublished` (string): 'true'|'false' (chỉ admin/teacher)
- `sortBy` (string): Trường sắp xếp (default: 'createdAt')
- `sortOrder` (string): 'asc'|'desc' (default: 'desc')

**Response**:
```json
{
  "success": true,
  "data": {
    "news": [...],
    "totalPages": 5,
    "currentPage": 1,
    "totalNews": 50,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### 2. Lấy tin tức theo ID
```
GET /api/news/:id
```
**Permission**: Public (với hạn chế cho unpublished news)

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "...",
    "content": "...",
    "type": "Tin tức",
    "author": {
      "fullName": "...",
      "username": "...",
      "email": "..."
    },
    "isPublished": true,
    "views": 123,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### 3. Tạo tin tức mới
```
POST /api/news
```
**Permission**: Admin/Teacher

**Request Body**:
```json
{
  "title": "Tiêu đề tin tức (5-200 ký tự)",
  "content": "Nội dung tin tức (tối thiểu 20 ký tự)",
  "type": "Tin tức", // Optional: 'Thông báo', 'Tin tức', 'Sự kiện', 'Tuyển sinh'
  "imageUrl": "https://...", // Optional
  "isPublished": true // Optional, default: true
}
```

**Response**:
```json
{
  "success": true,
  "message": "Tạo bài viết thành công",
  "data": { /* news object */ }
}
```

### 4. Cập nhật tin tức
```
PUT /api/news/:id
```
**Permission**: Admin/Teacher (author có thể edit bài của mình)

**Request Body**: Tương tự POST nhưng tất cả fields đều optional

### 5. Xóa tin tức
```
DELETE /api/news/:id
```
**Permission**: Admin/Teacher (author có thể xóa bài của mình)

**Response**:
```json
{
  "success": true,
  "message": "Xóa bài viết thành công"
}
```

### 6. Thay đổi trạng thái xuất bản
```
PATCH /api/news/:id/toggle-publish
```
**Permission**: Admin/Teacher (author có thể toggle bài của mình)

**Response**:
```json
{
  "success": true,
  "message": "Đã xuất bản bài viết thành công",
  "data": { /* news object */ }
}
```

### 7. Thống kê tin tức
```
GET /api/news/stats/overview
```
**Permission**: Admin Only

**Response**:
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalNews": 100,
      "publishedNews": 85,
      "draftNews": 15,
      "totalViews": 5000
    },
    "newsByType": [...],
    "newsByAuthor": [...],
    "recentNews": [...],
    "monthlyStats": [...]
  }
}
```

### 8. Lấy tin tức của một tác giả
```
GET /api/news/author/:authorId
```
**Permission**: Authenticated (author có thể xem bài của mình, admin xem tất cả)

**Query Parameters**:
- `page` (number): Trang hiện tại
- `limit` (number): Số item per page

## Error Response Format
```json
{
  "success": false,
  "message": "Mô tả lỗi",
  "errors": ["Chi tiết lỗi 1", "Chi tiết lỗi 2"], // Optional
  "error": "Technical error details" // Optional, chỉ trong development
}
```

## Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (token missing/invalid)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

## Validation Rules

### Title
- Bắt buộc khi tạo mới
- Độ dài: 5-200 ký tự
- Kiểu: String

### Content
- Bắt buộc khi tạo mới
- Độ dài: tối thiểu 20 ký tự, tối đa 10,000 ký tự
- Kiểu: String

### Type
- Tùy chọn, mặc định: 'Tin tức'
- Giá trị hợp lệ: 'Thông báo', 'Tin tức', 'Sự kiện', 'Tuyển sinh'

### ImageUrl
- Tùy chọn
- Phải là URL hợp lệ nếu được cung cấp

### IsPublished
- Tùy chọn, mặc định: true
- Kiểu: Boolean

## Examples

### Tạo tin tức mới
```bash
curl -X POST http://localhost:5000/api/news \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_jwt_token" \
  -d '{
    "title": "Thông báo tuyển sinh năm 2024",
    "content": "Trường Đại học Bách khoa Hà Nội thông báo tuyển sinh...",
    "type": "Tuyển sinh",
    "imageUrl": "https://example.com/image.jpg"
  }'
```

### Lấy danh sách tin tức với filter
```bash
curl "http://localhost:5000/api/news?page=1&limit=5&type=Thông báo&search=tuyển sinh"
```

### Cập nhật tin tức
```bash
curl -X PUT http://localhost:5000/api/news/news_id_here \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_jwt_token" \
  -d '{
    "title": "Tiêu đề đã cập nhật",
    "isPublished": false
  }'
```

## Testing
Chạy test API:
```bash
cd backend
node test/newsAPI.test.js
```

## Notes
- Tất cả responses đều có format JSON
- Timestamps được format theo ISO 8601
- Views được tự động tăng khi đọc bài viết published
- Soft delete không được implement, xóa là xóa vĩnh viễn
- Upload image không được handle trong API này, cần service riêng
