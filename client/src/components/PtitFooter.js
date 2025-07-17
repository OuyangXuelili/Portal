import React from 'react';
import './PtitFooter.css';
const PtitFooter = () => (
  <footer className="ptit-footer">
    <div className="footer-container">
      <div className="footer-logo-section">
        <div className="footer-logo">
          <img src="/images/ptit-logo.png" alt="PTIT Logo" className="footer-logo-img" />
        </div>
        <div className="footer-title">
          <h3>HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</h3>
          <p>Posts and Telecommunications Institute of Technology</p>
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-column">
          <h4>Liên hệ</h4>
          <div className="contact-item">
            <strong>Số điện thoại liên hệ</strong>
            <p>024 3756 2186</p>
          </div>
          <div className="contact-item">
            <strong>Email</strong>
            <p>ctsv@ptit.edu.vn</p>
          </div>
        </div>

        <div className="footer-column">
          <h4>Địa chỉ</h4>
          <div className="contact-item">
            <strong>Trụ sở chính</strong>
            <p>Số 122 Hoàng Quốc Việt, phường Nghĩa Đô, thành phố Hà Nội.</p>
          </div>
          <div className="contact-item">
            <strong>Cơ sở đào tạo tại Hà Nội</strong>
            <p>Số 96A Trần Phú, phường Hà Đông, thành phố Hà Nội.</p>
          </div>
        </div>

        <div className="footer-column">
          <h4>Cơ sở TP. Hồ Chí Minh</h4>
          <div className="contact-item">
            <strong>Học viện cơ sở tại TP Hồ Chí Minh</strong>
            <p>Số 11 Nguyễn Đình Chiểu, phường Sài Gòn, Thành phố Hồ Chí Minh.</p>
          </div>
          <div className="contact-item">
            <strong>Cơ sở đào tạo tại TP Hồ Chí Minh</strong>
            <p>Số 97 Man Thiện, phường Tăng Nhơn Phú, thành phố Hồ Chí Minh.</p>
          </div>
        </div>
      </div>
        
      <div className="footer-links">
        <div className="links-column">
          <h4>Đường dẫn liên kết</h4>
          <ul>
            <li><span>Bộ Khoa học và Công nghệ</span></li>
            <li><span>Viện Khoa học Kỹ thuật Bưu điện</span></li>
            <li><span>Viện Kinh tế Bưu điện</span></li>
            <li><span>Viện Công nghệ Thông tin và Truyền thông CĐTГ</span></li>
          </ul>
        </div>
        <div className="links-column">
          <ul>
            <li><span>Học viện Cơ sở TP Hồ Chí Minh</span></li>
            <li><span>Trung tâm Đào tạo Bưu chính Viễn thông</span></li>
            <li><span>Trung tâm Đào tạo quốc tế</span></li>
          </ul>
        </div>
        <div className="links-column">
          <ul>
            <li><span>Cổng thông tin Đào tạo</span></li>
            <li><span>Cổng thông tin Khoa học Công nghệ</span></li>
            <li><span>Cổng thông tin Hợp tác quốc tế</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright 2024 Học viện Công nghệ Bưu chính Viễn thông. All rights reserved. Học viện Công nghệ Bưu chính Viễn thông giữ bản quyền nội dung trên website này</p>
      </div>
    </div>
  </footer>
);

export default PtitFooter;