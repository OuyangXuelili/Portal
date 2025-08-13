const axios = require('axios');

const sampleNews = [
    {
        title: "Thông báo lịch thi cuối kỳ học kỳ I năm học 2025-2026",
        content: "Nhà trường thông báo lịch thi cuối kỳ học kỳ I năm học 2025-2026. Sinh viên vui lòng theo dõi lịch thi chi tiết trên website và chuẩn bị tốt cho kỳ thi. Thời gian thi từ ngày 15/1/2026 đến ngày 30/1/2026.",
        type: "Thông báo",
        imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Hội thảo khoa học quốc tế về AI và Machine Learning",
        content: "Trường đại học tổ chức hội thảo khoa học quốc tế về trí tuệ nhân tạo và machine learning. Sự kiện sẽ có sự tham gia của các chuyên gia hàng đầu trong lĩnh vực AI từ các trường đại học uy tín trên thế giới.",
        type: "Sự kiện",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Thông báo tuyển sinh Thạc sĩ năm 2025",
        content: "Trường công bố thông tin tuyển sinh chương trình Thạc sĩ năm 2025 cho các ngành: Công nghệ thông tin, Kỹ thuật phần mềm, An toàn thông tin. Thời gian nộp hồ sơ từ ngày 1/3/2025 đến 30/4/2025.",
        type: "Tuyển sinh",
        imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Breakthrough trong nghiên cứu Quantum Computing tại trường",
        content: "Nhóm nghiên cứu của khoa Công nghệ thông tin đã đạt được breakthrough quan trọng trong lĩnh vực quantum computing. Nghiên cứu này mở ra hướng phát triển mới cho công nghệ tính toán lượng tử.",
        type: "Tin tức khoa học công nghệ",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Triển lãm Khoa học Công nghệ sinh viên năm 2025",
        content: "Sự kiện triển lãm khoa học công nghệ thường niên dành cho sinh viên sẽ diễn ra từ ngày 20-22/3/2025. Đây là cơ hội để sinh viên trình bày các dự án nghiên cứu, sáng tạo khoa học công nghệ của mình.",
        type: "Hoạt động khoa học công nghệ",
        imageUrl: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Dự án hợp tác với doanh nghiệp về Digital Transformation",
        content: "Trường ký kết thỏa thuận hợp tác với các doanh nghiệp công nghệ hàng đầu để triển khai dự án nghiên cứu về chuyển đổi số. Dự án sẽ kéo dài trong 3 năm với kinh phí 10 tỷ đồng.",
        type: "Chương trình - dự án",
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Chương trình trao đổi sinh viên với Đại học MIT",
        content: "Trường mở chương trình trao đổi sinh viên với Viện Công nghệ Massachusetts (MIT) cho năm học 2025-2026. Sinh viên xuất sắc có cơ hội học tập và nghiên cứu tại một trong những trường đại học hàng đầu thế giới.",
        type: "Trao đổi học bổng",
        imageUrl: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Cuộc thi Programming Contest 2025",
        content: "Cuộc thi lập trình thường niên dành cho sinh viên sẽ được tổ chức vào tháng 4/2025. Đây là sân chơi để sinh viên thể hiện kỹ năng lập trình và tư duy logic. Giải thưởng tổng trị giá 100 triệu đồng.",
        type: "Hoạt động sinh viên",
        imageUrl: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Học bổng Merit cho sinh viên năm 2025",
        content: "Nhà trường công bố chương trình học bổng Merit dành cho sinh viên có thành tích học tập xuất sắc. Tổng giá trị học bổng lên đến 500 triệu đồng, hỗ trợ 100 suất học bổng cho sinh viên.",
        type: "Học bổng",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Trung tâm tư vấn và hỗ trợ sinh viên mới",
        content: "Trường khai trương trung tâm tư vấn và hỗ trợ sinh viên tân sinh viên. Trung tâm cung cấp các dịch vụ tư vấn học tập, định hướng nghề nghiệp, hỗ trợ tâm lý cho sinh viên trong suốt quá trình học tập.",
        type: "Hỗ trợ sinh viên",
        imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "[DRAFT] Kế hoạch cải tiến chương trình đào tạo",
        content: "Đây là bản nháp về kế hoạch cải tiến chương trình đào tạo theo chuẩn quốc tế. Nội dung đang được hoàn thiện và sẽ được công bố chính thức sau khi hoàn tất thủ tục phê duyệt.",
        type: "Tin tức",
        imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
        isPublished: false
    }
];

async function importSampleData() {
    console.log('📊 Bắt đầu import dữ liệu mẫu...');
    
    try {
        // 1. Đăng nhập
        console.log('1. Đăng nhập admin...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Đăng nhập thành công!');
        
        // 2. Import từng bài viết
        console.log('2. Đang import dữ liệu...');
        let successCount = 0;
        let errorCount = 0;
        
        for (let i = 0; i < sampleNews.length; i++) {
            const newsData = sampleNews[i];
            
            try {
                console.log(`   📝 [${i+1}/${sampleNews.length}] Tạo: "${newsData.title.substring(0, 50)}..."`);
                
                const response = await axios.post('http://localhost:5001/api/news', newsData, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                if (response.data.success) {
                    successCount++;
                    console.log(`      ✅ Thành công - Danh mục: ${newsData.type}`);
                } else {
                    errorCount++;
                    console.log(`      ❌ Thất bại: ${response.data.message}`);
                }
                
            } catch (error) {
                errorCount++;
                console.log(`      ❌ Lỗi: ${error.response?.data?.message || error.message}`);
            }
            
            // Delay nhỏ giữa các request
            await new Promise(resolve => setTimeout(resolve, 200));
        }
        
        console.log('\n📊 KẾT QUẢ IMPORT:');
        console.log(`   ✅ Thành công: ${successCount} bài viết`);
        console.log(`   ❌ Thất bại: ${errorCount} bài viết`);
        console.log(`   📋 Tổng: ${sampleNews.length} bài viết`);
        
        // 3. Kiểm tra lại database
        console.log('\n3. Kiểm tra database...');
        const checkResponse = await axios.get('http://localhost:5001/api/news/all');
        const allNews = checkResponse.data.data.news;
        
        console.log(`📊 Tổng bài viết trong DB: ${allNews.length}`);
        console.log(`   ✅ Đã xuất bản: ${allNews.filter(n => n.isPublished).length}`);
        console.log(`   📝 Bản nháp: ${allNews.filter(n => !n.isPublished).length}`);
        
        // 4. Hiển thị thống kê theo danh mục
        console.log('\n4. Thống kê theo danh mục:');
        const categoryStats = {};
        allNews.forEach(news => {
            const category = news.type || 'Chưa phân loại';
            categoryStats[category] = (categoryStats[category] || 0) + 1;
        });
        
        Object.entries(categoryStats)
            .sort(([,a], [,b]) => b - a)
            .forEach(([category, count]) => {
                console.log(`   📂 ${category}: ${count} bài`);
            });
        
    } catch (error) {
        console.error('❌ Lỗi khi import:', error.response?.data?.message || error.message);
    }
}

importSampleData();
