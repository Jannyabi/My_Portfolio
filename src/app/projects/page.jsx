'use client';
import Navbar from '../../components/navbar';
import { useEffect, useRef, useState } from 'react';
import Footer from '../../components/Footer';

const IconWrapper = ({ children, className = "" }) => (
  <span className={className}>{children}</span>
);

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! Thanks for your interest in my work. How can I help you today?", sender: 'bot', timestamp: new Date() }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [hoveredProject, setHoveredProject] = useState(null);
  const sectionRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate bot response after 1 second
    setTimeout(() => {
      const botResponses = [
        "That's great to hear! I'd love to discuss this further.",
        "I appreciate your interest! Could you tell me more about your project?",
        "Thanks for reaching out! What specific aspects are you interested in?",
        "I'm excited to collaborate! What's your timeline for this project?",
        "Wonderful! Let me know what technologies or features you're considering."
      ];
      
      const botMessage = {
        id: messages.length + 2,
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const projects = [
    {
      id: 1,
      title: "Personal Portfolio Website",
      description: "Developed a responsive portfolio to showcase skills and projects with modern UI/UX design.",
      longDescription: "A comprehensive portfolio website featuring interactive components, smooth animations, and optimized performance using Next.js and Tailwind CSS.",
      techStack: ["HTML", "CSS", "JavaScript", "Next.js", "Tailwind CSS"],
      category: "personal",
      icon: () => <IconWrapper>💻</IconWrapper>,
      gradient: "from-fuchsia-500 via-purple-500 to-violet-600",
      borderColor: "border-fuchsia-300",
      bgColor: "bg-gradient-to-br from-fuchsia-50 to-purple-50",
      features: [
        "Responsive Design",
        "Modern UI/UX",
        "Optimized Performance",
        "Smooth Animations",
        "Interactive Components"
      ],
      status: "Completed",
      liveUrl: "http://localhost:3000",
      githubUrl: "https://github.com/Jannyabi/My_Portfolio.git"
    },
    {
      id: 2,
      title: "QUORE – B2B Marketing Website",
      description: "Contributed to developing a responsive B2B marketing website during internship.",
      longDescription: "Built dynamic and user-friendly interfaces for a B2B marketing platform, enhancing site responsiveness and performance.",
      techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
      category: "professional",
      icon: () => <IconWrapper>🏢</IconWrapper>,
      gradient: "from-cyan-500 via-blue-500 to-indigo-600",
      borderColor: "border-cyan-300",
      bgColor: "bg-gradient-to-br from-cyan-50 to-blue-50",
      features: [
        "B2B Marketing Platform",
        "Dynamic Interfaces",
        "Performance Optimization",
        "Team Collaboration"
      ],
      status: "Internship Project",
      liveUrl: "https://www.quoreb2b.com/",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "TechnologyAdvice – B2B Technology Advisory",
      description: "Developed responsive web pages and dynamic UI components for technology advisory.",
      longDescription: "Enhanced user experience and performance through modern front-end practices and scalable design systems.",
      techStack: ["Next.js", "Tailwind CSS", "React", "GraphQL"],
      category: "professional",
      icon: () => <IconWrapper>💡</IconWrapper>,
      gradient: "from-emerald-500 via-teal-500 to-green-600",
      borderColor: "border-emerald-300",
      bgColor: "bg-gradient-to-br from-emerald-50 to-teal-50",
      features: [
        "Technology Advisory",
        "Scalable Design Systems",
        "User Experience Focus",
        "Modern Frontend Practices"
      ],
      status: "Internship Project",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "Quore IT – Technology Recruitment",
      description: "Corporate website for technology recruitment, IT outsourcing, and leadership services.",
      longDescription: "Designed and implemented user-friendly, dynamic interfaces ensuring seamless performance across devices.",
      techStack: ["Next.js", "Tailwind CSS", "JavaScript", "REST API"],
      category: "professional",
      icon: () => <IconWrapper>👥</IconWrapper>,
      gradient: "from-orange-500 via-red-500 to-rose-600",
      borderColor: "border-orange-300",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
      features: [
        "Recruitment Platform",
        "Multi-device Responsive",
        "Corporate Website",
        "Leadership Services"
      ],
      status: "Internship Project",
      liveUrl: "https://www.quoreit.com/",
      githubUrl: "https://github.com/Jannyabi/My_Portfolio.git"
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects', icon: () => <IconWrapper>⭐</IconWrapper> },
    { key: 'personal', label: 'Personal', icon: () => <IconWrapper>💻</IconWrapper> },
    { key: 'professional', label: 'Professional', icon: () => <IconWrapper>🏢</IconWrapper> }
  ];

  const stats = [
    { number: "4+", label: "Projects Completed", icon: () => <IconWrapper>🚀</IconWrapper> },
    { number: "3", label: "Professional Works", icon: () => <IconWrapper>💼</IconWrapper> },
    { number: "15+", label: "Technologies Used", icon: () => <IconWrapper>🛠️</IconWrapper> },
    { number: "100%", label: "Client Satisfaction", icon: () => <IconWrapper>⭐</IconWrapper> }
  ];

  const filteredProjects = projects.filter(project => 
    activeFilter === 'all' || project.category === activeFilter
  );

  // Function to handle project link clicks
  const handleProjectClick = (url, projectTitle) => {
    if (url === "#") {
      // Show a message for projects without live URLs
      alert(`${projectTitle} - Live demo coming soon!`);
      return;
    }
    
    // For localhost links, check if we're in development
    if (url.includes('localhost') && typeof window !== 'undefined') {
      const isDevelopment = window.location.hostname === 'localhost';
      if (!isDevelopment) {
        alert(`${projectTitle} - This project is only available in development mode.`);
        return;
      }
    }
    
    // Open the URL in a new tab
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Navbar />
      
      <section ref={sectionRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-20 relative overflow-hidden" style={{ paddingTop: '80px' }}>
        
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-fuchsia-300 rounded-full blur-3xl opacity-30 animate-float-slow"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-300 rounded-full blur-3xl opacity-30 animate-float-slow-delayed"></div>
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-violet-300 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-emerald-300 rounded-full blur-3xl opacity-20 animate-pulse-slow-delayed"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Enhanced Header Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-md px-8 py-4 rounded-2xl mb-8 shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-500">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-fuchsia-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                <span className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
              </div>
              <span className="text-gray-800 font-black text-lg tracking-widest">PORTFOLIO SHOWCASE</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              My <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">Creative</span> 
              <br className="hidden sm:block" /> Projects
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
              A curated collection of innovative projects showcasing cutting-edge web development and design excellence
            </p>
          </div>

          {/* Enhanced Filter Buttons */}
          <div className="flex justify-center mb-16">
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-2 border-2 border-white/50 shadow-2xl">
              <div className="flex flex-wrap justify-center gap-2">
                {filters.map((filter) => {
                  const IconComponent = filter.icon;
                  return (
                    <button
                      key={filter.key}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 transform hover:scale-110 flex items-center space-x-3 ${
                        activeFilter === filter.key
                          ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white shadow-xl'
                          : 'text-gray-700 hover:text-fuchsia-600 bg-white/50'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                      <span>{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Enhanced Projects Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mb-20">
            {filteredProjects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div
                  key={project.id}
                  className={`group relative rounded-3xl overflow-hidden transform transition-all duration-1000 ${
                    isVisible ? 'animate-float-in' : 'opacity-0 translate-y-20'
                  }`}
                  style={{ 
                    animationDelay: `${index * 200}ms`,
                    animationFillMode: 'forwards'
                  }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Main Card Container */}
                  <div className={`relative ${project.bgColor} border-2 ${project.borderColor} rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-105 transition-all duration-700`}>
                    
                    {/* Animated Gradient Border */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}></div>
                    
                    {/* Project Header with Enhanced Design */}
                    <div className={`relative h-56 bg-gradient-to-r ${project.gradient} p-8 overflow-hidden`}>
                      {/* Animated Background Pattern */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-full h-full bg-repeat-space" style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                        }}></div>
                      </div>
                      
                      <div className="relative z-10 h-full flex items-center justify-between">
                        <div>
                          <div className="text-7xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500 filter drop-shadow-2xl">
                            <IconComponent className="w-16 h-16 text-white" />
                          </div>
                          <span className="inline-block bg-white/30 text-white px-4 py-2 rounded-2xl text-sm font-black backdrop-blur-md border border-white/20">
                            {project.status}
                          </span>
                        </div>
                        <div className="text-white text-8xl opacity-20 transform group-hover:scale-150 group-hover:rotate-45 transition-transform duration-1000">
                          <IconComponent className="w-32 h-32" />
                        </div>
                      </div>

                      {/* Floating Elements */}
                      <div className="absolute top-4 right-4 flex space-x-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-2 h-2 bg-white rounded-full opacity-60 animate-bounce" style={{animationDelay: `${i * 0.2}s`}}></div>
                        ))}
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="relative z-10 p-8">
                      <h3 className="text-3xl font-black text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-fuchsia-600 group-hover:to-cyan-600 group-hover:bg-clip-text transition-all duration-500">
                        {project.title}
                      </h3>
                      
                      <p className="text-gray-700 mb-6 leading-relaxed text-lg font-medium">
                        {project.description}
                      </p>

                      {/* Tech Stack with Enhanced Design */}
                      <div className="flex flex-wrap gap-3 mb-6">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-4 py-2 bg-white/80 backdrop-blur-sm text-gray-800 rounded-xl text-sm font-bold border border-white/50 shadow-lg hover:shadow-xl hover:bg-gradient-to-r hover:from-fuchsia-500 hover:to-cyan-500 hover:text-white hover:scale-110 transition-all duration-300 transform"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Features List with Icons */}
                      <div className="grid grid-cols-2 gap-3 mb-8">
                        {project.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-3 p-3 bg-white/50 rounded-xl backdrop-blur-sm hover:bg-white/80 transition-all duration-300">
                            <div className={`w-3 h-3 bg-gradient-to-r ${project.gradient} rounded-full animate-pulse`}></div>
                            <span className="text-sm font-semibold text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons with Enhanced Design */}
                      <div className="flex space-x-4">
                        <button
                          onClick={() => handleProjectClick(project.liveUrl, project.title)}
                          className="flex-1 group/btn relative overflow-hidden bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white py-4 px-6 rounded-2xl font-black text-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 text-center"
                        >
                          <span className="relative z-10 flex items-center justify-center space-x-3">
                            <span>View Project</span>
                            <span className="transform group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-fuchsia-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                        </button>

                        <a
                          href={project.githubUrl !== "#" ? project.githubUrl : "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            if (project.githubUrl === "#") {
                              e.preventDefault();
                              alert(`${project.title} - GitHub repository coming soon!`);
                            }
                          }}
                          className="p-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 rounded-2xl hover:border-fuchsia-500 hover:text-fuchsia-600 hover:bg-white hover:scale-110 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center"
                        >
                          <span className="text-lg">🔗</span>
                        </a>
                      </div>
                    </div>

                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                  </div>

                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`absolute w-3 h-3 bg-gradient-to-r ${project.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000`}
                        style={{
                          top: `${20 + i * 15}%`,
                          left: `${5 + i * 20}%`,
                          animation: `float-particle 4s ease-in-out infinite ${i * 0.7}s`
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced Statistics Section */}
          <div className={`bg-white/90 backdrop-blur-lg rounded-3xl p-10 border-2 border-white/50 shadow-3xl transition-all duration-1000 transform mb-20 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <h3 className="text-4xl font-black text-center text-gray-900 mb-12">
              Project <span className="bg-gradient-to-r from-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">Statistics</span>
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="group transform hover:scale-110 transition-transform duration-500">
                    <div className="flex justify-center mb-3">
                      <IconComponent className="w-12 h-12 text-gray-700" />
                    </div>
                    <div className="text-4xl font-black bg-gradient-to-r from-fuchsia-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-700 font-bold">{stat.label}</div>
                    <div className="w-0 group-hover:w-full h-1 bg-gradient-to-r from-fuchsia-600 to-cyan-600 transition-all duration-500 mt-3 mx-auto"></div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Enhanced CTA Section */}
          <div className="text-center">
            <div className="relative inline-block group">
              <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="relative bg-white/95 backdrop-blur-md rounded-3xl p-10 shadow-3xl border-2 border-white/50 transform group-hover:scale-105 transition-all duration-500">
                <div className="text-center max-w-2xl mx-auto">
                  <h4 className="text-4xl font-black text-gray-900 mb-4">Ready to Create Magic Together?</h4>
                  <p className="text-gray-700 text-lg mb-8 font-medium">Let&apos;s transform your vision into an extraordinary digital experience!</p>
                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="relative overflow-hidden bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white px-12 py-5 rounded-2xl font-black text-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 group/btn"
                  >
                    <span className="relative z-10 flex items-center justify-center space-x-3">
                      <span>Start Conversation</span>
                      <span className="transform group-hover/btn:translate-x-2 transition-transform duration-300">→</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-fuchsia-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Chat Modal */}
        {isChatOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-end p-4 sm:items-center sm:justify-center">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity"
              onClick={() => setIsChatOpen(false)}
            />
            
            {/* Chat Container */}
            <div className="relative bg-white rounded-3xl shadow-3xl w-full max-w-md h-96 sm:h-[500px] flex flex-col transform transition-all duration-500 scale-100 opacity-100 border-2 border-white/50">
              {/* Enhanced Chat Header */}
              <div className="bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white p-6 rounded-t-3xl flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                    <span className="text-white text-xl">💬</span>
                  </div>
                  <div>
                    <h3 className="font-black text-lg">Project Discussion</h3>
                    <p className="text-fuchsia-100 text-sm font-medium">Online • Ready to collaborate</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="text-white/80 hover:text-white transition-colors duration-200 p-2 hover:bg-white/20 rounded-2xl"
                >
                  <span className="text-xl">✕</span>
                </button>
              </div>

              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs sm:max-w-md rounded-2xl p-4 backdrop-blur-sm border ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white rounded-br-none border-white/20'
                          : 'bg-white/80 text-gray-800 rounded-bl-none border-gray-200/50'
                      }`}
                    >
                      <p className="text-sm font-medium">{message.text}</p>
                      <span className={`text-xs mt-2 block ${message.sender === 'user' ? 'text-fuchsia-100' : 'text-gray-500'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Enhanced Message Input */}
              <form onSubmit={handleSendMessage} className="p-6 border-t border-gray-200/50 bg-white/80 backdrop-blur-sm">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 border-2 border-gray-200/50 rounded-2xl px-4 py-3 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition-all duration-300 bg-white/50"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-2xl p-3 hover:shadow-xl transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border-2 border-white/20"
                  >
                    <span className="text-lg">📨</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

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
            0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
            33% { transform: translate(30px, -30px) rotate(120deg) scale(1.1); }
            66% { transform: translate(-20px, 20px) rotate(240deg) scale(0.9); }
          }

          @keyframes float-slow-delayed {
            0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
            33% { transform: translate(-30px, 30px) rotate(-120deg) scale(1.1); }
            66% { transform: translate(20px, -20px) rotate(-240deg) scale(0.9); }
          }

          @keyframes pulse-slow {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.05); }
          }

          @keyframes pulse-slow-delayed {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.1); }
          }

          @keyframes float-particle {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0; }
            10% { opacity: 1; }
            50% { transform: translate(20px, -20px) scale(1.2); }
            90% { opacity: 1; }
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

          .hover\\:shadow-3xl:hover {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
        `}</style>
      </section>
      <Footer />
    </>
  );
};

export default ProjectsSection;