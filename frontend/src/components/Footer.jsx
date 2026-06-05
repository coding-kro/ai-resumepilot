import { Link } from 'react-router-dom';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa6';
import { TbWorld } from 'react-icons/tb';

const Footer = () => {
  const footerLinks = [
    { name: 'Privacy', path: '/privacy' },
    { name: 'Terms', path: '/terms' },
    { name: 'Contact', path: '/contact' },
  ];

  const socialClass =
    'text-white/40 hover:text-white hover:-translate-y-0.5 transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]';

  return (
    <footer className="border-t border-white/6 px-6 md:px-12 py-10 bg-linear-to-t from-white/2 to-transparent">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start">
          <Link
            to="/"
            style={{ fontFamily: "'Syne', sans-serif" }}
            className="font-bold text-lg text-white/80 hover:text-white transition-colors"
          >
            AI ResumePilot
          </Link>

          <p className="text-xs text-white/30 mt-1 text-center md:text-left">
            Build better resumes. Match jobs faster. Prepare smarter.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm">
          {footerLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-white/40 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Social + Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-5">
            {/* Portfolio */}
            <a
              href="https://mohit-krportfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio"
              className={socialClass}
            >
              <TbWorld size={18} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mohit-kumar16"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={socialClass}
            >
              <FaLinkedinIn size={18} />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/coding-kro"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={socialClass}
            >
              <FaGithub size={18} />
            </a>
          </div>

          <div className="text-xs text-white/30 text-center md:text-right">
            © {new Date().getFullYear()} AI ResumePilot
            <br />
            Built by Mohit Kumar
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
