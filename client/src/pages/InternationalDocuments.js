import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const InternationalDocuments = () => {
  return (
    <div className="international-documents">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Văn bản HTQT</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default InternationalDocuments;
