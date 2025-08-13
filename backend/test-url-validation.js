// Test URL validation với các trường hợp khác nhau
const testUrlValidation = () => {
    console.log('🔍 Testing URL validation patterns...');
    
    const testUrls = [
        'http://localhost:5001/uploads/images/image.jpg',
        'https://example.com/image.jpg', 
        '/uploads/images/image.jpg',
        'https://localhost:3000/image.png',
        'http://127.0.0.1:5001/uploads/test.jpg',
        'invalid-url',
        'http://',
        ''
    ];
    
    const urlPattern = /^(https?:\/\/[^\s]+|\/[^\s]*)$/;
    
    testUrls.forEach(url => {
        const isValid = url === '' || urlPattern.test(url);
        console.log(`${isValid ? '✅' : '❌'} "${url}"`);
    });
};

testUrlValidation();
