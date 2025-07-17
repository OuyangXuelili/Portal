import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './PartnerNetwork.css';
const partners = [
  {
    img: '/images/naver-building.jpg',
    url: 'https://navercorp.vn/',
    name: 'Tập Đoàn Naver',
    description:
      'NAVER là một trong những tập đoàn có nhiều chương trình hợp tác công nghệ phát triển cùng Học viện Công Nghệ Bưu Chính Viễn Thông. Tuy nhiên, chắc hẳn khá nhiều bạn chưa biết rõ về tập đoàn này. Cũng như các chương trình hợp của tập đoàn cùng PTIT. Hãy cùng tìm hiểu về tập đoàn NAVER cũng như các chương trình hợp tác cùng Học viện nhé! NAVER thành lập vào năm 1999, nhà sáng lập kiêm Giám đốc đầu tư (Lee Hae Jin). Tập đoàn tập trung phần lớn nguồn vốn vào CNTT, đặc biệt là Trí tuệ Nhân tạo (AI). Đây là tập đoàn có hơn 20 năm xây dựng và phát triển, tích lũy được kho tài nguyên công nghệ khổng lồ.',
  },
  {
    img: '/images/nokia.jpeg',
    url: 'https://www.nokia.com/',
    name: 'Nokia',
    description:
      'Nokia là một trong những tập đoàn lớn nhất thế giới được thành lập vào năm 1865 tại Espoo, Phần Lan. Mãi cho đến năm 2016 thì HMD Global - một công ty phát triển về điện thoại thông minh và máy tính bảng đã chính thức trở thành chủ nhân của thương hiệu Nokia. Với lịch sử hình thành và phát triển lâu đời của mình, Nokia hiện nay vẫn nhận được sự tín nhiệm và lựa chọn từ khách hàng bởi chất lượng mà mỗi sản phẩm mang lại.',
  },
  {
    img: '/images/microsoft.png',
    url: 'https://www.microsoft.com/',
    name: 'Tập đoàn Microsoft',
    description:
      'Microsoft là tập đoàn đa quốc gia của Mỹ có trụ sở chính tại Redmond, Washington. Doanh nghiệp chuyên phát triển, sản xuất, kinh doanh bản quyền phần mềm và hỗ trợ điện rộng các sản phẩm, dịch vụ liên quan đến máy tính. Người sáng lập của Microsoft là Bill Gates và Paul Allen vào ngày 04/04/1975. Tính theo doanh thu, tập đoàn Microsoft là hãng sản xuất phần mềm lớn nhất thế giới.',
  },
];
const PartnerNetwork = () => {
  return (
    <div className="partner-network">
      <TopBar />
      <PtitHeader />

     <main className="main-content">
        <div className="container">
          
          <h1 className="section-title">Mạng lưới quốc tế</h1>

          {partners.map((partner, index) => (
            <div key={index} className="partner-block">
              <img className="partner-image" src={partner.img} alt={partner.name} />
              <div className="partner-info">
                <a href={partner.url} target="_blank" rel="noopener noreferrer">
                  {partner.url}
                </a>
                <h2>{partner.name}</h2>
                <p>{partner.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default PartnerNetwork;
