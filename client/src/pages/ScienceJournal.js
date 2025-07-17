import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const ScienceJournal = () => {
  return (
    <div className="science-journal">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Tạp chí KH</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default ScienceJournal;
