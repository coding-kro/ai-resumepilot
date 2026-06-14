import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Account from './pages/Account';
import { useAppData } from './context/AppContext';
import Loading from './components/Loading';
import NotFound from './pages/NotFound';
import PublicRoutes from './components/PublicRoutes';
import ProtectedRoutes from './components/ProtectedRoutes';
import Analyse from './pages/Analyse';
import JobMatcher from './pages/JobMatcher';
import Interview from './pages/Interview';
import BuildResume from './pages/BuildResume';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';

const App = () => {
  const { loading } = useAppData();

  if (loading) {
    return <Loading />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<PublicRoutes />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<ProtectedRoutes />}>
          <Route path="/account" element={<Account />} />
          <Route path="/analyse" element={<Analyse />} />
          <Route path="/job-matcher" element={<JobMatcher />} />
          <Route path="/interviewprep" element={<Interview />} />
          <Route path="/resumebuilder" element={<BuildResume />} />
        </Route>

        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
