import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import NewsFilters from '../components/NewsFilters';
import { FaMicrochip, FaShieldAlt } from "react-icons/fa";
import MajorGrid from '../components/MajorGrid';
const majors = [
  {
    title: "Trí tuệ nhân tạo vạn vật (AIoT)",
    code: "7520207",
    icon: <FaMicrochip size={36} className="text-red-500" />,
  },
  {
    title: "An toàn thông tin",
    code: "7480202",
    icon: <FaShieldAlt size={36} className="text-red-500" />,
  },
  {
    title: "An toàn thông tin",
    code: "7480202",
    icon: <FaShieldAlt size={36} className="text-red-500" />,
  },
  {
    title: "An toàn thông tin",
    code: "7480202",
    icon: <FaShieldAlt size={36} className="text-red-500" />,
  },
];
const Undergraduate = () => {
  return (
    <div className="undergraduate">
      <TopBar />
      <PtitHeader />

     <HeroBanner
              backgroundImage="/images/thuvienptit.png"
              title="Đại học"
              breadcrumb={<><span className="home-icon">🏠</span> &gt; Chương trình đào tạo &gt; Đại học</>}
            />
        <main className="main-content">
          <div className="container">
            <div className="news-container">
              <NewsFilters />
              <MajorGrid majors={majors}/>
            </div>
          </div>
        </main>

      <PtitFooter />
    </div>
  );
};

export default Undergraduate;
