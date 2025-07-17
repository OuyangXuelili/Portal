import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './InternationalProjects.css';
const projects = [
  {
    id: 1,
    date: '03/11/2023',
    image: '/images/hoptac1.png',
    title: 'Nhằm đẩy mạnh quan hệ hợp tác giữa các trường đại học và doanh nghiệp, cùng cố nguồn nhân tài đáp ứng…',
  },
  {
    id: 2,
    date: '03/11/2023',
    image: '/images/hoptac2.png',
    title: 'Theo thoả thuận ký kết, hai bên sẽ triển khai các nội dung hợp tác trong Tổ chức các khoá học cho sinh…',
  },
  {
    id: 3,
    date: '03/11/2023',
    image: '/images/motive.png',
    title: 'Tiêu đề dự án: Giám sát xu hướng tìm việc làm của sinh viên tốt nghiệp ở Việt Nam – MOTIVE Thời lượng:…',
  },
];
const InternationalProjects = () => {
  return (
    <div className="international-projects">
      <TopBar />
      <PtitHeader />

      <main className="main-content">
        <div className="container">
          <h1 className="section-title">Chương trình - Dự án</h1>
          <div className="project-grid">
            {projects.map((project) => (
              <div className="project-card" key={project.id}>
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-date">{project.date}</div>
                </div>
                <p className="project-title">{project.title}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default InternationalProjects;
