import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import AdminDashboard from './pages/AdminDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import PostJob from './pages/PostJob';
import Profile from './pages/Profile';
import About from './pages/About';
import Contact from './pages/Contact';
import Companies from './pages/Companies';
import Terms from './pages/Terms';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

// Wrapper component to handle Navbar/Footer visibility and Layout
const Layout = ({ children }) => {
  const location = useLocation();
  const { role } = useSelector(state => state.auth);
  const hideNavFooter = [
    '/login', 
    '/signup',
    '/admin/login', 
    '/admin/register'
  ].includes(location.pathname) || 
  location.pathname.startsWith('/admin/dashboard') || 
  (role === 'employer' && (location.pathname.startsWith('/employer/dashboard') || location.pathname === '/profile' || location.pathname === '/post-job'));
  
  return (
    <div className="flex flex-col min-h-screen">
      {!hideNavFooter && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!hideNavFooter && <Footer />}
    </div>
  );
};

function App() {
  const { role } = useSelector(state => state.auth);

  return (
    <Router>
      <ScrollToTop />
      <Toaster position="top-center" />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          
          {/* Seeker/Employer Routes */}
          <Route element={<ProtectedRoute allowedRoles={['seeker', 'employer']} />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Employer Routes */}
          <Route element={<ProtectedRoute allowedRoles={['employer']} />}>
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/post-job" element={<PostJob />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;