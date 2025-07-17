import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';

const StudentServices = () => {
  return (
    <div className="student-services">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1>Dịch vụ SV</h1>
          <p>Nội dung đang được cập nhật...</p>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default StudentServices;
