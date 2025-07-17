import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const SciencePortal = () => {
  return (
    <div className="science-portal">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Cổng KH&CN</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default SciencePortal;
