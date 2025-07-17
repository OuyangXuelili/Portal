// Simple test component để debug
import { useState } from 'react';

const TestRegister = () => {
  const [result, setResult] = useState('');

  const testAPI = async () => {
    try {
      setResult('Testing...');
      
      const testData = {
        username: 'testuser' + Date.now(),
        email: 'test' + Date.now() + '@test.com',
        password: 'test123',
        fullName: 'Test User',
        phone: '0123456789',
        role: 'Sinh Viên'
      };

      console.log('Sending:', testData);

      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData)
      });

      const data = await response.json();
      console.log('Response:', data);

      if (response.ok) {
        setResult(`Success: ${JSON.stringify(data, null, 2)}`);
      } else {
        setResult(`Error: ${JSON.stringify(data, null, 2)}`);
      }

    } catch (error) {
      console.error('Error:', error);
      setResult(`Network Error: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={testAPI}>Test Register API</button>
      <pre style={{ marginTop: '20px', background: '#f5f5f5', padding: '10px' }}>
        {result}
      </pre>
    </div>
  );
};

export default TestRegister;
