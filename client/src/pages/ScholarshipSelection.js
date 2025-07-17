import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const ScholarshipSelection = () => {
  return (
    <div className="scholarship-selection">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Học bổng tài năng</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default ScholarshipSelection;
