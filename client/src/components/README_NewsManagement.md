# NewsManagement Component

## Mô tả
Component quản lý tin tức độc lập được tách ra từ AdminDashboard để dễ bảo trì và phát triển.

## Tính năng
- ✅ Hiển thị danh sách tin tức với phân trang
- ✅ Thêm tin tức mới
- ✅ Chỉnh sửa tin tức
- ✅ Xóa tin tức
- ✅ Xuất bản/Ẩn tin tức
- ✅ Tìm kiếm tin tức
- ✅ Lọc theo trạng thái (Đã xuất bản / Bản nháp)
- ✅ Thống kê tin tức
- ✅ Responsive design

## Cách sử dụng

### Import component
```javascript
import NewsManagement from '../components/NewsManagement';
```

### Sử dụng trong JSX
```javascript
<NewsManagement />
```

## Dependencies
- React Hooks (useState, useEffect)
- newsService từ '../services/newsService'
- CSS file: './NewsManagement.css'

## API Endpoints được sử dụng
- `GET /api/news` - Lấy danh sách tin tức
- `POST /api/news` - Tạo tin tức mới
- `PUT /api/news/:id` - Cập nhật tin tức
- `DELETE /api/news/:id` - Xóa tin tức

## Cấu trúc dữ liệu tin tức
```javascript
{
  _id: "string",
  title: "string",
  content: "string", 
  author: "string",
  category: "string",
  isPublished: boolean,
  image: "string",
  createdAt: "date",
  updatedAt: "date"
}
```

## Styling
Component sử dụng CSS tùy chỉnh với:
- Modern design với gradient buttons
- Responsive grid layout
- Smooth animations và transitions
- Modal design cho form thêm/sửa
- Loading states và error handling

## Lưu ý
- Component hoàn toàn độc lập, không phụ thuộc vào AdminDashboard
- Tự quản lý state và gọi API
- Có thể tái sử dụng ở nhiều nơi khác nhau
