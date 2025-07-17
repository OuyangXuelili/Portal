import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const StudentClubs = () => {
  return (
    <div className="student-clubs">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>CLB sinh viên</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default StudentClubs;
