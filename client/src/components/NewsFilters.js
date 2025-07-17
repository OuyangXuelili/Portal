import React from 'react';
import './NewsFilters.css';

const NewsFilters = () => {
  return (
    <div className="news-filters">
      <input type="text" placeholder="Nhập thông tin tìm kiếm" />
      <select>
        <option>Sắp xếp theo...</option>
      </select>
      <button>Tìm kiếm</button>
    </div>
  );
};

export default NewsFilters;