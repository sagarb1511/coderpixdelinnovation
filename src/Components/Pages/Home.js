import React, { useState, useEffect, useRef } from 'react';
import logo from '../Asstes/nextgencoders.png';
import { 
  FiMenu, 
  FiX, 
  FiArrowUp, 
  FiArrowRight, 
  FiSmartphone, 
  FiCode, 
  FiLayout,
  FiSearch,
  FiMessageCircle,
  FiGlobe,
  FiStar,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiInstagram,
  FiLinkedin,
  FiGithub,
  FiCoffee,
  FiCpu,
  FiZap
} from 'react-icons/fi';
import { 
  FaWhatsapp,
  FaReact,
  FaNodeJs,
  FaFigma,
  FaMobileAlt
} from 'react-icons/fa';
import { 
  SiNextdotjs,
  SiFlutter,
  SiMongodb,
  SiFirebase,
  SiGraphql,
  SiStripe,
  SiTailwindcss,
  SiFramer
} from 'react-icons/si';

const Home = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    date: new Date().toISOString().split('T')[0],
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  
  // Chatbot state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { text: '👋 Hello! I\'m your AI Assistant from NextGenCoders!\n\nI can help you with:\n✨ Services information\n💰 Pricing details\n📞 Contact information\n\nHow can I assist you today?', sender: 'bot', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [chatInput, setChatInput] = useState('');

  // IT Company Background Images
  const backgroundImages = [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', // Digital network
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', // Code on screen
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', // Modern office
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', // Analytics dashboard
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', // Team collaboration
    'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'  // Tech workspace
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'portfolio', 'testimonials', 'contact'];
      const scrollY = window.scrollY + 100;
      
      // Check if scrolled for navbar background
      setIsScrolled(window.scrollY > 50);

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollY >= element.offsetTop && scrollY < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Background slider effect
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(slideInterval);
  }, [backgroundImages.length]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  // Handle WhatsApp click
  const handleWhatsAppClick = () => {
    const phoneNumber = '919309961065'; // India country code (91) + phone number
    const message = 'Hello! I would like to discuss a project with NextGenCoders.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Handle chatbot
  const handleChatSend = () => {
    if (chatInput.trim() === '') return;

    const userMessage = {
      text: chatInput,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');

    // Bot response logic
    setTimeout(() => {
      const botResponse = getBotResponse(chatInput.toLowerCase());
      setChatMessages(prev => [...prev, {
        text: botResponse,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  // Bot response function
  const getBotResponse = (message) => {
    if (message.includes('price') || message.includes('cost') || message.includes('quote')) {
      return "Our pricing depends on your project requirements. Would you like to discuss your project? You can call us at 9309961065 or use the contact form below! 💼";
    } else if (message.includes('service') || message.includes('what do you do')) {
      return "We offer Web Development, App Development, UI/UX Design, SEO & Marketing, WhatsApp API Integration, and Hosting Services! Which one interests you? 🚀";
    } else if (message.includes('contact') || message.includes('reach') || message.includes('call')) {
      return "You can reach us at:\n📞 Phone: 9309961065\n📧 Email: nextgencoders75@gmail.com\nOr click the WhatsApp button to chat directly! 💬";
    } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! 👋 How can I assist you today? Feel free to ask about our services, pricing, or contact information!";
    } else if (message.includes('thank')) {
      return "You're welcome! 😊 Feel free to reach out anytime. Have a great day!";
    } else {
      return "Thanks for your message! For detailed information, please call us at 9309961065 or fill out the contact form. Our team will get back to you shortly! 🙂";
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Using FormSubmit.co - Works immediately, no API key needed!
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.mobile);
      formDataToSend.append('date', formData.date);
      formDataToSend.append('message', formData.message);
      formDataToSend.append('_subject', `New Contact Form - ${formData.name}`);
      formDataToSend.append('_captcha', 'false');
      formDataToSend.append('_template', 'table');

      const response = await fetch('https://formsubmit.co/nextgencoders75@gmail.com', {
        method: 'POST',
        body: formDataToSend,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          mobile: '',
          date: new Date().toISOString().split('T')[0],
          message: ''
        });
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Clear status after 5 seconds
      setTimeout(() => setSubmitStatus(''), 5000);
    }
  };

  // Services data with React Icons
  const services = [
    { 
      icon: <FiCode className="w-8 h-8" />, 
      title: 'Web Development', 
      description: 'Custom websites and web applications built with modern technologies',
      color: 'from-indigo-500 via-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-purple-50'
    },
    { 
      icon: <FiSmartphone className="w-8 h-8" />, 
      title: 'App Development', 
      description: 'Native and cross-platform mobile applications for iOS and Android',
      color: 'from-emerald-500 via-teal-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50'
    },
    { 
      icon: <FiLayout className="w-8 h-8" />, 
      title: 'UI/UX Design', 
      description: 'Beautiful and intuitive user interfaces that enhance user experience',
      color: 'from-pink-500 via-rose-500 to-red-500',
      bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50'
    },
    { 
      icon: <FiSearch className="w-8 h-8" />, 
      title: 'SEO & Marketing', 
      description: 'Search engine optimization and digital marketing strategies',
      color: 'from-orange-500 via-amber-500 to-yellow-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-amber-50'
    },
    { 
      icon: <FiMessageCircle className="w-8 h-8" />, 
      title: 'WhatsApp API', 
      description: 'Seamless WhatsApp business integration for customer communication',
      color: 'from-green-500 via-emerald-500 to-teal-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50'
    },
    { 
      icon: <FiGlobe className="w-8 h-8" />, 
      title: 'Hosting Services', 
      description: 'Complete domain registration and hosting solutions',
      color: 'from-blue-500 via-indigo-500 to-purple-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50'
    }
  ];

  const portfolioItems = [
    { 
      id: 1, 
      title: 'E-Commerce Platform', 
      category: 'web', 
      description: 'Full-stack e-commerce solution with payment integration',
      tech: [<FaReact key="react" />, <FaNodeJs key="node" />, <SiMongodb key="mongo" />],
      color: 'from-violet-500 to-purple-600'
    },
    { 
      id: 2, 
      title: 'Fitness Mobile App', 
      category: 'app', 
      description: 'Cross-platform fitness tracking application',
      tech: [<SiFlutter key="flutter" />, <SiFirebase key="firebase" />, <FiCoffee key="ai" />],
      color: 'from-emerald-500 to-teal-600'
    },
    { 
      id: 3, 
      title: 'Corporate Website', 
      category: 'web', 
      description: 'Modern corporate website with CMS integration',
      tech: [<SiNextdotjs key="next" />, <SiTailwindcss key="tailwind" />, <FiLayout key="cms" />],
      color: 'from-blue-500 to-cyan-600'
    },
    { 
      id: 4, 
      title: 'Food Delivery App', 
      category: 'app', 
      description: 'Food ordering and delivery mobile application',
      tech: [<FaMobileAlt key="mobile" />, <SiGraphql key="graphql" />, <SiStripe key="stripe" />],
      color: 'from-orange-500 to-red-600'
    },
    { 
      id: 5, 
      title: 'Dashboard UI', 
      category: 'design', 
      description: 'Analytics dashboard with data visualization',
      tech: [<FaFigma key="figma" />, <FiLayout key="chart" />, <SiFramer key="framer" />],
      color: 'from-pink-500 to-rose-600'
    },
    { 
      id: 6, 
      title: 'Portfolio Website', 
      category: 'web', 
      description: 'Personal portfolio website with animations',
      tech: [<SiNextdotjs key="next2" />, <SiFramer key="motion" />, <FiCode key="css" />],
      color: 'from-indigo-500 to-blue-600'
    }
  ];

  const testimonials = [
    { 
      name: 'Sarah Johnson', 
      role: 'CEO, TechStart', 
      feedback: 'NextGenCoders delivered beyond our expectations. Their attention to detail is remarkable!', 
      rating: 5
    },
    { 
      name: 'Mike Chen', 
      role: 'Founder, FoodieApp', 
      feedback: 'Professional team with excellent communication. Our app launch was a huge success.', 
      rating: 5
    },
    { 
      name: 'Emily Davis', 
      role: 'Marketing Director', 
      feedback: 'The website they built increased our conversions by 40%. Highly recommended!', 
      rating: 5
    }
  ];

  // Floating animation component
  const FloatingElement = ({ children, delay = 0 }) => (
    <div 
      className="animate-float"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 font-sans overflow-hidden relative">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-400/10 via-transparent to-blue-400/10 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)] animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-purple-300/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-300/20 to-transparent rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>
      {/* Navigation */}
      <nav className={`fixed top-4 left-4 right-4 z-50 rounded-2xl transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/30 backdrop-blur-xl shadow-xl border border-white/40' 
          : 'bg-white/20 backdrop-blur-md shadow-2xl border border-white/30'
      }`}>
        <div className="px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3 group">
                {/* Minimalist Logo Design */}
                <div className="relative">
                  <div className={`p-2 rounded-xl transition-all duration-500 ${
                    isScrolled 
                      ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200/50' 
                      : 'bg-white/30 border border-white/50'
                  } hover:scale-105 hover:rotate-3`}>
                    <img 
                      src={logo} 
                      alt="NextGenCoders Logo" 
                      className="h-8 w-auto transition-all duration-300 filter drop-shadow-lg"
                    />
                  </div>
                  {/* Subtle Glow */}
                  <div className={`absolute inset-0 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500 ${
                    isScrolled ? 'bg-indigo-200' : 'bg-white'
                  }`}></div>
                </div>
                
                {/* Clean Typography */}
                <div className={`text-xl font-bold transition-colors duration-500 ${
                  isScrolled 
                    ? 'text-gray-800' 
                    : 'text-white'
                }`}>
                  NextGen<span className={`transition-colors duration-500 ${
                    isScrolled ? 'text-indigo-600' : 'text-cyan-300'
                  }`}>Coders</span>
                </div>
              </div>
            
              {/* Minimal Tab-Style Menu */}
              <div className="hidden md:flex items-center bg-gray-100/50 rounded-full p-1 backdrop-blur-sm">
                {['home', 'about', 'services', 'portfolio', 'testimonials', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                      activeSection === item 
                        ? (isScrolled 
                            ? 'bg-white text-indigo-600 shadow-md' 
                            : 'bg-white/90 text-indigo-600 shadow-lg'
                          )
                        : (isScrolled 
                            ? 'text-gray-600 hover:text-indigo-600 hover:bg-white/50' 
                            : 'text-white/80 hover:text-white hover:bg-white/20'
                          )
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => scrollToSection('contact')}
                className={`hidden md:flex items-center space-x-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                  isScrolled 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg' 
                    : 'bg-white text-indigo-600 hover:bg-gray-50 shadow-lg'
                }`}
              >
                <span>Contact Us</span>
                <FiArrowRight className="w-4 h-4" />
              </button>

              {/* Simple Mobile Menu Button */}
              <button 
                className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
                  isScrolled 
                    ? 'text-gray-600 hover:text-indigo-600 hover:bg-gray-100' 
                    : 'text-white hover:text-gray-200 hover:bg-white/20'
                }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>

            {/* Clean Mobile Menu */}
            {isMenuOpen && (
              <div className={`md:hidden mt-4 p-4 rounded-xl ${
                isScrolled 
                  ? 'bg-white/40 backdrop-blur-md border border-white/50' 
                  : 'bg-white/90 backdrop-blur-md border border-white/50'
              }`}>
                <div className="flex flex-col space-y-2">
                  {['home', 'about', 'services', 'portfolio', 'testimonials', 'contact'].map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item)}
                      className={`text-left px-4 py-3 rounded-lg font-medium transition-colors duration-300 ${
                        activeSection === item 
                          ? 'bg-indigo-600 text-white' 
                          : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                      }`}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  ))}
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="flex items-center justify-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold mt-4 hover:bg-indigo-700 transition-colors duration-300"
                  >
                    <span>Contact Us</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          ))}
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-indigo-900/60 to-purple-900/70"></div>
        </div>
        
        {/* Geometric Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-indigo-400/30 to-purple-400/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-pink-400/30 to-rose-400/30 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
              Building Digital{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
                Experiences
              </span>
            </h1>
          </div>
          
          <div>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
              We specialize in web, app, and digital solutions for growing businesses.
            </p>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group flex items-center space-x-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-400/50 backdrop-blur-sm"
              >
                <span>Get a Free Quote</span>
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button 
                onClick={handleWhatsAppClick}
                className="group flex items-center space-x-3 border-2 border-indigo-500 text-indigo-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white hover:border-transparent transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-indigo-300/50 backdrop-blur-sm bg-white/80"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>Let's Talk on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 4}s`
              }}
            >
              <div className={`w-3 h-3 rounded-full ${
                i % 4 === 0 ? 'bg-violet-400' : 
                i % 4 === 1 ? 'bg-blue-400' : 
                i % 4 === 2 ? 'bg-emerald-400' : 'bg-pink-400'
              } opacity-60`} />
            </div>
          ))}
        </div>

        {/* Slider Navigation Dots */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white shadow-lg scale-125' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-white via-slate-50/50 to-indigo-50/30 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-tl from-blue-200/30 to-indigo-200/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Who We Are
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Crafting digital excellence with innovation and passion
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <p className="text-xl text-slate-700 leading-relaxed">
                We are a team of passionate developers and designers helping businesses go digital with 
                stunning websites, apps, and marketing solutions.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {services.slice(0, 4).map((service, index) => (
                  <div 
                    key={index}
                    className="group p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${service.bgColor} flex items-center justify-center text-slate-700 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      {service.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">{service.title}</h3>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 rounded-3xl transform rotate-1 hover:rotate-0 transition-transform duration-500 shadow-2xl">
                <div className="bg-white rounded-2xl p-8 h-96 flex items-center justify-center relative overflow-hidden">
                  {/* Background tech pattern */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                  <div className="text-center relative z-10">
                    <div className="w-32 h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl shadow-2xl backdrop-blur-sm">
                      <FiCode className="w-12 h-12" />
                    </div>
                    <p className="text-slate-800 text-xl font-semibold">Innovative Team</p>
                    <p className="text-slate-600 mt-2">Passionate about technology</p>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-indigo-100 rounded-full animate-float" style={{ animationDelay: '1s' }} />
                  <div className="absolute bottom-4 left-4 w-6 h-6 bg-purple-100 rounded-full animate-float" style={{ animationDelay: '2s' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-indigo-200/40 to-purple-200/40 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-tl from-pink-200/40 to-rose-200/40 rounded-full blur-2xl animate-float" style={{animationDelay: '1.5s'}}></div>
        </div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive digital solutions to grow your business
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 hover:shadow-2xl hover:bg-white/90 transition-all duration-500 transform hover:-translate-y-4 border border-white/20 relative overflow-hidden shadow-lg"
              >
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center text-white text-2xl mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-6">{service.description}</p>
                  
                  <button className="text-sm font-semibold text-violet-600 hover:text-violet-700 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span>Learn more</span>
                    <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gradient-to-br from-white via-purple-50/20 to-pink-50/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-32 right-32 w-96 h-96 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-32 w-80 h-80 bg-gradient-to-tl from-pink-200/30 to-rose-200/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.8s'}}></div>
        </div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Our Work
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Showcasing our latest projects and innovations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <div 
                key={item.id}
                className="group bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:bg-white/90 transition-all duration-500 transform hover:-translate-y-2 border border-white/20"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className={`w-full h-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-4xl relative`}>
                    {/* Subtle tech pattern overlay */}
                    <div 
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: item.category === 'web' 
                          ? `url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` 
                          : item.category === 'app'
                          ? `url('https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`
                          : `url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                    <div className="relative z-10">
                      {item.category === 'web' ? <FiGlobe className="w-12 h-12" /> : 
                       item.category === 'app' ? <FiSmartphone className="w-12 h-12" /> : 
                       <FiLayout className="w-12 h-12" />}
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 space-y-3">
                      <button className="bg-white text-slate-800 px-6 py-2 rounded-full font-semibold hover:bg-slate-100 transition-colors duration-300 flex items-center space-x-2">
                        <span>View Live</span>
                        <FiArrowRight className="w-4 h-4" />
                      </button>
                      <div className="flex justify-center space-x-2">
                        {item.tech.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-white/90 text-slate-700 p-2 rounded-lg text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-purple-50/40 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-16 left-16 w-72 h-72 bg-gradient-to-br from-violet-200/40 to-purple-200/40 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-16 right-16 w-88 h-88 bg-gradient-to-tl from-blue-200/40 to-indigo-200/40 rounded-full blur-3xl animate-float" style={{animationDelay: '2.2s'}}></div>
        </div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Trusted by businesses worldwide
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 hover:shadow-xl hover:bg-white/90 transition-all duration-500 transform hover:-translate-y-2 border border-white/20 relative shadow-lg"
              >
                <div className="text-4xl text-violet-100 absolute top-4 right-4">❝</div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="text-amber-400 w-5 h-5 fill-current" />
                  ))}
                </div>
                
                <p className="text-slate-700 text-lg italic mb-6 relative z-10">
                  "{testimonial.feedback}"
                </p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4 shadow-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-slate-800 font-semibold">{testimonial.name}</p>
                    <p className="text-slate-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-white via-indigo-50/20 to-purple-50/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-24 right-24 w-80 h-80 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-24 left-24 w-72 h-72 bg-gradient-to-tl from-indigo-200/30 to-blue-200/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.2s'}}></div>
        </div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Let's discuss your next project
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-xl hover:bg-white/90 transition-all duration-300">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Contact Info</h3>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-violet-600">
                      <FiPhone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm">Phone</p>
                      <p className="text-slate-800 font-semibold">9309961065</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                      <FiMail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm">Email</p>
                      <p className="text-slate-800 font-semibold">nextgencoders75@gmail.com</p>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={handleWhatsAppClick}
                  className="mt-8 w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-200 flex items-center justify-center space-x-2"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
              
              {/* Social Links */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-xl hover:bg-white/90 transition-all duration-300">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Follow Us</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { name: 'Instagram', icon: <FiInstagram className="w-6 h-6" />, color: 'from-pink-500 to-rose-600' },
                    { name: 'LinkedIn', icon: <FiLinkedin className="w-6 h-6" />, color: 'from-blue-500 to-cyan-600' },
                    { name: 'GitHub', icon: <FiGithub className="w-6 h-6" />, color: 'from-slate-700 to-slate-900' }
                  ].map((social, index) => (
                    <button 
                      key={social.name}
                      className={`group bg-gradient-to-r ${social.color} text-white p-4 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center space-y-2`}
                    >
                      {social.icon}
                      <span className="text-sm font-medium">{social.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-xl hover:bg-white/90 transition-all duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-slate-700 block mb-2 font-semibold">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/70 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 shadow-sm"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 block mb-2 font-semibold">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/70 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 shadow-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-slate-700 block mb-2 font-semibold">Mobile Number</label>
                    <input 
                      type="tel" 
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/70 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 shadow-sm"
                      placeholder="Your Mobile Number"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 block mb-2 font-semibold">Date</label>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      readOnly
                      className="w-full bg-white/70 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 shadow-sm cursor-not-allowed"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-slate-700 block mb-2 font-semibold">Message</label>
                  <textarea 
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/70 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 resize-none shadow-sm"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                
                {submitStatus === 'success' && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-2xl">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-2xl">
                    ✗ Failed to send message. Please try again or contact us directly at nextgencoders75@gmail.com
                  </div>
                )}
                
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-300/50 flex items-center justify-center space-x-2 group backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-900 py-12 text-white relative overflow-hidden">
        {/* Footer Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src={logo} 
                alt="NextGenCoders Logo" 
                className="h-8 w-auto transition-all duration-300 drop-shadow-lg hover:scale-105"
              />
              <div className="text-2xl font-bold">
                NextGen<span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Coders</span>
              </div>
            </div>
            
            <div className="flex space-x-6 mb-4 md:mb-0">
              {['home', 'services', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-slate-300 hover:text-indigo-400 transition-colors duration-300 relative group"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="flex space-x-4">
              {[
                <FiInstagram key="insta" className="w-5 h-5" />,
                <FiLinkedin key="linkedin" className="w-5 h-5" />,
                <FiGithub key="github" className="w-5 h-5" />
              ].map((icon, index) => (
                <button 
                  key={index}
                  className="w-10 h-10 bg-slate-700/80 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-110 border border-slate-600/50"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-8 pt-8 text-center">
            <p className="text-slate-400">
              © 2025 NextGenCoders. All Rights Reserved
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-32 right-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-4 rounded-2xl shadow-2xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-110 z-40 group backdrop-blur-sm border border-white/20"
      >
        <FiArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
      </button>

      {/* Chatbot Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {/* Chat Window */}
        {isChatOpen && (
          <div className="mb-4 bg-white rounded-3xl shadow-2xl w-96 h-[500px] flex flex-col overflow-hidden border-2 border-indigo-200 animate-slideUp">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center relative shadow-lg overflow-hidden border-2 border-white/50">
                  {/* AI Chatbot Avatar Image */}
                  <img 
                    src="https://api.dicebear.com/7.x/bottts/svg?seed=nextgencoders&backgroundColor=818cf8&eyes=bulging&mouth=smile01" 
                    alt="AI Assistant" 
                    className="w-full h-full object-cover"
                  />
                  <FiZap className="w-3 h-3 absolute bottom-0 right-0 text-yellow-400 animate-pulse drop-shadow-lg" />
                </div>
                <div>
                  <h3 className="text-white font-bold flex items-center gap-1">
                    AI Assistant
                    <FiZap className="w-3 h-3 text-yellow-300" />
                  </h3>
                  <p className="text-white/80 text-xs">Online - Powered by NextGenCoders</p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-all duration-300"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-slate-50 to-indigo-50">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                        : 'bg-white text-slate-800 shadow-md border border-slate-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{msg.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.sender === 'user' ? 'text-white/70' : 'text-slate-500'
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="p-2 bg-white border-t border-slate-200 flex gap-2 overflow-x-auto">
              <button
                onClick={() => {
                  const msg = 'What services do you offer?';
                  const userMessage = {
                    text: msg,
                    sender: 'user',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  };
                  setChatMessages(prev => [...prev, userMessage]);
                  setTimeout(() => {
                    const botResponse = getBotResponse(msg.toLowerCase());
                    setChatMessages(prev => [...prev, {
                      text: botResponse,
                      sender: 'bot',
                      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }]);
                  }, 1000);
                }}
                className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs whitespace-nowrap hover:bg-indigo-200 transition-all duration-300"
              >
                Our Services
              </button>
              <button
                onClick={() => {
                  const msg = 'What is your pricing?';
                  const userMessage = {
                    text: msg,
                    sender: 'user',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  };
                  setChatMessages(prev => [...prev, userMessage]);
                  setTimeout(() => {
                    const botResponse = getBotResponse(msg.toLowerCase());
                    setChatMessages(prev => [...prev, {
                      text: botResponse,
                      sender: 'bot',
                      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }]);
                  }, 1000);
                }}
                className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs whitespace-nowrap hover:bg-purple-200 transition-all duration-300"
              >
                Pricing
              </button>
              <button
                onClick={() => {
                  const msg = 'How can I contact you?';
                  const userMessage = {
                    text: msg,
                    sender: 'user',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  };
                  setChatMessages(prev => [...prev, userMessage]);
                  setTimeout(() => {
                    const botResponse = getBotResponse(msg.toLowerCase());
                    setChatMessages(prev => [...prev, {
                      text: botResponse,
                      sender: 'bot',
                      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }]);
                  }, 1000);
                }}
                className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs whitespace-nowrap hover:bg-pink-200 transition-all duration-300"
              >
                Contact
              </button>
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white border-t border-slate-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                  placeholder="Type your message..."
                  className="flex-1 bg-slate-100 border border-slate-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
                />
                <button
                  onClick={handleChatSend}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-3 rounded-full hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Chatbot Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white p-1 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 group backdrop-blur-sm border-3 border-white/30 relative overflow-visible"
        >
          {isChatOpen ? (
            <div className="w-14 h-14 flex items-center justify-center">
              <FiX className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </div>
          ) : (
            <div className="relative w-14 h-14">
              {/* AI Chatbot Avatar Circle */}
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center relative overflow-hidden shadow-inner">
                {/* Robot Avatar Image */}
                <img 
                  src="https://api.dicebear.com/7.x/bottts/svg?seed=nextgencoders&backgroundColor=818cf8&eyes=bulging&mouth=smile01" 
                  alt="Chatbot" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              {/* Online Indicator with Lightning */}
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse border-2 border-white shadow-lg flex items-center justify-center">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
              </span>
              {/* AI Power Badge */}
              <div className="absolute -bottom-1 -left-1 bg-yellow-400 rounded-full p-1 border-2 border-white shadow-lg">
                <FiZap className="w-2.5 h-2.5 text-yellow-900" />
              </div>
            </div>
          )}
        </button>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        /* 3D Navbar Effects */
        .hover\:shadow-3xl:hover {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1);
        }
        
        .hover\:shadow-4xl:hover {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        
        /* Enhanced Transform GPU */
        .transform-gpu {
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
          perspective: 1000px;
        }
        
        /* Gradient Animation */
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientShift 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;