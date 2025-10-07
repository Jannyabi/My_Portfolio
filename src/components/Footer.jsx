import React from 'react';

// Simplified Icon component for the social links (using Lucide-style SVGs)
const Icon = ({ path, title }) => (
  <svg 
    className="w-6 h-6" 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <title>{title}</title>
    {path}
  </svg>
);

const LinkedInIcon = () => (
    <Icon 
        title="LinkedIn" 
        path={
            <>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
            </>
        } 
    />
);

const GitHubIcon = () => (
    <Icon 
        title="GitHub" 
        path={
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.38-1-3.4.24-.46.47-.9.5-1.5 0 0 2-3 0-4.5h.5c-1.5-1-3-2-4.5-2h-1c-1.5 0-3 1-4.5 2h-1c-2 1.5-0.5 4.5 0 4.5.24.6.47 1.04.5 1.5-.73 1.02-1.08 2.15-1 3.4 0 3.5 3 5.5 6 5.5-1.2.33-1.4.67-1.4 1v3"></path>
        } 
    />
);

const TwitterIcon = () => (
    <Icon 
        title="Twitter" 
        path={
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2-1-.2-2 1-2 2 .5.1.8.2 1.3.2-3.8-1.4-6-4-6-8 0-1.8.6-3.5 1.7-5-.3 0-.6 0-1-.2 1.4 4 5 7 9 7 .8-1.4 1.2-3.4 1.2-5.4 0-4.4-3.6-8-8-8z"></path>
        } 
    />
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    // Updated: White background, subtle top border and shadow, dark text
    <footer className="bg-gradient-to-r from-[#FFD6DC] via-[#FFE6EB] to-[#FFF6F8] text-gray-800 py-12 shadow-inner">

      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12">
          
          {/* Brand/Bio Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Jannyabi Gupta</h3>
            <p className="text-gray-600 mb-6 max-w-md text-sm md:text-base leading-relaxed">
              Creative Web Developer crafting immersive digital experiences using modern technologies. 
              Passionate about innovative design, clean code, and transforming ideas into reality.
            </p>
            <div className="flex space-x-6">
              {/* Social Media Icons */}
              <a 
                href="#" 
                className="text-gray-500 hover:text-indigo-600 transition-colors duration-200 ease-in-out"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a 
                href="#" 
                className="text-gray-500 hover:text-indigo-600 transition-colors duration-200 ease-in-out"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
              <a 
                href="#" 
                className="text-gray-500 hover:text-indigo-600 transition-colors duration-200 ease-in-out"
                aria-label="Twitter"
              >
                <TwitterIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-4 md:mt-0">
            <h4 className="text-lg font-semibold mb-4 text-gray-900">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-600 hover:text-indigo-600 transition-colors text-base">Home</a></li>
              <li><a href="#about" className="text-gray-600 hover:text-indigo-600 transition-colors text-base">About</a></li>
              <li><a href="#skills" className="text-gray-600 hover:text-indigo-600 transition-colors text-base">Skills</a></li>
              <li><a href="#projects" className="text-gray-600 hover:text-indigo-600 transition-colors text-base">Projects</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-indigo-600 transition-colors text-base">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="mt-4 md:mt-0">
            <h4 className="text-lg font-semibold mb-4 text-gray-900">Get In Touch</h4>
            <div className="space-y-3 text-gray-600">
              <p className="text-base">Ready for new projects & collaborations.</p>
              
              {/* Email Link */}
              <a 
                href="mailto:hello@jannyabi.com" 
                className="block hover:text-indigo-600 transition-colors font-medium break-words"
              >
                hello@jannyabi.com
              </a>
              
              {/* CV Link */}
              <a 
                href="#" 
                className="inline-flex items-center mt-4 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors group"
              >
                Download CV 
                <svg 
                    className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-indigo-600">3+</div>
            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Months Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-indigo-600">4+</div>
            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Technologies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-indigo-600">5+</div>
            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-indigo-600">100%</div>
            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Client Satisfaction</div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Jannyabi Gupta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
