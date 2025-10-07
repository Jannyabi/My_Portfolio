"use client";
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Enhanced hover effect tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Professional SVG Icons
  const RocketIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );

  const BriefcaseIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  const ToolsIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const StarIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );

  const ArrowRightIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );

  // Professional social media links
  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/feed/',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      gradient: "from-rose-300 to-rose-400",
      bgHover: "hover:bg-rose-300/20"
    },
    {
      name: 'GitHub',
      href: 'https://github.com/Jannyabi',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      gradient: "from-rose-300 to-rose-400",
      bgHover: "hover:bg-rose-300/20"
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com/one_eight_06',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      gradient: "from-rose-300 to-rose-400",
      bgHover: "hover:bg-rose-300/20"
    }
  ];

  // Professional Stats data
  const stats = [
    { 
      number: '3', 
      label: 'Months Experience', 
      suffix: '+', 
      gradient: 'from-rose-300 to-rose-400',
      icon: RocketIcon,
      description: 'Professional development experience'
    },
    { 
      number: '5', 
      label: 'Projects Completed', 
      suffix: '+', 
      gradient: 'from-rose-300 to-rose-400',
      icon: BriefcaseIcon,
      description: 'Successful project deliveries'
    },
    { 
      number: '4', 
      label: 'Technologies', 
      suffix: '+', 
      gradient: 'from-rose-300 to-rose-400',
      icon: ToolsIcon,
      description: 'Modern tech stack mastery'
    },
    { 
      number: '100', 
      label: 'Client Satisfaction', 
      suffix: '%', 
      gradient: 'from-rose-300 to-rose-400',
      icon: StarIcon,
      description: 'Happy clients served'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <Navbar/>
      <Head>
        <title>Jannyabi Gupta - Professional Web Developer</title>
        <meta name="description" content="Professional Web Developer specializing in modern web technologies and innovative digital solutions" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Enhanced Background with Rose Theme */}
      <div className="min-h-screen bg-rose-50 text-gray-800 overflow-hidden relative">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Main gradient orbs */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-r from-rose-200/30 to-pink-200/30 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-r from-rose-300/20 to-purple-200/20 rounded-full blur-3xl animate-float-slower"></div>
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-r from-rose-100/40 to-pink-100/40 rounded-full blur-3xl animate-pulse-slow"></div>
          
          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(251,113,133,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,113,133,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
          
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-50/50 via-pink-50/30 to-rose-50/30"></div>
        </div>

        {/* Mouse follower glow */}
        <div 
          className="pointer-events-none fixed inset-0 z-30 transition-transform duration-100"
          style={{
            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(251, 113, 133, 0.1), transparent 80%)`
          }}
        />

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-16 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Content - Enhanced */}
              <div className={`space-y-8 relative z-10 transition-all duration-1000 ${isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-20'}`}>
                {/* Professional Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-white backdrop-blur-md border border-rose-200 hover:border-rose-300 transition-all duration-300 group shadow-lg">
                  <span className="w-2 h-2 bg-rose-400 rounded-full mr-2 animate-pulse group-hover:bg-rose-500 transition-colors"></span>
                  <span className="text-rose-500 text-sm font-medium group-hover:text-rose-600 transition-colors">Available for new projects</span>
                </div>

                {/* Professional Headings */}
                <div className="space-y-6">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                    <span className="block text-gray-800 hover:text-transparent hover:bg-gradient-to-r hover:from-rose-400 hover:via-purple-500 hover:to-rose-400 hover:bg-clip-text transition-all duration-500 cursor-default">
                      Jannyabi Gupta
                    </span>
                    <span className="block text-xl sm:text-2xl lg:text-3xl text-purple-500 font-semibold mt-4 hover:text-purple-600 transition-colors duration-300 cursor-default">
                      Web Developer
                    </span>
                  </h1>

                  <p className="text-lg text-gray-700 max-w-xl leading-relaxed hover:text-gray-800 transition-colors duration-300 cursor-default">
                    I create professional digital solutions using cutting-edge technologies. 
                    Focused on delivering clean, efficient code and exceptional user experiences.
                  </p>
                </div>

                {/* Enhanced CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact">
                    <button className="group relative bg-rose-300 hover:bg-rose-400 px-8 py-4 rounded-xl font-semibold text-white shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 hover:shadow-3xl overflow-hidden">
                      <span className="relative z-10 flex items-center justify-center space-x-2">
                        <span>Get In Touch</span>
                        <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                      <div className="absolute inset-0 bg-rose-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </button>
                  </Link>
                  
                  <Link href="/projects">
                    <button className="group relative border border-rose-300 text-rose-500 hover:border-rose-400 hover:text-rose-600 px-8 py-4 rounded-xl font-semibold transition-all duration-500 transform hover:-translate-y-1 backdrop-blur-sm hover:bg-white overflow-hidden">
                      <span className="relative z-10">View My Work</span>
                      <div className="absolute inset-0 bg-rose-50 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </button>
                  </Link>
                </div>

                {/* Enhanced Social Links */}
                <div className="flex space-x-3 pt-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative p-3 rounded-xl bg-white border border-rose-200 backdrop-blur-md transition-all duration-500 transform hover:-translate-y-1 hover:scale-110 ${social.bgHover} overflow-hidden shadow-lg`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <div className="relative z-10 text-rose-500">
                        {social.icon}
                      </div>
                      <div className={`absolute inset-0 bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Content - Enhanced Stats Grid */}
              <div className={`grid grid-cols-2 gap-6 relative z-10 ${isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-20'}`}>
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white backdrop-blur-md rounded-2xl p-6 border border-rose-200 hover:border-rose-300 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl overflow-hidden shadow-lg"
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                    onMouseEnter={() => setHoveredStat(index)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div className="relative z-10 space-y-4">
                      {/* Icon with enhanced hover */}
                      <div className={`p-3 rounded-xl bg-rose-300 w-14 h-14 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      {/* Number with gradient text */}
                      <div className={`text-2xl font-bold text-rose-500 group-hover:scale-105 transition-transform duration-300`}>
                        {stat.number}<span className="text-gray-600">{stat.suffix}</span>
                      </div>
                      
                      {/* Label */}
                      <div className="text-gray-700 text-sm font-medium group-hover:text-gray-800 transition-colors duration-300">
                        {stat.label}
                      </div>
                      
                      {/* Hidden description */}
                      <div className="text-gray-600 text-xs opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                        {stat.description}
                      </div>
                    </div>
                    
                    {/* Animated background gradient */}
                    <div className={`absolute inset-0 bg-rose-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-rose-100/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
              <div className="animate-bounce-slow">
                <div className="flex flex-col items-center space-y-3 group cursor-pointer">
                  <span className="text-rose-500 text-sm font-medium bg-white backdrop-blur-sm px-4 py-2 rounded-full border border-rose-200 group-hover:border-rose-300 group-hover:bg-rose-50 transition-all duration-300 shadow-lg">
                    Explore More
                  </span>
                  <div className="w-8 h-12 border border-rose-300 rounded-full flex justify-center backdrop-blur-sm group-hover:border-rose-400 transition-colors duration-300 bg-white">
                    <div className="w-1 h-3 bg-rose-400 rounded-full mt-3 animate-pulse group-hover:bg-rose-500 transition-colors duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Enhanced Custom Styles */}
      <style jsx global>{`
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float-slow {
          0%, 100% { 
            transform: translate(0, 0) scale(1) rotate(0deg); 
          }
          33% { 
            transform: translate(30px, -30px) scale(1.05) rotate(120deg); 
          }
          66% { 
            transform: translate(-20px, 20px) scale(0.95) rotate(240deg); 
          }
        }

        @keyframes float-slower {
          0%, 100% { 
            transform: translate(0, 0) scale(1) rotate(0deg); 
          }
          33% { 
            transform: translate(-40px, 40px) scale(1.03) rotate(-120deg); 
          }
          66% { 
            transform: translate(30px, -30px) scale(0.97) rotate(-240deg); 
          }
        }

        @keyframes pulse-slow {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(1);
          }
          50% { 
            opacity: 0.5; 
            transform: scale(1.1);
          }
        }

        @keyframes bounce-slow {
          0%, 100% { 
            transform: translateY(0); 
          }
          50% { 
            transform: translateY(-8px); 
          }
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        .animate-float-slow { 
          animation: float-slow 25s ease-in-out infinite; 
        }

        .animate-float-slower { 
          animation: float-slower 30s ease-in-out infinite; 
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .hover\:shadow-3xl:hover {
          box-shadow: 0 25px 50px -12px rgba(251, 113, 133, 0.3);
        }
      `}</style>
      <Footer/>
    </>
  );
}