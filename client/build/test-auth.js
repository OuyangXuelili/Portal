// Test frontend authentication
console.log('🔍 Kiểm tra authentication trong frontend...\n');

// Kiểm tra localStorage
const token = localStorage.getItem('token');
const user = localStorage.getItem('user');

console.log('📱 LocalStorage Info:');
console.log('Token exists:', !!token);
console.log('Token preview:', token ? token.substring(0, 20) + '...' : 'None');
console.log('User data:', user ? JSON.parse(user) : 'None');

// Kiểm tra API với token hiện tại
if (token) {
  fetch('/api/auth/me', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  .then(response => response.json())
  .then(data => {
    console.log('\n✅ Token validation result:', data);
  })
  .catch(error => {
    console.log('\n❌ Token validation failed:', error);
  });
} else {
  console.log('\n⚠️ No token found - user needs to login');
}

// Test tạo tin tức với token hiện tại
if (token) {
  console.log('\n🧪 Testing news creation...');
  
  const testNews = {
    title: 'Test từ Frontend Console',
    content: 'Đây là test từ browser console',
    imageUrl: 'https://example.com/test.jpg',
    type: 'Tin tức',
    isPublished: true
  };
  
  fetch('/api/news', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(testNews)
  })
  .then(response => {
    console.log('News creation response status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('News creation result:', data);
  })
  .catch(error => {
    console.log('News creation error:', error);
  });
}
