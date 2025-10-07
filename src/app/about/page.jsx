'use client';
import Navbar from '../../components/navbar';
import { useEffect, useRef, useState } from 'react';
import Footer from '../../components/Footer';
import { 
  FaPalette, 
  FaBolt, 
  FaMobileAlt, 
  FaTools,
  FaRocket,
  FaChartLine,
  FaWrench,
  FaStar,
  FaCode,
  FaGlobe,
  FaDatabase,
  FaReact,
  FaLaptopCode,
  FaLayerGroup,
  FaShieldAlt,
  FaMagic,
  FaWaveSquare
} from 'react-icons/fa';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    { 
      name: 'HTML & CSS', 
      level: 90, 
      color: 'from-[#2563eb] to-[#1d4ed8]', 
      glow: 'rgba(37, 99, 235, 0.3)',
      icon: <FaLayerGroup className="text-white text-xl" />,
      description: 'Modern responsive design',
      projects: 12
    },
    { 
      name: 'React JS', 
      level: 85, 
      color: 'from-[#059669] to-[#047857]', 
      glow: 'rgba(5, 150, 105, 0.3)',
      icon: <FaReact className="text-white text-xl" />,
      description: 'Component-based architecture',
      projects: 8
    },
    { 
      name: 'JavaScript', 
      level: 80, 
      color: 'from-[#dc2626] to-[#b91c1c]', 
      glow: 'rgba(220, 38, 38, 0.3)',
      icon: <FaCode className="text-white text-xl" />,
      description: 'Interactive web experiences',
      projects: 15
    },
    { 
      name: 'Next JS', 
      level: 90, 
      color: 'from-[#7c3aed] to-[#6d28d9]', 
      glow: 'rgba(124, 58, 237, 0.3)',
      icon: <FaGlobe className="text-white text-xl" />,
      description: 'Full-stack capabilities',
      projects: 6
    }
  ];

  const stats = [
    { 
      number: '15+', 
      label: 'Projects Completed', 
      icon: <FaChartLine className="text-white text-lg" />,
      color: 'from-[#2563eb] to-[#1d4ed8]',
      delay: 100 
    },
    { 
      number: '6', 
      label: 'Months Experience', 
      icon: <FaRocket className="text-white text-lg" />,
      color: 'from-[#059669] to-[#047857]',
      delay: 200 
    },
    { 
      number: '8+', 
      label: 'Technologies', 
      icon: <FaTools className="text-white text-lg" />,
      color: 'from-[#dc2626] to-[#b91c1c]',
      delay: 300 
    },
    { 
      number: '100%', 
      label: 'Satisfaction', 
      icon: <FaStar className="text-white text-lg" />,
      color: 'from-[#7c3aed] to-[#6d28d9]',
      delay: 400 
    }
  ];

  const features = [
    { 
      icon: <FaPalette className="text-white text-lg" />, 
      text: 'UI/UX Design', 
      color: 'from-[#2563eb] to-[#1d4ed8]',
      hoverText: 'Creative Visual Solutions',
      particles: 3
    },
    { 
      icon: <FaBolt className="text-white text-lg" />, 
      text: 'Fast Performance', 
      color: 'from-[#059669] to-[#047857]',
      hoverText: 'Lightning Speed',
      particles: 4
    },
    { 
      icon: <FaMobileAlt className="text-white text-lg" />, 
      text: 'Responsive', 
      color: 'from-[#dc2626] to-[#b91c1c]',
      hoverText: 'Mobile First',
      particles: 2
    },
    { 
      icon: <FaShieldAlt className="text-white text-lg" />, 
      text: 'Reliable', 
      color: 'from-[#7c3aed] to-[#6d28d9]',
      hoverText: 'Robust & Secure',
      particles: 5
    }
  ];

  return (
    <>
      <Navbar />
      
      <section id="about" ref={sectionRef} className="relative py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {/* Animated gradient waves */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-400 via-green-400 to-purple-400 animate-gradient-wave"></div>
          </div>
          
          {/* Floating geometric shapes */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-float-geometric ${
                i % 3 === 0 ? 'rounded-lg' : i % 3 === 1 ? 'rounded-full' : 'rounded-xl'
              }`}
              style={{
                width: `${Math.random() * 80 + 30}px`,
                height: `${Math.random() * 80 + 30}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${20 + Math.random() * 25}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}

          {/* Animated grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_79px,rgba(37, 99, 235,0.02)_80px,transparent_81px),linear-gradient(transparent_79px,rgba(5, 150, 105,0.02)_80px,transparent_81px)] bg-[size:80px_80px] animate-grid-move"></div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-float-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200/60 shadow-xl mb-8 animate-float-gentle">
              <FaMagic className="text-blue-600 mr-2 animate-spin-slow" />
              <span className="text-gray-900 text-lg font-semibold">About Me</span>
            </div>
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-gray-900 mb-6 leading-tight animate-text-glow">
              CREATIVE{' '}
              <span className="bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-transparent animate-gradient-shift">
                DEVELOPER
              </span>
            </h1>
            
            <p className="text-xl text-gray-800 max-w-3xl mx-auto leading-relaxed animate-fade-in-up">
              Crafting digital experiences that blend innovation with functionality. 
              Passionate about turning ideas into interactive reality.
            </p>

            {/* Animated underline */}
            <div className="w-48 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto mt-8 animate-underline-expand"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column - Features */}
            <div className={`space-y-8 transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              
              {/* Feature Cards */}
              <div className="grid grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="group relative p-6 rounded-3xl bg-white/90 backdrop-blur-sm border border-gray-200/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:border-transparent animate-card-float"
                    onMouseEnter={() => setHoveredCard(`feature-${index}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {/* Animated background */}
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                    
                    {/* Floating particles on hover */}
                    {[...Array(feature.particles)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
                        style={{
                          left: `${20 + i * 20}%`,
                          top: '10%',
                          animationDelay: `${i * 0.2}s`,
                          animation: hoveredCard === `feature-${index}` ? 'particle-float 2s ease-in-out infinite' : 'none'
                        }}
                      />
                    ))}
                    
                    {/* Icon container */}
                    <div className={`relative z-10 w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                      {feature.icon}
                    </div>
                    
                    {/* Text content with slide effect */}
                    <div className="relative z-10 overflow-hidden h-16">
                      <div className="transition-transform duration-300 group-hover:-translate-y-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.text}</h3>
                      </div>
                      <div className="absolute top-8 transition-transform duration-300 group-hover:-translate-y-8">
                        <p className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                          {feature.hoverText}
                        </p>
                      </div>
                    </div>
                    
                    {/* Hover border effect */}
                    <div className={`absolute -inset-0.5 rounded-3xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-40 blur-sm transition-all duration-500`}></div>
                  </div>
                ))}
              </div>

              {/* Description Card */}
              <div className="relative p-8 rounded-3xl bg-white/90 backdrop-blur-sm border border-gray-200/50 shadow-2xl animate-card-glow">
                <div className="absolute -top-3 -left-3 w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-ping"></div>
                <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-gradient-to-r from-green-600 to-blue-600 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                <p className="text-lg text-gray-800 leading-relaxed relative z-10">
                  With a passion for creating engaging user experiences, I specialize in 
                  <span className="font-semibold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text"> modern web technologies</span> 
                  and innovative design solutions. Every project is an opportunity to push boundaries.
                </p>
              </div>
            </div>

            {/* Right Column - Skills & Stats */}
            <div className={`space-y-8 transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              
              {/* Skills Cards */}
              <div className="space-y-6">
                <h3 className="text-3xl font-black text-gray-900 mb-6 flex items-center animate-bounce-gentle">
                  <FaLaptopCode className="text-blue-600 mr-3 animate-pulse" />
                  Technical Expertise
                </h3>
                
                {skills.map((skill, index) => (
                  <div 
                    key={skill.name}
                    className={`group relative p-1 rounded-3xl bg-gradient-to-r ${skill.color} transition-all duration-700 transform hover:scale-105 hover:rotate-1 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                    }`}
                    style={{ 
                      transitionDelay: `${index * 200}ms`,
                      boxShadow: hoveredCard === `skill-${index}` ? `0 0 40px ${skill.glow}` : 'none'
                    }}
                    onMouseEnter={() => setHoveredCard(`skill-${index}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="relative bg-white rounded-2xl p-6">
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 bg-gradient-to-r ${skill.color} rounded-xl flex items-center justify-center shadow-lg group-hover:animate-bounce`}>
                            {skill.icon}
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{skill.name}</h4>
                            <p className="text-sm text-gray-700">{skill.description}</p>
                          </div>
                        </div>
                        <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="relative">
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className={`h-2.5 rounded-full bg-gradient-to-r ${skill.color} shadow-lg transition-all duration-1000 ease-out ${
                              isVisible ? 'w-full' : 'w-0'
                            }`}
                            style={{ 
                              width: isVisible ? `${skill.level}%` : '0%',
                              transitionDelay: `${index * 200 + 300}ms`
                            }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
                          </div>
                        </div>
                      </div>

                      {/* Projects Badge */}
                      <div className="absolute -top-2 -right-2 animate-bounce-gentle">
                        <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg">
                          {skill.projects} projects
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className={`group relative p-6 rounded-2xl bg-white/90 backdrop-blur-sm border border-gray-200/50 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl ${
                      isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                    }`}
                    style={{ transitionDelay: `${stat.delay}ms` }}
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-50 to-white opacity-60 animate-pulse-slow"></div>
                    
                    {/* Content */}
                    <div className="relative z-10 text-center">
                      {/* Icon with pulse effect */}
                      <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-125 group-hover:rotate-180 transition-all duration-500 shadow-lg`}>
                        {stat.icon}
                      </div>
                      
                      {/* Number with gradient text */}
                      <div className="text-3xl font-black mb-1 animate-text-glow">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                          {stat.number}
                        </span>
                      </div>
                      
                      {/* Label */}
                      <div className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                        {stat.label}
                      </div>
                    </div>

                    {/* Hover border */}
                    <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-40 blur-sm transition-all duration-500`}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className={`text-center mt-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <button className="group relative px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-2xl shadow-2xl transition-all duration-500 hover:scale-110 hover:shadow-3xl animate-pulse-gentle">
              <span className="relative z-10 flex items-center justify-center">
                <FaMagic className="mr-2 animate-spin-slow" />
                View My Portfolio
                <FaMagic className="ml-2 animate-spin-slow" style={{animationDirection: 'reverse'}} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            </button>
          </div>
        </div>

        {/* Custom Animations */}
        <style jsx global>{`
          @keyframes float-geometric {
            0%, 100% { 
              transform: translateY(0px) translateX(0px) rotate(0deg) scale(1);
              opacity: 0.1;
            }
            25% { 
              transform: translateY(-40px) translateX(30px) rotate(90deg) scale(1.2);
              opacity: 0.15;
            }
            50% { 
              transform: translateY(-80px) translateX(-20px) rotate(180deg) scale(0.8);
              opacity: 0.1;
            }
            75% { 
              transform: translateY(-40px) translateX(15px) rotate(270deg) scale(1.1);
              opacity: 0.15;
            }
          }

          @keyframes gradient-wave {
            0% { transform: translateX(-100%) skewX(-15deg); }
            100% { transform: translateX(100%) skewX(-15deg); }
          }

          @keyframes grid-move {
            0% { background-position: 0 0; }
            100% { background-position: 80px 80px; }
          }

          @keyframes float-particle {
            0%, 100% { 
              transform: translate(0, 0) scale(1);
              opacity: 0;
            }
            10% { opacity: 0.8; }
            50% { 
              transform: translate(100px, -100px) scale(1.5);
            }
            90% { opacity: 0.2; }
            100% { 
              transform: translate(200px, -200px) scale(0.5);
              opacity: 0;
            }
          }

          @keyframes particle-float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(180deg); }
          }

          @keyframes card-float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-5px) rotate(1deg); }
          }

          @keyframes card-glow {
            0%, 100% { box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
            50% { box-shadow: 0 30px 60px rgba(37, 99, 235,0.2); }
          }

          @keyframes text-glow {
            0%, 100% { text-shadow: 0 0 20px rgba(37, 99, 235,0.5); }
            50% { text-shadow: 0 0 30px rgba(124, 58, 237,0.8); }
          }

          @keyframes bounce-gentle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }

          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          @keyframes pulse-slow {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }

          @keyframes underline-expand {
            0% { width: 0; opacity: 0; }
            100% { width: 192px; opacity: 1; }
          }

          @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }

          @keyframes gradient-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          @keyframes shimmer {
            0% { transform: translateX(-100%) skewX(-15deg); }
            100% { transform: translateX(100%) skewX(-15deg); }
          }

          .animate-float-geometric { animation: float-geometric 25s ease-in-out infinite; }
          .animate-gradient-wave { animation: gradient-wave 8s ease-in-out infinite; }
          .animate-grid-move { animation: grid-move 20s linear infinite; }
          .animate-float-particle { animation: float-particle 8s ease-in-out infinite; }
          .animate-card-float { animation: card-float 6s ease-in-out infinite; }
          .animate-card-glow { animation: card-glow 4s ease-in-out infinite; }
          .animate-text-glow { animation: text-glow 3s ease-in-out infinite; }
          .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
          .animate-spin-slow { animation: spin-slow 8s linear infinite; }
          .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
          .animate-underline-expand { animation: underline-expand 1.5s ease-out forwards; }
          .animate-fade-in-up { animation: fade-in-up 1.2s ease-out 0.5s both; }
          .animate-gradient-shift { 
            animation: gradient-shift 4s ease infinite;
            background-size: 200% 200%;
          }
          .animate-shimmer { animation: shimmer 2s infinite; }
          .animate-pulse-gentle { animation: pulse-slow 2s ease-in-out infinite; }

          /* Smooth transitions */
          * {
            transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
            transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
            transition-duration: 300ms;
          }

          /* Custom scrollbar */
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: rgba(37, 99, 235, 0.1);
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb {
            background: linear-gradient(to bottom, #2563eb, #7c3aed);
            border-radius: 10px;
          }
        `}</style>
      </section>
       <Footer />
    </>
  );
};

export default AboutSection;