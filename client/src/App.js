import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import AdminDashboard from './pages/AdminDashboard';
import AdmissionOther from './pages/AdmissionOther';
import AdmissionPortal from './pages/AdmissionPortal';
import AdmissionPostgraduate from './pages/AdmissionPostgraduate';
import AdmissionUndergraduate from './pages/AdmissionUndergraduate';
import Announcements from './pages/Announcements';
import DegreeLookup from './pages/DegreeLookup';
import DistanceLearning from './pages/DistanceLearning';
import Events from './pages/Events';
import Infrastructure from './pages/Infrastructure';
import InternationalDocuments from './pages/InternationalDocuments';
import InternationalPortal from './pages/InternationalPortal';
import InternationalProjects from './pages/InternationalProjects';
import InternationalTraining from './pages/InternationalTraining';
import LoginPage from './pages/Login';
import News from './pages/News';
import NewsDetailPage from './pages/NewsDetailPage';
import OrganizationalStructure from './pages/OrganizationalStructure';
import PartnerNetwork from './pages/PartnerNetwork';
import PartTime from './pages/PartTime';
import Postgraduate from './pages/Postgraduate';
import PublicHomePage from './pages/PublicHomePage';
import Register from './pages/Register';
import ResearchUnits from './pages/ResearchUnits';
import ScholarshipExchange from './pages/ScholarshipExchange';
import ScholarshipSelection from './pages/ScholarshipSelection';
import ScienceActivities from './pages/ScienceActivities';
import ScienceDocuments from './pages/ScienceDocuments';
import ScienceJournal from './pages/ScienceJournal';
import ScienceNews from './pages/ScienceNews';
import SciencePortal from './pages/SciencePortal';
import ShortCourse from './pages/ShortCourse';
import StudentActivities from './pages/StudentActivities';
import StudentClubs from './pages/StudentClubs';
import StudentFAQ from './pages/StudentFAQ';
import StudentScholarships from './pages/StudentScholarships';
import StudentServices from './pages/StudentServices';
import StudentSupport from './pages/StudentSupport';
import TestPage from './pages/TestPage';
import TrainingPortal from './pages/TrainingPortal';
import Undergraduate from './pages/Undergraduate';
import UniversityOverview from './pages/UniversityOverview';
import YouthUnion from './pages/YouthUnion';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/admin" replace />;
  }
  
  return children;
};

// Public Route Component (for login page only)
const PublicLoginRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }
  
  if (user) {
    return <Navigate to="/admin" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Routes>
            {/* Test Page for Debug */}
            <Route path="/test" element={<TestPage />} />
            
            {/* Public Home Page */}
            <Route path="/" element={<PublicHomePage />} />
            
            {/* University Overview Page */}
            <Route path="/university-overview" element={<UniversityOverview />} />
            
            {/* Organizational Structure Page */}
            <Route path="/organizational-structure" element={<OrganizationalStructure />} />
            
            {/* Infrastructure Page */}
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/news" element={<News />} />
            <Route path="/tin-tuc/:id" element={<NewsDetailPage />} />
            <Route path="/events" element={<Events />} />
            <Route path="/su-kien/:id" element={<NewsDetailPage />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/thong-bao/:id" element={<NewsDetailPage />} />
            <Route path="/undergraduate" element={<Undergraduate />} />
            <Route path="/postgraduate" element={<Postgraduate />} />
            <Route path="/internationaltraining" element={<InternationalTraining />} />
            <Route path="/distancelearning" element={<DistanceLearning />} />
            <Route path="/parttime" element={<PartTime />} />
            <Route path="/shortcourse" element={<ShortCourse />} />
            <Route path="/degreelookup" element={<DegreeLookup />} />
            <Route path="/trainingportal" element={<TrainingPortal />} />
            <Route path="/admissionundergraduate" element={<AdmissionUndergraduate />} />
            <Route path="/tuyen-sinh/:id" element={<NewsDetailPage />} />
            <Route path="/admissionpostgraduate" element={<AdmissionPostgraduate />} />
            <Route path="/tuyen-sinh-sau-dai-hoc/:id" element={<NewsDetailPage />} />
            <Route path="/admissionother" element={<AdmissionOther />} />
            <Route path="/tuyen-sinh-khac/:id" element={<NewsDetailPage />} />
            <Route path="/admissionportal" element={<AdmissionPortal />} />
            <Route path="/scholarshipselection" element={<ScholarshipSelection />} />
            <Route path="/sciencenews" element={<ScienceNews />} />
            <Route path="/tin-tuc-khoa-hoc-cong-nghe/:id" element={<NewsDetailPage />} />
            <Route path="/scienceactivities" element={<ScienceActivities />} />
            <Route path="/hoat-dong-khoa-hoc-cong-nghe/:id" element={<NewsDetailPage />} />
            <Route path="/sciencejournal" element={<ScienceJournal />} />
            <Route path="/researchunits" element={<ResearchUnits />} />
            <Route path="/sciencedocuments" element={<ScienceDocuments />} />
            <Route path="/scienceportal" element={<SciencePortal />} />
            <Route path="/internationalprojects" element={<InternationalProjects />} />
            <Route path="/chuong-trinh-du-an/:id" element={<NewsDetailPage />} />
            <Route path="/partnernetwork" element={<PartnerNetwork />} />
            <Route path="/scholarshipexchange" element={<ScholarshipExchange />} />
            <Route path="/trao-doi-hoc-bong/:id" element={<NewsDetailPage />} />
            <Route path="/internationaldocuments" element={<InternationalDocuments />} />
            <Route path="/internationalportal" element={<InternationalPortal />} />
            <Route path="/studentactivities" element={<StudentActivities />} />
            <Route path="/hoat-dong-sinh-vien/:id" element={<NewsDetailPage />} />
            <Route path="/studentscholarships" element={<StudentScholarships />} />
            <Route path="/hoc-bong/:id" element={<NewsDetailPage />} />
            <Route path="/studentsupport" element={<StudentSupport />} />
            <Route path="/ho-tro-sinh-vien/:id" element={<NewsDetailPage />} />
            <Route path="/studentservices" element={<StudentServices />} />
            <Route path="/youthunion" element={<YouthUnion />} />
            <Route path="/studentclubs" element={<StudentClubs />} />
            <Route path="/studentfaq" element={<StudentFAQ />} />

            
            
            {/* Login Page */}
            <Route path="/login" element={
              <PublicLoginRoute>
                <LoginPage />
              </PublicLoginRoute>
            } />
            
            {/* Register Page */}
            <Route path="/register" element={
              <PublicLoginRoute>
                <Register />
              </PublicLoginRoute>
            } />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Navigate to="/admin" replace />
              </ProtectedRoute>
            } />
            
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Fallback for unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
