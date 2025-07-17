// Test script để kiểm tra backend register API
const axios = require('axios');

async function testRegister() {
  try {
    console.log('Testing register API...');
    
    const testData = {
      username: 'testuser' + Date.now(),
      email: 'test' + Date.now() + '@test.com',
      password: 'test123',
      fullName: 'Test User',
      phone: '0123456789',
      role: 'Sinh Viên'
    };

    console.log('Sending data:', testData);

    const response = await axios.post('http://localhost:5001/api/auth/register', testData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('Success response:', response.data);

    // Test login with the same credentials
    console.log('\nTesting login...');
    const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
      email: testData.email,
      password: testData.password
    });

    console.log('Login success:', loginResponse.data);

  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testRegister();
