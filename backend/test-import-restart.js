const axios = require('axios');

const sampleNews = [
    {
        title: "Test - Thông báo lịch thi cuối kỳ học kỳ I năm học 2025-2026",
        content: "Nhà trường thông báo lịch thi cuối kỳ học kỳ I năm học 2025-2026. Sinh viên vui lòng theo dõi lịch thi chi tiết trên website và chuẩn bị tốt cho kỳ thi. Thời gian thi từ ngày 15/1/2026 đến ngày 30/1/2026.",
        type: "Thông báo",
        imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Hội thảo khoa học quốc tế về AI và Machine Learning",
        content: "Trường đại học tổ chức hội thảo khoa học quốc tế về trí tuệ nhân tạo và machine learning. Sự kiện sẽ có sự tham gia của các chuyên gia hàng đầu trong lĩnh vực AI từ các trường đại học uy tín trên thế giới.",
        type: "Sự kiện",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Thông báo tuyển sinh Thạc sĩ năm 2025",
        content: "Trường công bố thông tin tuyển sinh chương trình Thạc sĩ năm 2025 cho các ngành: Công nghệ thông tin, Kỹ thuật phần mềm, An toàn thông tin. Thời gian nộp hồ sơ từ ngày 1/3/2025 đến 30/4/2025.",
        type: "Tuyển sinh",
        imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Breakthrough trong nghiên cứu Quantum Computing",
        content: "Nhóm nghiên cứu của khoa Công nghệ thông tin đã đạt được breakthrough quan trọng trong lĩnh vực quantum computing. Nghiên cứu này mở ra hướng phát triển mới cho công nghệ tính toán lượng tử.",
        type: "Tin tức khoa học công nghệ",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Triển lãm Khoa học Công nghệ sinh viên 2025",
        content: "Sự kiện triển lãm khoa học công nghệ thường niên dành cho sinh viên sẽ diễn ra từ ngày 20-22/3/2025. Đây là cơ hội để sinh viên trình bày các dự án nghiên cứu, sáng tạo khoa học công nghệ của mình.",
        type: "Hoạt động khoa học công nghệ",
        imageUrl: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Dự án hợp tác Digital Transformation",
        content: "Trường ký kết thỏa thuận hợp tác với các doanh nghiệp công nghệ hàng đầu để triển khai dự án nghiên cứu về chuyển đổi số. Dự án sẽ kéo dài trong 3 năm với kinh phí 10 tỷ đồng.",
        type: "Chương trình - dự án",
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Trao đổi sinh viên với MIT",
        content: "Trường mở chương trình trao đổi sinh viên với Viện Công nghệ Massachusetts (MIT) cho năm học 2025-2026. Sinh viên xuất sắc có cơ hội học tập và nghiên cứu tại một trong những trường đại học hàng đầu thế giới.",
        type: "Trao đổi học bổng",
        imageUrl: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Programming Contest 2025",
        content: "Cuộc thi lập trình thường niên dành cho sinh viên sẽ được tổ chức vào tháng 4/2025. Đây là sân chơi để sinh viên thể hiện kỹ năng lập trình và tư duy logic. Giải thưởng tổng trị giá 100 triệu đồng.",
        type: "Hoạt động sinh viên",
        imageUrl: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Học bổng Merit cho sinh viên năm 2025",
        content: "Nhà trường công bố chương trình học bổng Merit dành cho sinh viên có thành tích học tập xuất sắc. Tổng giá trị học bổng lên đến 500 triệu đồng, hỗ trợ 100 suất học bổng cho sinh viên.",
        type: "Học bổng",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - Trung tâm hỗ trợ sinh viên mới",
        content: "Trường khai trương trung tâm tư vấn và hỗ trợ sinh viên tân sinh viên. Trung tâm cung cấp các dịch vụ tư vấn học tập, định hướng nghề nghiệp, hỗ trợ tâm lý cho sinh viên trong suốt quá trình học tập.",
        type: "Hỗ trợ sinh viên",
        imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop",
        isPublished: true
    },
    {
        title: "Test - [DRAFT] Kế hoạch cải tiến chương trình đào tạo",
        content: "Đây là bản nháp về kế hoạch cải tiến chương trình đào tạo theo chuẩn quốc tế. Nội dung đang được hoàn thiện và sẽ được công bố chính thức sau khi hoàn tất thủ tục phê duyệt.",
        type: "Tin tức",
        imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
        isPublished: false
    }
];

async function testImportAfterRestart() {
    console.log('🔄 Testing import sau khi restart server...');
    console.log('📊 Tổng cộng sẽ import:', sampleNews.length, 'bài viết');
    
    try {
        // 1. Kiểm tra server có hoạt động không
        console.log('\n1. Kiểm tra server status...');
        const healthCheck = await axios.get('http://localhost:5001/api/news/all', {
            timeout: 5000
        });
        console.log('✅ Server đang hoạt động - Có', healthCheck.data.data.news.length, 'bài viết hiện tại');
        
        // 2. Đăng nhập
        console.log('\n2. Đăng nhập admin...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        }, {
            timeout: 5000
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Đăng nhập thành công!');
        
        // 3. Import từng bài viết với error handling tốt hơn
        console.log('\n3. Bắt đầu import dữ liệu...');
        let successCount = 0;
        let errorCount = 0;
        const errors = [];
        
        for (let i = 0; i < sampleNews.length; i++) {
            const newsData = sampleNews[i];
            
            try {
                const shortTitle = newsData.title.length > 40 
                    ? newsData.title.substring(0, 40) + '...'
                    : newsData.title;
                    
                console.log(`\n   📝 [${i+1}/${sampleNews.length}] "${shortTitle}"`);
                console.log(`       🏷️  Danh mục: ${newsData.type}`);
                
                const response = await axios.post('http://localhost:5001/api/news', newsData, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 10000
                });
                
                if (response.data.success) {
                    successCount++;
                    console.log(`       ✅ THÀNH CÔNG`);
                } else {
                    errorCount++;
                    const errorMsg = response.data.message || 'Không có thông báo lỗi';
                    console.log(`       ❌ THẤT BẠI: ${errorMsg}`);
                    errors.push(`[${i+1}] ${newsData.type}: ${errorMsg}`);
                }
                
            } catch (error) {
                errorCount++;
                const errorMsg = error.response?.data?.message || error.message;
                console.log(`       ❌ LỖI: ${errorMsg}`);
                errors.push(`[${i+1}] ${newsData.type}: ${errorMsg}`);
                
                // Nếu có lỗi timeout hoặc connection, dừng lại
                if (error.code === 'ECONNABORTED' || error.code === 'ECONNREFUSED') {
                    console.log('⚠️  Server có thể đang gặp vấn đề kết nối. Dừng import...');
                    break;
                }
            }
            
            // Delay giữa các request để tránh quá tải
            await new Promise(resolve => setTimeout(resolve, 300));
        }
        
        // 4. Báo cáo kết quả
        console.log('\n' + '='.repeat(50));
        console.log('📊 KẾT QUẢ IMPORT:');
        console.log('='.repeat(50));
        console.log(`✅ Thành công: ${successCount} bài viết`);
        console.log(`❌ Thất bại: ${errorCount} bài viết`);
        console.log(`📋 Tổng: ${sampleNews.length} bài viết`);
        
        if (errors.length > 0) {
            console.log('\n❌ CHI TIẾT LỖI:');
            errors.forEach(error => console.log(`   ${error}`));
        }
        
        // 5. Kiểm tra lại database final
        console.log('\n5. Kiểm tra database sau import...');
        const finalCheck = await axios.get('http://localhost:5001/api/news/all', {
            timeout: 5000
        });
        const allNews = finalCheck.data.data.news;
        
        console.log('\n📊 THỐNG KÊ CUỐI CÙNG:');
        console.log(`   📰 Tổng bài viết: ${allNews.length}`);
        console.log(`   ✅ Đã xuất bản: ${allNews.filter(n => n.isPublished).length}`);
        console.log(`   📝 Bản nháp: ${allNews.filter(n => !n.isPublished).length}`);
        
        // 6. Thống kê theo danh mục
        console.log('\n📂 PHÂN LOẠI THEO DANH MỤC:');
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
        
        // 7. Kiểm tra các danh mục đã fix
        console.log('\n🔍 KIỂM TRA CÁC DANH MỤC ĐÃ FIX:');
        const fixedCategories = [
            'Tin tức khoa học công nghệ',
            'Hoạt động khoa học công nghệ', 
            'Chương trình - dự án',
            'Trao đổi học bổng',
            'Hoạt động sinh viên',
            'Học bổng',
            'Hỗ trợ sinh viên'
        ];
        
        fixedCategories.forEach(category => {
            const count = categoryStats[category] || 0;
            const status = count > 0 ? '✅' : '❌';
            console.log(`   ${status} ${category}: ${count} bài`);
        });
        
        if (successCount === sampleNews.length) {
            console.log('\n🎉 HOÀN THÀNH: Tất cả dữ liệu đã được import thành công!');
        } else if (successCount > 0) {
            console.log('\n⚠️  HOÀN THÀNH MỘT PHẦN: Một số dữ liệu đã được import thành công.');
        } else {
            console.log('\n❌ THẤT BẠI: Không thể import dữ liệu nào.');
        }
        
    } catch (error) {
        console.error('\n❌ LỖI NGHIÊM TRỌNG:', error.message);
        if (error.code === 'ECONNREFUSED') {
            console.error('   🔌 Server có thể chưa được khởi động hoặc không chạy trên port 5001');
        } else if (error.code === 'ECONNABORTED') {
            console.error('   ⏰ Timeout - Server phản hồi quá chậm');
        }
    }
}

// Chạy test
testImportAfterRestart();
