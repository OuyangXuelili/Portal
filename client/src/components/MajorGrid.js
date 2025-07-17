import React from 'react';
import './MajorGrid.css';

const MajorGrid = ({ majors = [] }) => {
  if (!majors.length) {
    return (
      <div style={{ textAlign: 'center', color: '#b0b0b0', padding: 40 }}>
        Không có dữ liệu ngành học.
      </div>
    );
  }
  return (
    <div className="major-grid">
      {majors.map((major, idx) => (
        <div className="major-card" key={idx}>
          <div className="major-card-icon">
            {/* icon: có thể là react node hoặc url ảnh */}
            {major.icon
              ? major.icon
              : major.iconUrl && (
                  <img src={major.iconUrl} alt="" style={{ width: 32, height: 32, objectFit: 'contain' }} />
                )
            }
          </div>
          <div className="major-card-title">{major.title}</div>
          <div className="major-card-code">Mã ngành: {major.code}</div>
        </div>
      ))}
    </div>
  );
};

export default MajorGrid;
