import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import './ResearchUnits.css';
const institutes = [
  {
    id: 1,
    name: "Viện Công nghệ Thông tin và Truyền thông - CDIT",
    logo: "/images/cdit.png",
    link: "https://cdit.ptit.edu.vn/",
  },
  {
    id: 2,
    name: "Viện Khoa học Kỹ thuật Bưu điện - RIPT",
    logo: "/images/ript.png",
    link: "https://ript.vn/",
  },
  {
    id: 3,
    name: "Viện Kinh tế Bưu điện - ERIPT",
    logo: "/images/eript.png",
    link: "https://eript.ptit.edu.vn/",
  },
];
const ResearchUnits = () => {
  return (
    <div className="research-units">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Đơn vị nghiên cứu"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Khoa học công nghệ</>} 
      />
      <main className="main-content">
        <div className="container">
          <div className="institute-container">
      {institutes.map((item) => (
        <div className="institute-card" key={item.id}>
          <img src={item.logo} alt={item.name} className="institute-logo" />
          <h3 className="institute-name">{item.name}</h3>
          <a href={item.link} className="institute-button">Tìm hiểu thêm</a>
        </div>
      ))}
    </div>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default ResearchUnits;
