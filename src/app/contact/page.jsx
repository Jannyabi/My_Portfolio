'use client';
import Navbar from '../../components/navbar';
import { useEffect, useRef, useState } from 'react';
import Footer from '../../components/Footer';
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredContact, setHoveredContact] = useState(null);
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'jannyabigupta@gmail.com',
      link: 'mailto:jannyabigupta@gmail.com',
      gradient: 'from-fuchsia-500 via-purple-500 to-violet-600',
      bgColor: 'bg-gradient-to-br from-fuchsia-50 to-purple-50',
      borderColor: 'border-fuchsia-300'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+1 9366776726',
      link: 'tel:+9366776726',
      gradient: 'from-cyan-500 via-blue-500 to-indigo-600',
      bgColor: 'bg-gradient-to-br from-cyan-50 to-blue-50',
      borderColor: 'border-cyan-300'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Pune, Maharashtra',
      link: '#',
      gradient: 'from-emerald-500 via-teal-500 to-green-600',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50',
      borderColor: 'border-emerald-300'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/jannyabi-gupta',
      link: 'https://www.linkedin.com/feed/',
      gradient: 'from-orange-500 via-red-500 to-rose-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-50',
      borderColor: 'border-orange-300'
    }
  ];
   
  // Social media links
  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/feed/',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      color: 'hover:text-blue-600'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/Jannyabi',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      color: 'hover:text-gray-800'
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com/one_eight_06',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      color: 'hover:text-pink-600'
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: 'hover:text-blue-800'
    }
  ];

  return (
    <> 
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 relative overflow-hidden">
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-fuchsia-300 rounded-full blur-3xl opacity-30 animate-float-slow"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-300 rounded-full blur-3xl opacity-30 animate-float-slow-delayed"></div>
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-violet-300 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-emerald-300 rounded-full blur-3xl opacity-20 animate-pulse-slow-delayed"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          {/* Enhanced Header Section */}
          <div ref={sectionRef} className="text-center mb-20">
            <div className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-md px-8 py-4 rounded-2xl mb-8 shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-500">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-fuchsia-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                <span className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
              </div>
              <span className="text-gray-800 font-black text-lg tracking-widest">GET IN TOUCH</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              Let's <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">Connect</span> & Create
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
              Ready to bring your vision to life? Let's collaborate and build something extraordinary together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Enhanced Contact Information */}
            <div className={`space-y-8 ${isVisible ? 'animate-float-in-left' : 'opacity-0 -translate-x-20'}`}>
              <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/50 shadow-3xl">
                <h2 className="text-4xl font-black text-gray-900 mb-6">Get in Touch</h2>
                <p className="text-gray-700 mb-8 leading-relaxed text-lg font-medium">
                  I'm always excited to hear about new projects and opportunities. 
                  Whether you have a question or just want to say hi, let's start a conversation!
                </p>

                {/* Enhanced Contact Methods */}
                <div className="space-y-6">
                  {contactMethods.map((method, index) => (
                    <a
                      key={method.title}
                      href={method.link}
                      target={method.link.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className={`relative overflow-hidden ${method.bgColor} border-2 ${method.borderColor} rounded-2xl p-6 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl group`}
                      onMouseEnter={() => setHoveredContact(method.title)}
                      onMouseLeave={() => setHoveredContact(null)}
                      style={{animationDelay: `${index * 100}ms`}}
                    >
                      {/* Animated Gradient Border */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${method.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}></div>
                      
                      <div className="relative z-10 flex items-center space-x-4">
                        <div className={`relative p-4 rounded-2xl bg-gradient-to-r ${method.gradient} shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                          <span className="text-3xl text-white filter drop-shadow-lg">{method.icon}</span>
                          <div className="absolute inset-0 rounded-2xl bg-white opacity-20 animate-ping-slow"></div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-black text-gray-900 text-lg group-hover:text-white transition-colors duration-300">
                            {method.title}
                          </h3>
                          <p className="text-gray-700 group-hover:text-white/90 transition-colors duration-300">
                            {method.value}
                          </p>
                        </div>
                        <svg className="w-6 h-6 text-gray-400 group-hover:text-white transform group-hover:translate-x-2 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>

                      {/* Floating Particles */}
                      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`absolute w-2 h-2 bg-gradient-to-r ${method.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000`}
                            style={{
                              top: `${20 + i * 20}%`,
                              left: `${10 + i * 25}%`,
                              animation: `float-particle 3s ease-in-out infinite ${i * 0.5}s`
                            }}
                          ></div>
                        ))}
                      </div>
                    </a>
                  ))}
                </div>

                {/* Enhanced Social Media Links */}
                <div className="pt-8">
                  <h3 className="text-xl font-black text-gray-900 mb-4">Follow Me</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`relative p-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl ${social.color} transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:scale-110 group/social`}
                      >
                        <div className="relative z-10">
                          {social.icon}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-cyan-600 opacity-0 group-hover/social:opacity-100 rounded-2xl transition-opacity duration-300"></div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Contact Form */}
            <div className={`${isVisible ? 'animate-float-in-right' : 'opacity-0 translate-x-20'}`}>
              <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/50 shadow-3xl h-full">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="relative p-3 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-600 shadow-2xl">
                    <span className="text-3xl text-white">✉️</span>
                    <div className="absolute inset-0 rounded-2xl bg-white opacity-20 animate-ping-slow"></div>
                  </div>
                  <h2 className="text-4xl font-black text-gray-900">Send a Message</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div className="space-y-3">
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700">
                      Full Name *
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition-all duration-300 bg-white/50 backdrop-blur-sm group-hover:border-fuchsia-300"
                        placeholder="Enter your full name"
                      />
                      <div className="absolute inset-y-0 right-4 flex items-center">
                        <span className="text-gray-400 group-hover:text-fuchsia-500 transition-colors duration-300">👤</span>
                      </div>
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="space-y-3">
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                      Email Address *
                    </label>
                    <div className="relative group">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all duration-300 bg-white/50 backdrop-blur-sm group-hover:border-cyan-300"
                        placeholder="your.email@example.com"
                      />
                      <div className="absolute inset-y-0 right-4 flex items-center">
                        <span className="text-gray-400 group-hover:text-cyan-500 transition-colors duration-300">📧</span>
                      </div>
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-3">
                    <label htmlFor="subject" className="block text-sm font-bold text-gray-700">
                      Subject *
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white/50 backdrop-blur-sm group-hover:border-purple-300"
                        placeholder="What's this about?"
                      />
                      <div className="absolute inset-y-0 right-4 flex items-center">
                        <span className="text-gray-400 group-hover:text-purple-500 transition-colors duration-300">💬</span>
                      </div>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-3">
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700">
                      Message *
                    </label>
                    <div className="relative group">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 transition-all duration-300 bg-white/50 backdrop-blur-sm resize-none group-hover:border-violet-300"
                        placeholder="Tell me about your project or inquiry..."
                      />
                      <div className="absolute top-4 right-4">
                        <span className="text-gray-400 group-hover:text-violet-500 transition-colors duration-300">📝</span>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative overflow-hidden bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white py-5 px-6 rounded-2xl font-black text-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-3 group/btn"
                  >
                    <div className="relative z-10 flex items-center space-x-3">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <svg className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-fuchsia-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </button>

                  {/* Enhanced Status Messages */}
                  {submitStatus === 'success' && (
                    <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-2xl text-emerald-700 text-center animate-fade-in shadow-lg">
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-2xl">✅</span>
                        <span className="font-bold">Message sent successfully! I'll get back to you within 24 hours.</span>
                      </div>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl text-red-700 text-center animate-fade-in shadow-lg">
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-2xl">❌</span>
                        <span className="font-bold">Something went wrong. Please try again or email me directly.</span>
                      </div>
                    </div>
                  )}
                </form>

                {/* Enhanced Additional Info */}
                <div className="mt-6 text-center text-gray-600 text-sm font-medium">
                  <p>💫 I typically respond to all messages within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx global>{`
          @keyframes float-in-left {
            from {
              opacity: 0;
              transform: translateX(-30px) rotateY(-10deg);
            }
            to {
              opacity: 1;
              transform: translateX(0) rotateY(0);
            }
          }

          @keyframes float-in-right {
            from {
              opacity: 0;
              transform: translateX(30px) rotateY(10deg);
            }
            to {
              opacity: 1;
              transform: translateX(0) rotateY(0);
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

          @keyframes ping-slow {
            75%, 100% { transform: scale(2); opacity: 0; }
          }

          .animate-float-in-left {
            animation: float-in-left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          }

          .animate-float-in-right {
            animation: float-in-right 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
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

          .animate-fade-in {
            animation: float-in-right 0.5s ease-out;
          }

          .hover\:shadow-3xl:hover {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
        `}</style>
      </div>
       <Footer />
    </>
  );
};

export default ContactPage;