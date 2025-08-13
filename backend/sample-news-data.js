// Script để tạo dữ liệu tin tức mẫu cho test
// Chạy trong Node.js backend để insert dữ liệu vào database

const sampleNews = [
  {
    title: "Thông báo khai giảng năm học 2025-2026",
    content: "Học viện Công nghệ Bưu chính Viễn thông thông báo về việc khai giảng năm học mới 2025-2026. Lễ khai giảng sẽ được tổ chức vào ngày 15 tháng 8 năm 2025 tại Hội trường A. Tất cả sinh viên khóa mới và sinh viên cũ đều có mặt đúng giờ. Chương trình bao gồm: phát biểu của Ban giám hiệu, giới thiệu đội ngũ giảng viên, hướng dẫn quy chế học tập và sinh hoạt trong trường. Sinh viên cần mang theo thẻ sinh viên và trang phục lịch sự.",
    author: "Ban Đào tạo",
    category: "Thông báo chung",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=800"
  },
  {
    title: "Cuộc thi lập trình ACM ICPC 2025",
    content: "Khoa Công nghệ Thông tin tổ chức cuộc thi lập trình ACM ICPC cấp trường năm 2025. Đây là cơ hội tuyệt vời cho các sinh viên thể hiện kỹ năng lập trình và thuật toán. Cuộc thi dành cho tất cả sinh viên các khoa, đặc biệt khuyến khích sinh viên CNTT tham gia. Thời gian: 9h00 ngày 30/7/2025. Địa điểm: Phòng máy tính A201-A205. Giải thưởng hấp dẫn: Giải nhất 5 triệu đồng, giải nhì 3 triệu đồng, giải ba 2 triệu đồng.",
    author: "Khoa CNTT",
    category: "Hoạt động sinh viên",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
  },
  {
    title: "Học bổng Excellence 2025 cho sinh viên xuất sắc",
    content: "Học viện công bố chương trình học bổng Excellence 2025 dành cho sinh viên có thành tích học tập xuất sắc. Mức học bổng: từ 10-50 triệu đồng/năm học. Điều kiện: GPA >= 3.6, không có môn học nào dưới điểm C, tích cực tham gia hoạt động xã hội. Hồ sơ gồm: đơn đăng ký, bảng điểm, giấy chứng nhận hoạt động ngoại khóa. Hạn nộp hồ sơ: 25/8/2025. Liên hệ: Phòng Công tác Sinh viên, phòng 105 tòa A.",
    author: "Phòng CTSV",
    category: "Thông báo chung",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800"
  },
  {
    title: "Workshop: AI và Machine Learning trong thời đại 4.0",
    content: "Khoa CNTT tổ chức workshop về Trí tuệ nhân tạo và Machine Learning. Diễn giả: TS. Nguyễn Văn A - chuyên gia AI tại Google Vietnam. Nội dung: Xu hướng AI hiện tại, Machine Learning cơ bản, Deep Learning và ứng dụng thực tế, cơ hội nghề nghiệp trong lĩnh vực AI. Thời gian: 14h00-17h00 ngày 2/8/2025. Địa điểm: Hội trường B. Miễn phí cho sinh viên PTIT. Đăng ký qua link: bit.ly/ai-workshop-ptit",
    author: "TS. Nguyễn Văn A",
    category: "Tin tức học tập",
    isPublished: false,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800"
  },
  {
    title: "Tuyển dụng thực tập sinh IT tại công ty FPT Software",
    content: "FPT Software tuyển dụng thực tập sinh cho các vị trí: Software Developer, Business Analyst, Tester, DevOps Engineer. Yêu cầu: Sinh viên năm 3, 4 các ngành CNTT, Điện tử viễn thông. Kỹ năng: Java/C#/.NET/Python, SQL, tiếng Anh giao tiếp. Quyền lợi: Lương thực tập 5-8 triệu, được đào tạo bài bản, cơ hội trở thành nhân viên chính thức. Hạn nộp CV: 15/8/2025. Gửi CV qua email: recruitment@fpt.com.vn",
    author: "FPT Software",
    category: "Tuyển dụng",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800"
  },
  {
    title: "Lễ hội văn hóa các dân tộc Việt Nam",
    content: "Đoàn trường tổ chức Lễ hội văn hóa các dân tộc Việt Nam nhằm tôn vinh và bảo tồn văn hóa truyền thống. Các hoạt động: triển lãm trang phục dân tộc, biểu diễn văn nghệ, trải nghiệm ẩm thực các vùng miền, workshop làm đồ thủ công truyền thống. Thời gian: 8h00-18h00 ngày 10/8/2025. Địa điểm: Sân trường PTIT. Tất cả sinh viên được mời tham gia. Có nhiều phần quà hấp dẫn cho người tham gia.",
    author: "Đoàn trường PTIT",
    category: "Hoạt động sinh viên",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800"
  },
  {
    title: "Hướng dẫn đăng ký học phần học kỳ I năm học 2025-2026",
    content: "Phòng Đào tạo hướng dẫn sinh viên đăng ký học phần cho học kỳ I. Thời gian đăng ký: 7h00 ngày 20/8 đến 17h00 ngày 25/8/2025. Cách thức: Truy cập hệ thống đăng ký học phần qua portal.ptit.edu.vn, sử dụng tài khoản sinh viên để đăng nhập. Lưu ý: Kiểm tra điều kiện tiên quyết, số tín chỉ tối đa/tối thiểu, lịch học để tránh trùng giờ. Sinh viên gặp khó khăn liên hệ phòng Đào tạo từ 8h-17h các ngày làm việc.",
    author: "Phòng Đào tạo",
    category: "Thông báo chung",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800"
  },
  {
    title: "Kết quả Olympic Tin học sinh viên toàn quốc 2025",
    content: "Chúc mừng đội tuyển PTIT đạt thành tích xuất sắc tại Olympic Tin học sinh viên toàn quốc lần thứ 33. Kết quả: 2 giải nhất, 3 giải nhì, 5 giải ba. Đặc biệt, sinh viên Nguyễn Văn B lớp CNTT1-K65 đoạt giải nhất bảng Lập trình. Đây là thành tích ấn tượng, khẳng định chất lượng đào tạo của trường. Ban giám hiệu và toàn thể cán bộ, giảng viên, sinh viên gửi lời chúc mừng đến các em. Lễ trao giải và vinh danh sẽ được tổ chức vào tuần tới.",
    author: "Ban Giám hiệu",
    category: "Tin tức học tập",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=800"
  },
  {
    title: "Chương trình giao lưu với sinh viên quốc tế",
    content: "Phòng Hợp tác Quốc tế tổ chức chương trình giao lưu với sinh viên đến từ Nhật Bản, Hàn Quốc, Singapore. Mục tiêu: Tăng cường giao lưu văn hóa, chia sẻ kinh nghiệm học tập, mở rộng mạng lưới quan hệ quốc tế. Hoạt động: trò chuyện với sinh viên nước ngoài, giới thiệu văn hóa Việt Nam, học tiếng Anh/tiếng Nhật/tiếng Hàn cơ bản. Thời gian: 14h00-16h00 thứ 7 ngày 5/8/2025. Đăng ký tại phòng Hợp tác Quốc tế.",
    author: "Phòng HTQT",
    category: "Hoạt động sinh viên",
    isPublished: false,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
  },
  {
    title: "Triển lãm công nghệ IoT và Smart City",
    content: "Khoa Điện tử Viễn thông phối hợp với Viện IoT Việt Nam tổ chức triển lãm về Internet of Things và thành phố thông minh. Các sản phẩm trưng bày: hệ thống nhà thông minh, giải pháp giao thông thông minh, nông nghiệp 4.0, y tế thông minh. Sinh viên có cơ hội trải nghiệm thực tế, tìm hiểu xu hướng công nghệ mới. Thời gian: 9h00-17h00 từ ngày 12-14/8/2025. Địa điểm: Tầng 1 tòa nhà C. Miễn phí tham quan.",
    author: "Khoa ĐTVT",
    category: "Sự kiện",
    isPublished: true,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800"
  }
];

export default sampleNews;
