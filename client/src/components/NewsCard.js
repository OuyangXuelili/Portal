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
      <a href="#" className="read-more">Xem chi tiết →</a>
    </div>
  );
};

export default NewsCard;