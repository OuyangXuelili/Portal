import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const DegreeLookup = () => {
  return (
    <div className="degree-lookup">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Tra cứu văn bằng</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default DegreeLookup;
