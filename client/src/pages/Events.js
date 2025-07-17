import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import NewsFilters from '../components/NewsFilters';
import NewsCard from '../components/NewsCard';


const dummyData = [
  {
    id: 1,
    image: '/images/ptit-logo.png',
    date: '14/07/2025',
    category: 'Tin Tức',
    title: 'Thông báo về việc đăng ký nguyện vọng xét tuyển đại học chính quy trên hệ thống hỗ trợ...',
  },
  {
    id: 2,
    image: '/images/ptit-logo.png',
    date: '14/07/2025',
    category: 'Tin Tức',
    title: 'Công đoàn Học viện Công nghệ Bưu chính Viễn thông tổ chức hành trình tri ân tại Hà Giang',
  },
  // ... thêm các mục khác theo cùng định dạng
];

const Events = () => {
  return (
    <div className="events">
      <TopBar />
      <PtitHeader />
      <HeroBanner
              backgroundImage="/images/thuvienptit.png"
              title="Sự kiện"
              breadcrumb={<><span className="home-icon">🏠</span> &gt; Tin tức & Sự kiện &gt; Sự kiện</>}
            />
              <main className="main-content">
          <div className="container">
            <div className="news-container">
              <NewsFilters />
              <div className="news-grid">
                {dummyData.map((news) => (
                  <NewsCard
                    key={news.id}
                    image={news.image}
                    title={news.title}
                    category={news.category}
                    date={news.date}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>

      <PtitFooter />
    </div>
  );
};

export default Events;
