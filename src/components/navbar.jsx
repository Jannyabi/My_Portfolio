// components/Navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [hoveredLink, setHoveredLink] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set active link based on current path
  useEffect(() => {
    setActiveLink(pathname);
  }, [pathname]);

  // Handle CV download
  const handleDownloadCV = async () => {
    setIsDownloading(true);
    
    try {
      const cvUrl = '/cv/Jannyabi-LTI.pdf';
      const link = document.createElement('a');
      link.href = cvUrl;
      link.download = 'Jannyabi-Gupta-CV.pdf';
      link.target = '_blank';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setTimeout(() => setIsDownloading(false), 2000);
      
    } catch (error) {
      console.error('Download failed:', error);
      setIsDownloading(false);
      window.open('/cv/Jannyabi-LTI.pdf', '_blank');
    }
  };

  // Handle navigation
  const handleNavClick = (href, isMobile = false) => {
    if (isMobile) {
      setIsMobileMenuOpen(false);
    }
    setActiveLink(href);
  };

  // Professional SVG Icons
  const HomeIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );

  const AboutIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const SkillsIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );

  const ProjectsIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  );

  const ContactIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  const DownloadIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );

  const ChevronRightIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  const MenuIcon = ({ className = "w-5 h-5", isOpen = false }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );

  const navItems = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'About', href: '/about', icon: AboutIcon },
    { name: 'Skills', href: '/skills', icon: SkillsIcon },
    { name: 'Projects', href: '/projects', icon: ProjectsIcon },
    { name: 'Contact', href: '/contact', icon: ContactIcon }
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-rose-50/95 backdrop-blur-xl shadow-lg border-b border-rose-100 py-3' 
          : 'bg-rose-50/90 backdrop-blur-lg py-4 border-b border-rose-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            
            {/* Enhanced Professional Logo with Hover Glow */}
            <Link 
              href="/" 
              className="group flex items-center space-x-3"
              onClick={() => setActiveLink('/')}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-rose-400 to-rose-500 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  <span className="text-white font-bold text-sm">JG</span>
                </div>
                {/* Subtle Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-rose-500 rounded-xl opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300 -z-10"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-800 group-hover:text-rose-500 transition-all duration-300 group-hover:translate-x-1">
                  Jannyabi Gupta
                </span>
                <span className="text-xs text-rose-500 font-medium transition-colors duration-300">
                  Web Developer
                </span>
              </div>
            </Link>

            {/* Enhanced Desktop Navigation with Better Hover Effects */}
            <div className="hidden lg:flex items-center space-x-1 bg-white/80 backdrop-blur-lg rounded-2xl px-2 py-1 border border-rose-100 shadow-sm">
              {navItems.map((item, index) => (
                <div key={item.name} className="relative"
                  onMouseEnter={() => setHoveredLink(index)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 relative group ${
                      activeLink === item.href
                        ? 'text-rose-500 bg-rose-50 border border-rose-100 shadow-sm'
                        : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
                    }`}
                  >
                    {/* Enhanced Active Indicator */}
                    {activeLink === item.href && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-rose-500 rounded-full animate-pulse"></div>
                    )}
                    
                    {/* Enhanced Icon with Hover Animation */}
                    <div className={`transition-all duration-300 ${
                      activeLink === item.href ? 'text-rose-500 scale-110' : 'text-gray-500 group-hover:text-rose-500 group-hover:scale-110'
                    }`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    
                    <span className="text-sm font-medium transition-all duration-300 group-hover:font-semibold">
                      {item.name}
                    </span>

                    {/* Subtle Hover Glow */}
                    <div className="absolute inset-0 bg-rose-500 rounded-xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10"></div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Enhanced Download CV Button with Better Hover Effects */}
            <div className="hidden lg:flex items-center">
              <button
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="group relative flex items-center space-x-2 bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
              >
                {/* Enhanced Hover Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                
                {isDownloading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin relative z-10"></div>
                    <span className="text-sm relative z-10">Downloading...</span>
                  </>
                ) : (
                  <>
                    <DownloadIcon className="w-4 h-4 relative z-10 transform group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-sm relative z-10">Download CV</span>
                  </>
                )}

                {/* Enhanced Shadow on Hover */}
                <div className="absolute inset-0 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 group-hover:shadow-xl transition-all duration-300 -z-10"></div>
              </button>
            </div>

            {/* Enhanced Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white border border-rose-100 shadow-sm text-gray-700 hover:text-rose-500 hover:border-rose-200 transition-all duration-300 group relative overflow-hidden"
              aria-label="Toggle menu"
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-rose-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <MenuIcon isOpen={isMobileMenuOpen} className="w-5 h-5 relative z-10 transform group-hover:scale-110 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Menu with Better Animations */}
        <div className={`lg:hidden transition-all duration-500 ease-out overflow-hidden backdrop-blur-lg ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-rose-50/95 border-t border-rose-100 shadow-xl`}>
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col space-y-3">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item.href, true)}
                  className={`flex items-center space-x-3 p-4 rounded-xl font-medium transition-all duration-500 transform hover:scale-105 ${
                    activeLink === item.href
                      ? 'text-rose-500 bg-rose-50 border border-rose-100 shadow-sm'
                      : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
                  } ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`p-2 rounded-lg transition-all duration-300 ${
                    activeLink === item.href ? 'bg-rose-100 text-rose-500' : 'bg-gray-100 text-gray-500 group-hover:bg-rose-100 group-hover:text-rose-500'
                  }`}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="flex-1 font-medium">{item.name}</span>
                  <ChevronRightIcon className="w-4 h-4 text-gray-400 transform group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              ))}
              
              {/* Enhanced Mobile Download CV Button */}
              <button
                onClick={() => {
                  handleDownloadCV();
                  setIsMobileMenuOpen(false);
                }}
                disabled={isDownloading}
                className="flex items-center space-x-3 p-4 rounded-xl font-medium text-white bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 transition-all duration-500 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
              >
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                
                <div className="p-2 rounded-lg bg-white/20">
                  <DownloadIcon className="w-4 h-4" />
                </div>
                <span className="flex-1 font-medium">
                  {isDownloading ? 'Downloading...' : 'Download CV'}
                </span>
                {isDownloading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <DownloadIcon className="w-4 h-4 transform group-hover:scale-110 transition-transform duration-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Add spacing for fixed navbar */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-14' : 'h-16'}`}></div>

      <style jsx global>{`
        /* Smooth scrolling for the entire page */
        html {
          scroll-behavior: smooth;
        }

        /* Enhanced Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #fdf2f8;
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #fb7185, #f43f5e);
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(45deg, #f43f5e, #e11d48);
          transform: scale(1.1);
        }

        /* Enhanced Professional focus styles */
        button:focus-visible,
        a:focus-visible {
          outline: 2px solid #f43f5e;
          outline-offset: 3px;
          border-radius: 12px;
          transition: outline-offset 0.2s ease;
        }

        button:focus-visible,
        a:focus-visible {
          outline-offset: 4px;
        }

        /* Subtle animations for interactive elements */
        @keyframes gentle-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        .animate-gentle-pulse {
          animation: gentle-pulse 2s ease-in-out infinite;
        }

        /* Enhanced hover transitions */
        * {
          transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          transition-duration: 300ms;
        }
      `}</style>
    </>
  );
};

export default Navbar;