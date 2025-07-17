import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AdminDashboard from './pages/AdminDashboard';
import Infrastructure from './pages/Infrastructure';
import LoginPage from './pages/Login';
import OrganizationalStructure from './pages/OrganizationalStructure';
import PublicHomePage from './pages/PublicHomePage';
import Register from './pages/Register';
import TestPage from './pages/TestPage';
import UniversityOverview from './pages/UniversityOverview';
import News from './pages/News';
import Events from './pages/Events';
import Announcements from './pages/Announcements';
import Undergraduate from './pages/Undergraduate';
import Postgraduate from './pages/Postgraduate';
import InternationalTraining from './pages/InternationalTraining';
import DistanceLearning from './pages/DistanceLearning';
import PartTime from './pages/PartTime';
import ShortCourse from './pages/ShortCourse';
import DegreeLookup from './pages/DegreeLookup';
import TrainingPortal from './pages/TrainingPortal';
import AdmissionUndergraduate from './pages/AdmissionUndergraduate';
import AdmissionPostgraduate from './pages/AdmissionPostgraduate';
import AdmissionOther from './pages/AdmissionOther';
import AdmissionPortal from './pages/AdmissionPortal';
import ScholarshipSelection from './pages/ScholarshipSelection';
import ScienceNews from './pages/ScienceNews';
import ScienceActivities from './pages/ScienceActivities';
import ScienceJournal from './pages/ScienceJournal';
import ResearchUnits from './pages/ResearchUnits';
import ScienceDocuments from './pages/ScienceDocuments';
import SciencePortal from './pages/SciencePortal';
import InternationalProjects from './pages/InternationalProjects';
import PartnerNetwork from './pages/PartnerNetwork';
import ScholarshipExchange from './pages/ScholarshipExchange';
import InternationalDocuments from './pages/InternationalDocuments';
import InternationalPortal from './pages/InternationalPortal';
import StudentActivities from './pages/StudentActivities';
import StudentScholarships from './pages/StudentScholarships';
import StudentSupport from './pages/StudentSupport';
import StudentServices from './pages/StudentServices';
import YouthUnion from './pages/YouthUnion';
import StudentClubs from './pages/StudentClubs';
import StudentFAQ from './pages/StudentFAQ';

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
            <Route path="/events" element={<Events />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/undergraduate" element={<Undergraduate />} />
            <Route path="/postgraduate" element={<Postgraduate />} />
            <Route path="/internationaltraining" element={<InternationalTraining />} />
            <Route path="/distancelearning" element={<DistanceLearning />} />
            <Route path="/parttime" element={<PartTime />} />
            <Route path="/shortcourse" element={<ShortCourse />} />
            <Route path="/degreelookup" element={<DegreeLookup />} />
            <Route path="/trainingportal" element={<TrainingPortal />} />
            <Route path="/admissionundergraduate" element={<AdmissionUndergraduate />} />
            <Route path="/admissionpostgraduate" element={<AdmissionPostgraduate />} />
            <Route path="/admissionother" element={<AdmissionOther />} />
            <Route path="/admissionportal" element={<AdmissionPortal />} />
            <Route path="/scholarshipselection" element={<ScholarshipSelection />} />
            <Route path="/sciencenews" element={<ScienceNews />} />
            <Route path="/scienceactivities" element={<ScienceActivities />} />
            <Route path="/sciencejournal" element={<ScienceJournal />} />
            <Route path="/researchunits" element={<ResearchUnits />} />
            <Route path="/sciencedocuments" element={<ScienceDocuments />} />
            <Route path="/scienceportal" element={<SciencePortal />} />
            <Route path="/internationalprojects" element={<InternationalProjects />} />
            <Route path="/partnernetwork" element={<PartnerNetwork />} />
            <Route path="/scholarshipexchange" element={<ScholarshipExchange />} />
            <Route path="/internationaldocuments" element={<InternationalDocuments />} />
            <Route path="/internationalportal" element={<InternationalPortal />} />
            <Route path="/studentactivities" element={<StudentActivities />} />
            <Route path="/studentscholarships" element={<StudentScholarships />} />
            <Route path="/studentsupport" element={<StudentSupport />} />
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
