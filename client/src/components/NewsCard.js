import React from 'react';
import './NewsCard.css';

const NewsCard = ({ image, title, category, date }) => {
  return (
    <div className="news-card">
      <img src={image} alt={title} />
      <div className="news-meta">
        <span className="category">📌 {category}</span>
        <span className="date">📅 {date}</span>
      </div>
      <h3 className="title">{title}</h3>
      <button className="read-more" onClick={() => { /* TODO: Xử lý khi click */ }} style={{background:'none',border:'none',color:'#b30000',cursor:'pointer',padding:0}}>Xem chi tiết →</button>
    </div>
  );
};

export default NewsCard;