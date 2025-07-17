import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const ShortCourse = () => {
  return (
    <div className="short-course">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Đào tạo bồi dưỡng</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default ShortCourse;
