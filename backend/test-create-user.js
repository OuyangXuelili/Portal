// Test script để kiểm tra tạo user
const axios = require('axios');

async function testCreateUser() {
  try {
    console.log('Testing create user API...');
    
    // First login as admin to get token
    const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
      email: 'admin@ptit.edu.vn',
      password: 'admin123'
    });

    const token = loginResponse.data.token;
    console.log('Login successful, token:', token.substring(0, 20) + '...');

    // Test create user
    const userData = {
      username: 'testuser' + Date.now(),
      fullName: 'Test User Full Name',
      email: 'testuser' + Date.now() + '@test.com',
      password: 'test123456',
      phone: '0123456789',
      role: 'Sinh Viên'
    };

    console.log('Creating user with data:', userData);

    const createResponse = await axios.post('http://localhost:5001/api/users', userData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('User created successfully:', createResponse.data);

  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    if (error.response?.data) {
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
    }
  }
}

testCreateUser();
