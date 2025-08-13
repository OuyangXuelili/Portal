// src/components/PtitHeader.js
import MainNav from './MainNav';
import './PtitHeader.css';

const PtitHeader = () => {
  return (
    <header className="white-header">
      <div className="header-container">
        <div className="header-left">
          <div className='logo-group'>
            <img src="/images/ptit-logo.png" alt="PTIT Logo" className="ptit-logo" />
            <div className="logo-text">
              <h1>HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</h1>
              <p>Posts and Telecommunications Institute of Technology</p>
            </div>
          </div>
          <div className="header-right">
            <MainNav />
          </div>
        </div>
      </div>
    </header>
  );
};

export default PtitHeader;
