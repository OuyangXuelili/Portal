import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const TrainingPortal = () => {
  return (
    <div className="training-portal">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Cổng thông tin đào tạo</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default TrainingPortal;
