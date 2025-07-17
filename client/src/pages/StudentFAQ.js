import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const StudentFAQ = () => {
  return (
    <div className="student-f-a-q">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Câu hỏi SV</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default StudentFAQ;
