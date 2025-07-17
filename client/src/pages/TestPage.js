
import TestRegister from '../components/TestRegister';

const TestPage = () => {
  return (
    <div style={{
      background: 'red',
      color: 'white',
      padding: '20px',
      fontSize: '24px',
      textAlign: 'center'
    }}>
      <h1>TEST PAGE - NẾU THẤY TEXT NÀY THÌ REACT HOẠT ĐỘNG</h1>
      <p>Nếu bạn thấy trang này thì:</p>
      <ul style={{textAlign: 'left', maxWidth: '600px', margin: '0 auto'}}>
        <li>✅ React đang chạy</li>
        <li>✅ Routing hoạt động</li>
        <li>✅ Build thành công</li>
      </ul>
      <p>Vấn đề có thể ở PublicHomePage component</p>
      
      <div style={{ background: 'white', color: 'black', margin: '20px 0', borderRadius: '8px' }}>
        <TestRegister />
      </div>
    </div>
  );
};

export default TestPage;
