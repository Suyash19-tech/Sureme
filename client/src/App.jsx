import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import Login from './pages/Login.jsx';
import Preview from './pages/Preview.jsx';
import ResumePreviewPage from './pages/ResumePreviewPage.jsx';
import ResumeBuilder from './pages/ResumeBuilder.jsx';
import Signup from './pages/Signup.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import MyResumes from './pages/MyResumes.jsx';
import Templates from './pages/Templates.jsx';
import Analytics from './pages/Analytics.jsx';
import Settings from './pages/Settings.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-slate-50 font-body text-slate-900">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/app" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="resumes" element={<MyResumes />} />
              <Route path="templates" element={<Templates />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="builder/:resumeId" element={<ResumeBuilder />} />
            <Route path="view/:resumeId" element={<Preview />} />
            <Route path="preview/:resumeId" element={<ResumePreviewPage />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
