'use client';

import { 
  FaCode, 
  FaGlobe, 
  FaDatabase, 
  FaChartBar, 
  FaTools, 
  FaStar 
} from 'react-icons/fa';
import Navbar from '../../components/navbar';
import { useEffect, useRef, useState } from 'react';
import Footer from '../../components/Footer';
const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);



const skillCategories = [
    {
      title: "Languages",
      icon: <FaCode className="text-lg" />,
      gradient: "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500",
      borderColor: "border-purple-300",
      bgColor: "bg-purple-50",
      skills: ["Python", "C++", "JavaScript", "SQL"]
    },
    {
      title: "Web Development",
      icon: <FaGlobe className="text-lg" />,
      gradient: "bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500",
      borderColor: "border-blue-300",
      bgColor: "bg-blue-50",
      skills: ["HTML", "CSS", "Tailwind CSS", "React.js", "Next.js"]
    },
    {
      title: "Databases",
      icon: <FaDatabase className="text-lg" />,
      gradient: "bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500",
      borderColor: "border-green-300",
      bgColor: "bg-green-50",
      skills: ["MySQL"]
    },
    {
      title: "Visualization Tools",
      icon: <FaChartBar className="text-lg" />,
      gradient: "bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500",
      borderColor: "border-yellow-300",
      bgColor: "bg-yellow-50",
      skills: ["Power BI", "Tableau"]
    },
    {
      title: "Dev Tools",
      icon: <FaTools className="text-lg" />,
      gradient: "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500",
      borderColor: "border-indigo-300",
      bgColor: "bg-indigo-50",
      skills: ["GitHub", "VS Code", "Jupyter Notebook"]
    },
    {
      title: "Soft Skills",
      icon: <FaStar className="text-lg" />,
      gradient: "bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500",
      borderColor: "border-rose-300",
      bgColor: "bg-rose-50",
      skills: ["Teamwork", "Problem-Solving", "Quick Learner"]
    }
];
  const progressData = [
    { skill: "Python", level: 90, color: "text-purple-600" },
    { skill: "JavaScript", level: 88, color: "text-blue-600" },
    { skill: "React.js", level: 87, color: "text-cyan-600" },
    { skill: "Next.js", level: 85, color: "text-gray-800" },
    { skill: "Tailwind CSS", level: 90, color: "text-teal-600" },
    { skill: "MySQL", level: 80, color: "text-orange-600" }
  ];

  const getSkillLevel = (skill) => {
    const levels = {
      "Python": 90, "C++": 85, "JavaScript": 88, "SQL": 82,
      "HTML": 95, "CSS": 92, "Tailwind CSS": 90, "React.js": 87, "Next.js": 85,
      "MySQL": 80, "Power BI": 78, "Tableau": 75,
      "GitHub": 88, "VS Code": 95, "Jupyter Notebook": 85,
      "Teamwork": 95, "Problem-Solving": 90, "Quick Learner": 92
    };
    return levels[skill] || 80;
  };

  return (
    <>
      <Navbar />
      <section ref={sectionRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-20 relative overflow-hidden">
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-40 animate-float-slow"></div>
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-40 animate-float-slow-delayed"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-pink-200 rounded-full blur-3xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse-slow-delayed"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-md px-8 py-4 rounded-2xl mb-8 shadow-xl border border-gray-100 transform hover:scale-105 transition-transform duration-300">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                <span className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
              </div>
              <span className="text-gray-800 font-bold text-lg tracking-wide">TECHNICAL EXPERTISE</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              My <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">Skills</span> 
              <br className="hidden sm:block" /> & Expertise
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
              A dynamic showcase of my technical prowess and creative problem-solving abilities
            </p>
          </div>

          {/* Skills Grid - New Card Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className={`group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 ${category.borderColor} p-8 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl ${
                  isVisible ? 'animate-float-in' : 'opacity-0 translate-y-20'
                }`}
                style={{ 
                  animationDelay: `${categoryIndex * 150}ms`,
                  animationFillMode: 'forwards'
                }}
                onMouseEnter={() => setActiveCard(categoryIndex)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Animated Border Effect */}
                <div className={`absolute inset-0 rounded-3xl ${category.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm group-hover:blur-0 -z-10`}></div>
                
                {/* Card Content */}
                <div className="relative z-10">
                  {/* Header with Icon */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`relative p-4 rounded-2xl ${category.gradient} shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                      <span className="text-3xl text-white filter drop-shadow-lg">{category.icon}</span>
                      <div className="absolute inset-0 rounded-2xl bg-white opacity-20 animate-ping-slow"></div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 drop-shadow-sm">{category.title}</h3>
                  </div>

                  {/* Skills List with Enhanced Animation */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skill}
                        className="group/skill relative overflow-hidden bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 shadow-inner hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1"
                        style={{transitionDelay: `${skillIndex * 50}ms`}}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-gray-800 text-lg">{skill}</span>
                          <div className="flex items-center space-x-3">
                            <div className="relative w-20 h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                              <div 
                                className={`absolute inset-0 ${category.gradient} transition-all duration-1000 ease-out`}
                                style={{ 
                                  width: activeCard === categoryIndex ? `${getSkillLevel(skill)}%` : '0%',
                                  transitionDelay: `${skillIndex * 100}ms`
                                }}
                              ></div>
                            </div>
                            <span className="text-sm font-black text-gray-700 min-w-[40px] text-right">
                              {activeCard === categoryIndex ? `${getSkillLevel(skill)}%` : '?'}
                            </span>
                          </div>
                        </div>
                        
                        {/* Hover Effect Line */}
                        <div className={`absolute bottom-0 left-0 w-0 h-1 ${category.gradient} group-hover/skill:w-full transition-all duration-500`}></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Particles */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`absolute w-2 h-2 ${category.gradient.replace('bg-gradient-to-r', 'bg')} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000`}
                      style={{
                        top: `${20 + i * 25}%`,
                        left: `${10 + i * 30}%`,
                        animation: `float-particle 3s ease-in-out infinite ${i * 0.5}s`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Progress Section */}
          <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border-2 border-gray-100 mb-20 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <h3 className="text-4xl font-black text-center text-gray-900 mb-12">
              Skill <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">Mastery</span> Levels
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {progressData.map((item, index) => (
                <div key={item.skill} className="group transform hover:scale-105 transition-transform duration-300">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-gray-800 text-lg">{item.skill}</span>
                    <span className={`font-black text-xl ${item.color} drop-shadow-sm`}>{item.level}%</span>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded-full h-4 overflow-hidden shadow-inner">
                      <div 
                        className={`h-4 rounded-full bg-gradient-to-r ${item.color.replace('text', 'from')} ${item.color.replace('text', 'to')} transition-all duration-1000 ease-out transform origin-left`}
                        style={{ 
                          width: isVisible ? `${item.level}%` : '0%',
                          transitionDelay: `${index * 200}ms`
                        }}
                      ></div>
                    </div>
                    {/* Progress Animation Indicator */}
                    <div 
                      className={`absolute top-0 w-2 h-4 ${item.color.replace('text', 'bg')} rounded-full shadow-lg animate-progress-ping`}
                      style={{ 
                        left: isVisible ? `calc(${item.level}% - 8px)` : '-8px',
                        transition: 'left 1s ease-out',
                        transitionDelay: `${index * 200}ms`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Call to Action */}
          <div className="text-center">
            <div className="relative inline-block group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl border-2 border-white transform group-hover:scale-105 transition-all duration-300">
                <div className="text-center max-w-2xl mx-auto">
                  <h4 className="text-3xl font-black text-gray-900 mb-3">Ready to Create Magic?</h4>
                  <p className="text-gray-700 text-lg mb-6">Let's transform your ideas into extraordinary digital experiences!</p>
                  <button className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 group/btn">
                    <span className="relative z-10">Start Your Project</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx global>{`
          @keyframes float-in {
            from {
              opacity: 0;
              transform: translateY(30px) rotateX(-10deg);
            }
            to {
              opacity: 1;
              transform: translateY(0) rotateX(0);
            }
          }

          @keyframes float-slow {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            33% { transform: translate(30px, -30px) rotate(120deg); }
            66% { transform: translate(-20px, 20px) rotate(240deg); }
          }

          @keyframes float-slow-delayed {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            33% { transform: translate(-30px, 30px) rotate(-120deg); }
            66% { transform: translate(20px, -20px) rotate(-240deg); }
          }

          @keyframes pulse-slow {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.1); }
          }

          @keyframes pulse-slow-delayed {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.05); }
          }

          @keyframes ping-slow {
            75%, 100% { transform: scale(2); opacity: 0; }
          }

          @keyframes float-particle {
            0%, 100% { transform: translate(0, 0); opacity: 0; }
            10% { opacity: 1; }
            50% { transform: translate(20px, -20px); }
            90% { opacity: 1; }
          }

          @keyframes progress-ping {
            0% { transform: scale(1); opacity: 1; }
            100% { transform: scale(2.5); opacity: 0; }
          }

          .animate-float-in {
            animation: float-in 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          }

          .animate-float-slow {
            animation: float-slow 15s ease-in-out infinite;
          }

          .animate-float-slow-delayed {
            animation: float-slow-delayed 18s ease-in-out infinite;
          }

          .animate-pulse-slow {
            animation: pulse-slow 6s ease-in-out infinite;
          }

          .animate-pulse-slow-delayed {
            animation: pulse-slow-delayed 8s ease-in-out infinite;
          }

          .animate-ping-slow {
            animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
          }

          .animate-progress-ping {
            animation: progress-ping 1s ease-in-out infinite;
          }
        `}</style>
      </section>
       <Footer />
    </>
  );
};

export default SkillsSection;