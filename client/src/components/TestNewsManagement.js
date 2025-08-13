import React from 'react';
import NewsManagement from './NewsManagement';

// Component test để kiểm tra NewsManagement hoạt động độc lập
const TestNewsManagement = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Test NewsManagement Component</h1>
      <NewsManagement />
    </div>
  );
};

export default TestNewsManagement;
