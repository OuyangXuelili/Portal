import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const YouthUnion = () => {
  return (
    <div className="youth-union">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Đoàn thanh niên</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default YouthUnion;
