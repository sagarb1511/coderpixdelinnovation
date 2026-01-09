import React, { useState, useMemo, useCallback } from 'react';
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock, 
  FaFacebook, 
  FaInstagram, 
  FaTwitter, 
  FaLinkedin,
  FaPaperPlane,
  FaUser,
  FaMobileAlt,
  FaQuestionCircle,
  FaShoppingCart,
  FaHospital,
  FaAppleAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaBookmark,
  FaWhatsapp,
  FaMapMarkedAlt,
  FaDirections,
  FaArrowRight,
  FaBolt,
  FaHeadset,
  FaAmbulance,
  FaUserMd,
  FaVideo,
  FaCalendarAlt,
  FaHeartbeat,
  FaCloudUploadAlt,
  FaShieldAlt,
  FaRocket,
  FaGlobe
} from 'react-icons/fa';
import { 
  GiHealthNormal,
  GiDoctorFace,
  GiStethoscope,
  GiHospitalCross
} from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { MdEmergency, MdLocationPin } from 'react-icons/md';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeForm, setActiveForm] = useState('general');
  const [showSuccess, setShowSuccess] = useState(false);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const slideIn = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  // Contact information
  const contactInfo = useMemo(() => [
    {
      id: 1,
      title: "Our Location",
      description: "Healthcare Street, Medical Complex\nMumbai - 400001, Maharashtra, India",
      icon: <FaMapMarkerAlt />,
      color: "from-blue-500 to-cyan-500",
      gradient: "bg-gradient-to-r from-blue-500 to-cyan-500",
      action: "Get Directions",
      actionColor: "from-blue-500 to-cyan-500",
      emergency: false
    },
    {
      id: 2,
      title: "Emergency Contact",
      description: "24/7 Emergency: +91 98765 43210\nGeneral Inquiries: +91 22 1234 5678",
      icon: <FaPhoneAlt />,
      color: "from-red-500 to-pink-500",
      gradient: "bg-gradient-to-r from-red-500 to-pink-500",
      action: "Call Now",
      actionColor: "from-red-500 to-pink-500",
      emergency: true
    },
    {
      id: 3,
      title: "Email Support",
      description: "Support: support@medcare.com\nInformation: info@medcare.com\nPartners: partner@medcare.com",
      icon: <FaEnvelope />,
      color: "from-green-500 to-emerald-500",
      gradient: "bg-gradient-to-r from-green-500 to-emerald-500",
      action: "Send Email",
      actionColor: "from-green-500 to-emerald-500",
      emergency: false
    },
    {
      id: 4,
      title: "Working Hours",
      description: "Monday - Saturday: 8:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM\nEmergency: 24/7 Available",
      icon: <FaClock />,
      color: "from-purple-500 to-violet-500",
      gradient: "bg-gradient-to-r from-purple-500 to-violet-500",
      action: "View Schedule",
      actionColor: "from-purple-500 to-violet-500",
      emergency: false
    }
  ], []);

  // Contact methods
  const contactMethods = [
    {
      id: 'general',
      title: 'General Inquiry',
      description: 'Questions about services or general information',
      icon: <FaQuestionCircle />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'emergency',
      title: 'Emergency Support',
      description: 'Medical emergencies requiring immediate attention',
      icon: <FaAmbulance />,
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 'appointment',
      title: 'Appointment Booking',
      description: 'Schedule doctor consultations or hospital visits',
      icon: <FaCalendarAlt />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'technical',
      title: 'Technical Support',
      description: 'Website, app, or platform-related issues',
      icon: <FaMobileAlt />,
      color: 'from-purple-500 to-violet-500'
    }
  ];

  // FAQ data
  const faqItems = useMemo(() => [
    {
      id: 1,
      question: "How can I order healthcare products?",
      answer: "You can browse our healthcare products section, add items to cart, and proceed to checkout. We accept online payments and offer secure delivery across India.",
      icon: <FaShoppingCart />,
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: 2,
      question: "How to book doctor appointments online?",
      answer: "Visit our Hospital section, select your preferred doctor, choose a time slot, and confirm your appointment. You'll receive confirmation via SMS and email.",
      icon: <FaUserMd />,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit/debit cards, UPI, Net Banking, and digital wallets. All transactions are secured with 256-bit SSL encryption.",
      icon: <FaShieldAlt />,
      color: "from-teal-500 to-cyan-500"
    },
    {
      id: 4,
      question: "How to access emergency services?",
      answer: "Call our 24/7 emergency number: +91 98765 43210 or use the emergency contact form. Our response team will assist you immediately.",
      icon: <MdEmergency />,
      color: "from-red-500 to-pink-500"
    },
    {
      id: 5,
      question: "Are teleconsultations available?",
      answer: "Yes, we offer video consultations with certified doctors. Book through our platform and connect via secure video call from home.",
      icon: <FaVideo />,
      color: "from-purple-500 to-violet-500"
    },
    {
      id: 6,
      question: "How do I track my order?",
      answer: "Once your order is shipped, you'll receive a tracking number via SMS and email. You can also track orders from your account dashboard.",
      icon: <FaRocket />,
      color: "from-orange-500 to-yellow-500"
    }
  ], []);

  // Social media links
  const socialMedia = useMemo(() => [
    { 
      id: 1, 
      name: 'Facebook', 
      icon: <FaFacebook />, 
      color: 'from-blue-600 to-blue-700', 
      link: '#',
      description: 'Health tips & updates'
    },
    { 
      id: 2, 
      name: 'Instagram', 
      icon: <FaInstagram />, 
      color: 'from-pink-600 to-rose-600', 
      link: '#',
      description: 'Visual health guides'
    },
    { 
      id: 3, 
      name: 'Twitter', 
      icon: <FaTwitter />, 
      color: 'from-blue-400 to-cyan-400', 
      link: '#',
      description: 'Quick updates & news'
    },
    { 
      id: 4, 
      name: 'LinkedIn', 
      icon: <FaLinkedin />, 
      color: 'from-blue-800 to-indigo-800', 
      link: '#',
      description: 'Professional network'
    },
    { 
      id: 5, 
      name: 'WhatsApp', 
      icon: <FaWhatsapp />, 
      color: 'from-green-500 to-emerald-500', 
      link: '#',
      description: 'Quick chat support'
    }
  ], []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call with animation
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1500);
  }, []);

  const handleEmergencyCall = useCallback(() => {
    const emergencyBtn = document.getElementById('emergency-call-btn');
    if (emergencyBtn) {
      emergencyBtn.classList.add('animate-pulse');
      setTimeout(() => {
        window.open('tel:+919876543210');
        emergencyBtn.classList.remove('animate-pulse');
      }, 500);
    }
  }, []);

  const handleOpenMaps = useCallback(() => {
    window.open('https://www.google.com/maps?q=Healthcare+Street+Mumbai', '_blank');
  }, []);

  const handleQuickAction = useCallback((action) => {
    switch(action) {
      case 'whatsapp':
        window.open('https://wa.me/919876543210', '_blank');
        break;
      case 'email':
        window.location.href = 'mailto:support@medcare.com';
        break;
      case 'video':
        alert('Video consultation booking modal would open here');
        break;
      default:
        break;
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 right-4 z-50 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center"
          >
            <FaCheckCircle className="mr-3 text-xl" />
            <div>
              <p className="font-bold">Message Sent Successfully!</p>
              <p className="text-sm opacity-90">We'll contact you within 24 hours</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-[50vh] lg:min-h-[60vh] overflow-hidden bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-400"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-white/20 rounded-full"
              initial={{ y: -100, x: Math.random() * 100 }}
              animate={{ 
                y: 800,
                x: Math.random() * 100 - 50,
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              style={{
                left: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>

        <div className="relative h-full flex items-center py-8 lg:py-12 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center mb-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <div className="mr-3">
                  <FaHeadset className="text-white text-xl" />
                </div>
                <span className="font-semibold text-white">24/7 Healthcare Support</span>
              </div>

              <h1 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Get in <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">Touch</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto lg:mx-0">
                Your health is our priority. Contact us anytime for support, inquiries, or emergency assistance.
              </p>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <motion.button
                  id="emergency-call-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEmergencyCall}
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg flex items-center"
                >
                  <FaAmbulance className="mr-3" />
                  Emergency Call
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveForm('appointment')}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg flex items-center"
                >
                  <FaCalendarAlt className="mr-3" />
                  Book Appointment
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleQuickAction('whatsapp')}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg flex items-center"
                >
                  <FaWhatsapp className="mr-3" />
                  WhatsApp Chat
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="py-8 lg:py-12 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Contact Information Cards */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-12 lg:mb-16"
          >
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                How to Reach Us
              </h2>
              <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Multiple ways to connect with our healthcare team
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {contactInfo.map((info) => (
                <motion.div
                  key={info.id}
                  variants={scaleIn}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200"
                >
                  <div className="p-6">
                    <div className={`bg-gradient-to-r ${info.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                      <div className="text-white text-2xl">
                        {info.icon}
                      </div>
                    </div>

                    <h3 className="font-bold text-gray-800 text-lg lg:text-xl mb-3 text-center">
                      {info.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm lg:text-base mb-6 text-center whitespace-pre-line">
                      {info.description}
                    </p>

                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={info.id === 2 ? handleEmergencyCall : info.id === 1 ? handleOpenMaps : undefined}
                        className={`w-full bg-gradient-to-r ${info.actionColor} text-white px-4 py-3 rounded-xl hover:shadow-lg transition-all font-medium`}
                      >
                        {info.action}
                      </motion.button>

                      {info.emergency && (
                        <div className="bg-gradient-to-r from-red-50 to-pink-50 p-3 rounded-lg">
                          <div className="flex items-center justify-center">
                            <FaBolt className="text-red-500 mr-2" />
                            <span className="text-red-600 font-bold">24/7 Available</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact Form & Methods */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Contact Methods */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Choose Your Contact Method</h3>
              
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <motion.button
                    key={method.id}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveForm(method.id)}
                    className={`w-full p-4 rounded-xl border transition-all duration-300 ${
                      activeForm === method.id
                        ? `bg-gradient-to-r ${method.color} bg-opacity-10 border-${method.color.split(' ')[2]}`
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`bg-gradient-to-r ${method.color} w-12 h-12 rounded-xl flex items-center justify-center mr-4`}>
                        <div className="text-white text-xl">
                          {method.icon}
                        </div>
                      </div>
                      <div className="text-left">
                        <h4 className="font-bold text-gray-800 text-lg">{method.title}</h4>
                        <p className="text-gray-600 text-sm">{method.description}</p>
                      </div>
                      <FaArrowRight className={`ml-auto transition-transform ${
                        activeForm === method.id ? 'text-indigo-600' : 'text-gray-400'
                      }`} />
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Quick Contact */}
              <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <h4 className="font-bold text-gray-800 mb-4">Quick Contact Options</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleQuickAction('whatsapp')}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center"
                  >
                    <FaWhatsapp className="mr-2" />
                    WhatsApp
                  </button>
                  <button
                    onClick={() => handleQuickAction('email')}
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center"
                  >
                    <FaEnvelope className="mr-2" />
                    Email
                  </button>
                  <button
                    onClick={() => handleQuickAction('video')}
                    className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center"
                  >
                    <FaVideo className="mr-2" />
                    Video Call
                  </button>
                  <button
                    onClick={() => window.open('tel:+912212345678')}
                    className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center"
                  >
                    <FaPhoneAlt className="mr-2" />
                    Call Now
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 lg:p-8"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {activeForm === 'emergency' ? 'Emergency Contact Form' : 
                   activeForm === 'appointment' ? 'Book Appointment' :
                   activeForm === 'technical' ? 'Technical Support' : 'Send Message'}
                </h3>
                <p className="text-gray-600">
                  {activeForm === 'emergency' ? 'For immediate medical assistance' :
                   activeForm === 'appointment' ? 'Schedule your consultation' :
                   activeForm === 'technical' ? 'Report technical issues' :
                   'We respond within 24 hours'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all bg-white"
                    >
                      <option value="">Select a subject</option>
                      {activeForm === 'emergency' && (
                        <>
                          <option value="medical">Medical Emergency</option>
                          <option value="accident">Accident</option>
                          <option value="critical">Critical Condition</option>
                        </>
                      )}
                      {activeForm === 'appointment' && (
                        <>
                          <option value="doctor">Doctor Consultation</option>
                          <option value="checkup">Health Checkup</option>
                          <option value="specialist">Specialist Appointment</option>
                        </>
                      )}
                      <option value="product">Healthcare Products</option>
                      <option value="general">General Inquiry</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Your Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all resize-none"
                    placeholder={
                      activeForm === 'emergency' ? 'Describe the emergency situation in detail...' :
                      activeForm === 'appointment' ? 'Briefly describe your health concern...' :
                      'Please describe your query in detail...'
                    }
                  ></textarea>
                </div>

                {activeForm === 'emergency' && (
                  <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-xl border border-red-200">
                    <div className="flex items-center">
                      <MdEmergency className="text-red-500 text-2xl mr-3" />
                      <div>
                        <p className="text-red-700 font-bold">Emergency Alert</p>
                        <p className="text-red-600 text-sm">
                          If this is a life-threatening emergency, please call our 24/7 helpline immediately.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex-1 bg-gradient-to-r ${
                      activeForm === 'emergency' ? 'from-red-500 to-pink-500' :
                      activeForm === 'appointment' ? 'from-green-500 to-emerald-500' :
                      'from-teal-500 to-emerald-500'
                    } text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl transition-all flex items-center justify-center`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="mr-3" />
                        {activeForm === 'emergency' ? 'Send Emergency Alert' :
                         activeForm === 'appointment' ? 'Book Appointment' : 'Send Message'}
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* FAQ Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Frequently Asked Questions
              </h2>
              <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Quick answers to common questions about our services
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {faqItems.map((faq) => (
                <motion.div
                  key={faq.id}
                  variants={scaleIn}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                >
                  <div className="p-6">
                    <div className="flex items-start mb-4">
                      <div className={`bg-gradient-to-r ${faq.color} w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0`}>
                        <div className="text-white text-xl">
                          {faq.icon}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-lg mb-2">{faq.question}</h4>
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    </div>
                    <button className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center text-sm">
                      <FaQuestionCircle className="mr-2" />
                      Learn more
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* Social Media & Location */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 lg:p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Connect With Us</h3>
              <p className="text-gray-300 mb-8">
                Follow us on social media for health tips, updates, and wellness advice
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {socialMedia.map((social) => (
                  <motion.a
                    key={social.id}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className={`bg-gradient-to-r ${social.color} rounded-xl p-4 text-center hover:shadow-2xl transition-all`}
                  >
                    <div className="text-2xl mb-2">{social.icon}</div>
                    <div className="text-sm font-medium">{social.name}</div>
                    <div className="text-xs text-white/70 mt-1">{social.description}</div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Location Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
            >
              <div className="h-64 bg-gradient-to-br from-blue-50 to-cyan-50 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-white p-6 rounded-xl shadow-2xl max-w-xs"
                  >
                    <div className="flex items-center mb-4">
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-12 h-12 rounded-xl flex items-center justify-center mr-3">
                        <FaMapMarkerAlt className="text-white text-xl" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">Our Location</h4>
                        <p className="text-gray-600 text-sm">Healthcare Street, Mumbai</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleOpenMaps}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center"
                    >
                      <FaDirections className="mr-3" />
                      Get Directions
                    </motion.button>
                  </motion.div>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="font-bold text-gray-800 mb-4">Reach Us Easily</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex items-center mb-2">
                      <FaMapMarkedAlt className="text-blue-500 mr-2" />
                      <span className="font-medium">Nearest Metro</span>
                    </div>
                    <p className="text-gray-600 text-sm">Medical Complex Metro (5 mins walk)</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex items-center mb-2">
                      <FaMapMarkedAlt className="text-green-500 mr-2" />
                      <span className="font-medium">Bus Stop</span>
                    </div>
                    <p className="text-gray-600 text-sm">Healthcare Street (Opposite)</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Emergency CTA */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl lg:rounded-3xl p-6 lg:p-8 text-white shadow-2xl"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="mb-6 lg:mb-0 lg:mr-8">
                <div className="flex items-center mb-4">
                  <FaAmbulance className="text-3xl mr-3 animate-pulse" />
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold">Medical Emergency?</h3>
                    <p className="text-white/90">Immediate assistance available 24/7</p>
                  </div>
                </div>
                <p className="text-white/80">
                  Don't wait. Contact our emergency response team immediately for critical medical situations.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleEmergencyCall}
                  className="bg-white text-red-600 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg flex items-center justify-center"
                >
                  <FaAmbulance className="mr-3" />
                  Emergency Call Now
                </button>
                <button
                  onClick={() => setActiveForm('emergency')}
                  className="bg-white/20 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:bg-white/30 transition-all border border-white/30"
                >
                  <FaHeadset className="mr-3" />
                  Emergency Form
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Emergency Button */}
      <motion.button
        id="emergency-call-btn"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleEmergencyCall}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-red-500 to-pink-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <FaAmbulance className="text-2xl" />
      </motion.button>
    </div>
  );
};

export default ContactUs;