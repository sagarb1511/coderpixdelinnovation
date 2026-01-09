

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaShoppingCart, FaHospital, FaAppleAlt, FaBookMedical, FaStar,
  FaCheckCircle, FaShieldAlt, FaCreditCard, FaUserMd, FaArrowLeft,
  FaArrowRight, FaMapMarkerAlt, FaPhoneAlt, FaClock, FaHeart,
  FaTruck, FaLeaf, FaBrain, FaMobileAlt, FaBolt, FaRocket
} from 'react-icons/fa';
import {
  GiMedicinePills, GiStethoscope, GiHeartBeats, GiHealthPotion,
  GiDoctorFace, GiMedicalPackAlt, GiFruitBowl, GiHealthNormal
} from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMdFitness } from 'react-icons/io';

const HomePage = () => {
  const navigate = useNavigate();
  // State for slider
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const observerRef = useRef();

  // Enhanced slides data
  const slides = [
    {
      id: 1,
      title: "Your Complete Healthcare Solution",
      subtitle: "Medicines | Equipment | Supplements",
      description: "Premium healthcare products delivered to your doorstep",
      buttonText: "Shop Now",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      bgColor: "from-blue-600 via-teal-500 to-emerald-500",
      icon: <GiMedicinePills />,
      animation: "fadeIn"
    },
    {
      id: 2,
      title: "Expert Medical Care",
      subtitle: "City General Hospital",
      description: "24x7 Emergency & Specialized Care",
      buttonText: "View Hospital",
      image: "https://images.unsplash.com/photo-1586773860418-dc22f8b874bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      bgColor: "from-emerald-600 via-green-500 to-teal-400",
      icon: <FaHospital />,
      animation: "slideIn"
    },
    {
      id: 3,
      title: "Personalized Diet Plans",
      subtitle: "Diabetes | Heart Health | Weight Management",
      description: "Nutritionist-approved meal plans",
      buttonText: "View Plans",
      image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      bgColor: "from-purple-600 via-pink-500 to-rose-400",
      icon: <FaAppleAlt />,
      animation: "zoomIn"
    }
  ];

  // Featured products data
  const featuredProducts = [
    {
      id: 1,
      name: "Digital Thermometer",
      price: "₹899",
      originalPrice: "₹1299",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Equipment",
      badge: "30% OFF",
      color: "bg-blue-100"
    },
    {
      id: 2,
      name: "Blood Pressure Monitor",
      price: "₹1,499",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Equipment",
      badge: "BEST SELLER",
      color: "bg-teal-100"
    },
    {
      id: 3,
      name: "Vitamin D Supplements",
      price: "₹599",
      originalPrice: "₹899",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1584017911778-d4b0f3b6d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Supplements",
      badge: "NEW",
      color: "bg-amber-100"
    },
    {
      id: 4,
      name: "Hand Sanitizer Pack",
      price: "₹249",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Medicines",
      badge: "LIMITED",
      color: "bg-purple-100"
    }
  ];

  // Hospital data
  const hospital = {
    name: "City General Hospital",
    address: "123 Medical Street, Healthcare City, Mumbai - 400001",
    phone: "+91 22 1234 5678",
    emergency: true,
    departments: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Surgery", "Emergency Care"],
    rating: 4.8,
    reviews: "2.4k",
    image: "https://images.unsplash.com/photo-1516549655669-df6618de8bcf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    timings: "24/7 Emergency, OPD: 8 AM - 8 PM",
    specialists: 45,
    beds: 200
  };

  // Diet plans data
  const dietPlans = [
    {
      id: 1,
      name: "Diabetes Control",
      description: "Customized meal plans for sugar management",
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-red-100 to-pink-100",
      icon: <FaHeart className="text-red-500" />,
      duration: "4 Weeks"
    },
    {
      id: 2,
      name: "Blood Pressure",
      description: "Low sodium balanced diet plans",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-blue-100 to-indigo-100",
      icon: <GiHeartBeats className="text-blue-500" />,
      duration: "6 Weeks"
    },
    {
      id: 3,
      name: "Heart Health",
      description: "Heart-friendly nutrition plans",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-pink-100 to-rose-100",
      icon: <FaHeart className="text-pink-500" />,
      duration: "8 Weeks"
    },
    {
      id: 4,
      name: "Weight Loss",
      description: "Calorie-controlled healthy plans",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-green-100 to-emerald-100",
      icon: <IoMdFitness className="text-green-500" />,
      duration: "12 Weeks"
    }
  ];

  // E-books data
  const ebooks = [
    {
      id: 1,
      title: "Heart Health Guide",
      author: "Dr. Sarah Johnson",
      type: "Free",
      pages: "120 Pages",
      rating: 4.9,
      cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Cardiology"
    },
    {
      id: 2,
      title: "Diabetes Management",
      author: "Dr. Michael Chen",
      type: "Paid",
      price: "₹499",
      pages: "180 Pages",
      rating: 4.7,
      cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Endocrinology"
    },
    {
      id: 3,
      title: "Mental Wellness",
      author: "Dr. Priya Sharma",
      type: "Free",
      pages: "95 Pages",
      rating: 4.8,
      cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Psychology"
    }
  ];

  // Features data
  const features = [
    {
      id: 1,
      title: "Trusted Products",
      description: "Verified & quality checked healthcare products",
      icon: <FaCheckCircle />,
      color: "text-green-500",
      gradient: "from-green-400 to-emerald-500",
      delay: 0.1
    },
    {
      id: 2,
      title: "Expert Hospital",
      description: "Partnered with top-rated medical facility",
      icon: <FaHospital />,
      color: "text-blue-500",
      gradient: "from-blue-400 to-cyan-500",
      delay: 0.2
    },
    {
      id: 3,
      title: "Diet Plans",
      description: "Nutritionist-approved personalized plans",
      icon: <FaUserMd />,
      color: "text-purple-500",
      gradient: "from-purple-400 to-violet-500",
      delay: 0.3
    },
    {
      id: 4,
      title: "Secure Payment",
      description: "100% safe & encrypted transactions",
      icon: <FaCreditCard />,
      color: "text-teal-500",
      gradient: "from-teal-400 to-emerald-500",
      delay: 0.4
    },
    {
      id: 5,
      title: "Easy Access",
      description: "Simple & intuitive platform",
      icon: <FaMobileAlt />,
      color: "text-orange-500",
      gradient: "from-orange-400 to-amber-500",
      delay: 0.5
    },
    {
      id: 6,
      title: "Fast Delivery",
      description: "Quick doorstep delivery",
      icon: <FaTruck />,
      color: "text-red-500",
      gradient: "from-red-400 to-rose-500",
      delay: 0.6
    }
  ];

  // Statistics data
  const stats = [
    { id: 1, value: "10K+", label: "Happy Customers", icon: <FaHeart />, color: "text-red-500" },
    { id: 2, value: "500+", label: "Products", icon: <GiMedicinePills />, color: "text-blue-500" },
    { id: 3, value: "45+", label: "Specialists", icon: <GiDoctorFace />, color: "text-green-500" },
    { id: 4, value: "24/7", label: "Support", icon: <FaBolt />, color: "text-yellow-500" }
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const slideIn = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Slider navigation
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Hero Slider Section with Enhanced Animations */}
      <section className="relative h-[700px] overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => (
            index === currentSlide && (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                {/* Background with Parallax Effect */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-fixed"
                  style={{ backgroundImage: `url('${slide.image}')` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor} bg-opacity-90`}></div>
                </div>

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
                        rotate: 360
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

                <div className="relative h-full flex items-center justify-center p-8">
                  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    <motion.div
                      initial={{ opacity: 0, x: -100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="text-white text-center md:text-left mb-8 md:mb-0 md:w-1/2"
                    >
                      <div className="inline-flex items-center mb-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <div className="mr-3 animate-pulse">
                          {slide.icon}
                        </div>
                        <span className="font-semibold">Premium Healthcare</span>
                      </div>
                      <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                        {slide.title.split(' ').map((word, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="inline-block mr-3"
                          >
                            {word}
                          </motion.span>
                        ))}
                      </h1>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-2xl md:text-3xl mb-6 font-light"
                      >
                        {slide.subtitle}
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="text-xl mb-8 text-white/90"
                      >
                        {slide.description}
                      </motion.p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-gray-800 px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition duration-300 shadow-2xl hover:shadow-3xl relative overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center">
                          {slide.buttonText}
                          <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                      </motion.button>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="md:w-1/2 flex justify-center"
                    >
                      <div className="relative">
                        <div className="w-80 h-80 md:w-96 md:h-96 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-8 border-white/30 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent animate-pulse"></div>
                          <GiStethoscope className="text-white text-9xl relative z-10" />
                        </div>
                        {/* Floating Elements */}
                        <motion.div
                          animate={{
                            y: [0, -20, 0],
                            rotate: [0, 10, 0]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute -top-4 -left-4 bg-white rounded-2xl p-6 shadow-2xl"
                        >
                          <GiHeartBeats className="text-5xl text-red-500" />
                        </motion.div>
                        <motion.div
                          animate={{
                            y: [0, 20, 0],
                            rotate: [0, -10, 0]
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.5
                          }}
                          className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-2xl"
                        >
                          <GiHealthPotion className="text-5xl text-blue-500" />
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Slider Controls */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevSlide}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-4 rounded-full transition duration-300 backdrop-blur-sm shadow-xl"
        >
          <FaArrowLeft size={28} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextSlide}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-4 rounded-full transition duration-300 backdrop-blur-sm shadow-xl"
        >
          <FaArrowRight size={28} />
        </motion.button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-4"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`text-4xl mb-3 ${stat.color}`}>
                  {stat.icon}
                </div>
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-gray-800 mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: stat.id * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Platform Section */}
      <section className="py-20 px-4 md:px-8" id="about-section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleIn}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent"
            >
              Your Complete Health Ecosystem
            </motion.h2>
            <div className="w-24 h-2 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-8 rounded-full"></div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              A revolutionary platform combining medical products, expert care, and personalized wellness solutions
            </motion.p>
          </div>

          <div className="bg-gradient-to-br from-white to-blue-50 p-8 md:p-12 rounded-3xl shadow-2xl border border-blue-100 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200 rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-200 rounded-full opacity-10 blur-3xl"></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center">
              <div className="lg:w-1/2 mb-10 lg:mb-0 lg:pr-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-bold text-gray-800">One Platform, Complete Care</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    <span className="font-bold text-blue-600">MedCare Platform</span> brings together everything you need for comprehensive healthcare management. From{" "}
                    <span className="font-bold text-teal-600">verified medical products</span> to{" "}
                    <span className="font-bold text-purple-600">specialist consultations</span>,{" "}
                    <span className="font-bold text-green-600">personalized diet plans</span>, and{" "}
                    <span className="font-bold text-indigo-600">educational resources</span> - all seamlessly integrated.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["Telemedicine", "Home Delivery", "24/7 Support", "Insurance", "AI Health Assistant"].map((feature, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 rounded-full font-medium border border-blue-200"
                      >
                        {feature}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
              <div className="lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <img
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Healthcare Platform"
                    className="rounded-2xl shadow-2xl transform hover:rotate-1 transition-transform duration-300"
                  />
                  <motion.div
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 5, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl"
                  >
                    <GiMedicinePills className="text-5xl text-teal-600" />
                  </motion.div>
                  <motion.div
                    animate={{
                      y: [0, 15, 0],
                      rotate: [0, -5, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                    className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl"
                  >
                    <GiStethoscope className="text-5xl text-blue-600" />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Why Choose MedCare
            </motion.h2>
            <motion.div variants={fadeInUp} className="w-24 h-2 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-8 rounded-full"></motion.div>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience healthcare reimagined with cutting-edge features
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.id}
                variants={fadeInUp}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 from-blue-50 to-teal-50"></div>
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`inline-flex p-4 rounded-2xl mb-6 bg-gradient-to-br ${feature.gradient} bg-opacity-10`}
                  >
                    <div className={`text-4xl ${feature.color}`}>
                      {feature.icon}
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full mt-4"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Featured Healthcare Products
            </h2>
            <div className="w-24 h-2 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600">Premium medical equipment and essentials</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                  y: -15,
                  transition: { duration: 0.3 }
                }}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group"
              >
                <div className="h-56 overflow-hidden relative">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    whileHover={{ scale: 1.1 }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${product.color} text-gray-800`}>
                      {product.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold animate-pulse">
                      {product.badge}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col h-[calc(100%-14rem)]">
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{product.price}</div>
                        {product.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">{product.originalPrice}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center mb-6">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} mr-1`}
                            size={18}
                          />
                        ))}
                      </div>
                      <span className="text-gray-600 ml-2 text-sm">({product.rating}/5)</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-teal-600 transition duration-300 flex items-center justify-center font-medium relative overflow-hidden mt-auto"
                  >
                    <span className="relative z-10 flex items-center">
                      <FaShoppingCart className="mr-3 group-hover:scale-110 transition-transform" />
                      Add to Cart
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition duration-300 shadow-lg relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                Explore All Products
                <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Hospital Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              Our Partner Hospital
            </h2>
            <div className="w-24 h-2 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600">Trusted medical care with advanced facilities</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl shadow-2xl overflow-hidden border border-emerald-100"
          >
            <div className="md:flex">
              <div className="md:w-1/2 p-8 md:p-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-8"
                >
                  <div className="flex items-center">
                    <div className="bg-white p-4 rounded-2xl shadow-lg mr-6">
                      <FaHospital className="text-4xl text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-gray-800">{hospital.name}</h3>
                      <div className="flex items-center mt-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="text-yellow-400 mr-1" size={20} />
                          ))}
                        </div>
                        <span className="text-gray-600 ml-2 font-semibold">{hospital.rating}/5 • {hospital.reviews} reviews</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="text-emerald-500 mr-4" />
                      <span className="text-gray-700">{hospital.address}</span>
                    </div>
                    <div className="flex items-center">
                      <FaPhoneAlt className="text-emerald-500 mr-4" />
                      <span className="text-gray-700 font-semibold">{hospital.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <FaClock className="text-emerald-500 mr-4" />
                      <span className="text-gray-700">{hospital.timings}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                      <div className="text-2xl font-bold text-emerald-600">{hospital.specialists}+</div>
                      <div className="text-gray-600">Specialists</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                      <div className="text-2xl font-bold text-emerald-600">{hospital.beds}</div>
                      <div className="text-gray-600">Beds</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">Specialized Departments:</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {hospital.departments.map((dept, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="bg-white px-4 py-3 rounded-xl shadow-sm border border-emerald-100 hover:border-emerald-300 transition-colors"
                        >
                          <span className="font-medium text-gray-700">{dept}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition duration-300 flex items-center justify-center group"
                  >
                    <FaHospital className="mr-3 group-hover:scale-110 transition-transform" />
                    Book Appointment →
                  </motion.button>
                </motion.div>
              </div>

              <div className="md:w-1/2 relative min-h-[600px]">
                <img
                  src={hospital.image}
                  alt={hospital.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white/20 backdrop-blur-sm p-8 rounded-2xl border border-white/30"
                  >
                    <h4 className="text-2xl font-bold mb-3">Advanced Medical Facilities</h4>
                    <p className="text-white/90 mb-4">State-of-the-art equipment with experienced medical specialists</p>
                    <div className="flex flex-wrap gap-2">
                      {["ICU", "Operation Theaters", "Diagnostic Center", "Pharmacy", "Ambulance"].map((facility, i) => (
                        <span key={i} className="px-3 py-1 bg-white/30 rounded-full text-sm">
                          {facility}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diet Plans Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Personalized Diet Plans
            </h2>
            <div className="w-24 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600">Nutritionist-approved plans for specific health conditions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {dietPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50, rotateY: 90 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                  y: -15,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className={`bg-gradient-to-br ${plan.color} rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-white relative group`}
              >
                <div className="h-48 overflow-hidden">
                  <motion.img
                    src={plan.image}
                    alt={plan.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="mr-3">
                      {plan.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{plan.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 bg-white/50 rounded-full text-sm font-medium">
                      {plan.duration}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition duration-300 text-sm font-semibold"
                    >
                      View Plan
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/diet-plans')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition duration-300 shadow-lg flex items-center mx-auto group"
            >
              <FaAppleAlt className="mr-3 group-hover:rotate-12 transition-transform" />
              Get Your Custom Plan →
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* E-Books Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Health & Wellness E-Books
            </h2>
            <div className="w-24 h-2 bg-gradient-to-r from-indigo-500 to-blue-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600">Expert knowledge for better health decisions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {ebooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{book.title}</h3>
                      <p className="text-gray-600 text-sm">By {book.author}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${book.type === 'Free' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {book.type === 'Free' ? 'FREE' : `₹${book.price}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="flex mr-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`${i < Math.floor(book.rating) ? 'text-yellow-400' : 'text-gray-300'} mr-1`}
                            size={14}
                          />
                        ))}
                      </div>
                      <span className="text-gray-600 text-sm">{book.rating}/5</span>
                    </div>
                    <span className="text-gray-500 text-sm">{book.pages}</span>
                  </div>

                  <div className="mb-4">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                      {book.category}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-indigo-600 hover:to-blue-600 transition duration-300 flex items-center justify-center font-semibold group"
                  >
                    <FaBookMedical className="mr-3 group-hover:scale-110 transition-transform" />
                    {book.type === 'Free' ? 'Download Now' : 'Purchase E-Book'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/ebooks')}
              className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition duration-300 shadow-lg flex items-center mx-auto group"
            >
              <FaBookMedical className="mr-3 group-hover:scale-110 transition-transform" />
              View All E-books →
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-12 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Start Your Health Journey Today
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-white/90 mb-10 max-w-2xl mx-auto"
            >
              Join thousands who have transformed their health with our comprehensive platform
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-12 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition duration-300 shadow-lg group"
            >
              <span className="flex items-center">
                Get Started Free
                <FaRocket className="ml-3 group-hover:translate-x-2 transition-transform" />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;