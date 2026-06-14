import { useState, useEffect } from 'react';
import { useAppData } from '../context/AppContext';
import { Link, NavLink } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuth, user } = useAppData();

  const navLinks = [
    { name: 'Analyse', path: '/analyse' },
    { name: 'JobMatcher', path: '/job-matcher' },
    { name: 'ResumeBuilder', path: '/resumebuilder' },
    { name: 'InterviewPrep', path: '/interviewprep' },
  ];

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? 'text-white font-medium'
      : 'text-white/50 hover:text-white transition-colors';

  return (
    <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-white/6 bg-[#0b0b14]/80 backdrop-blur-xl">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-indigo-500 to-emerald-400 flex justify-center items-center shadow-lg shadow-indigo-500/30 text-lg">
          <img src="/AI.png" alt="AI Logo" className="w-6" />
        </div>

        <span
          className="font-bold text-lg tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          AI <span className="text-gradient">ResumePilot</span>
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8 text-sm">
        {navLinks.map((link) => (
          <NavLink key={link.path} to={link.path} className={navLinkClasses}>
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Desktop Auth */}
      <div className="hidden md:flex items-center gap-3">
        {isAuth ? (
          <Link
            to="/account"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img
              src={user?.user?.image || '/user.png'}
              alt="User Avatar"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-white/10"
            />

            <span className="text-sm text-white/70">
              {user?.user?.name?.split(' ')[0] || 'User'}
            </span>
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2"
            >
              Sign in
            </Link>

            <Link
              to="/login"
              className="btn-primary text-sm px-5 py-2 rounded-lg"
            >
              Get Started Free
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className="md:hidden text-white/60 hover:text-white"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full inset-x-0 bg-[#080b14]/95 backdrop-blur-xl border-b border-white/6 flex flex-col gap-4 px-6 py-6 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={navLinkClasses}
            >
              {link.name}
            </NavLink>
          ))}

          {isAuth ? (
            <Link
              to="/account"
              onClick={closeMenu}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img
                src={user?.user?.image || '/user.png'}
                alt="User image"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-white/10"
              />

              <span className="text-sm text-white/70">
                {user?.user?.name?.split(' ')[0] || 'User'}
              </span>
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                onClick={closeMenu}
                className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2"
              >
                Sign in
              </Link>

              <Link
                to="/login"
                onClick={closeMenu}
                className="btn-primary text-sm px-5 py-2 rounded-lg text-center"
              >
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
