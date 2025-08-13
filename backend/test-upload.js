const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

async function testUploadAPI() {
    console.log('🔍 Test upload API...');
    
    try {
        // 1. Login để lấy token
        console.log('1. Đăng nhập...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Login thành công');
        
        // 2. Test tạo bài viết đơn giản trước (không có ảnh)
        console.log('\n2. Test tạo bài viết đơn giản...');
        const simpleNews = {
            title: 'Test Upload Feature',
            content: 'Test content for upload feature',
            type: 'Tin tức',
            isPublished: true
        };
        
        const createResponse = await axios.post('http://localhost:5001/api/news', simpleNews, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Tạo bài viết thành công:', createResponse.data.message);
        
        // 3. Test upload endpoint có tồn tại không
        console.log('\n3. Test upload endpoint...');
        try {
            // Tạo một file ảnh test đơn giản
            const testImageContent = Buffer.from('test image data');
            const formData = new FormData();
            formData.append('image', testImageContent, {
                filename: 'test.jpg',
                contentType: 'image/jpeg'
            });
            
            const uploadResponse = await axios.post('http://localhost:5001/api/upload/news-image', formData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    ...formData.getHeaders()
                }
            });
            
            console.log('✅ Upload thành công:', uploadResponse.data);
        } catch (uploadError) {
            console.log('❌ Upload lỗi:', uploadError.response?.data || uploadError.message);
            
            // Test xem route có tồn tại không
            try {
                const testResponse = await axios.get('http://localhost:5001/api/upload/test');
                console.log('Upload route exists');
            } catch {
                console.log('❌ Upload route không tồn tại');
            }
        }
        
    } catch (error) {
        console.error('❌ Lỗi:', error.response?.data || error.message);
    }
}

testUploadAPI();
