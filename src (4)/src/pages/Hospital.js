import React, { useState, useEffect } from 'react';
import { 
  FaHospital, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock, 
  FaUserMd, 
  FaStethoscope, 
  FaHeartbeat, 
  FaAppleAlt,
  FaWeight,
  FaStar,
  FaUserFriends,
  FaAmbulance,
  FaFirstAid,
  FaFileMedical,
  FaCalendarCheck,
  FaHandHoldingHeart,
  FaNotesMedical,
  FaClipboardCheck,
  FaUserCheck,
  FaShieldAlt, 
  FaCheckCircle,
  FaSearch,
  FaFilter,
  FaTimes,
  FaBars,
  FaAngleDown,
  FaAngleUp,
  FaExclamationTriangle,
  FaEye,
  FaChevronLeft,
  FaMedkit,
  FaFire,
  FaArrowRight,
  FaBolt,
  FaTrophy,
  FaAward,
  FaUsers,
  FaProcedures,
  FaMicroscope,
  FaHeart,
  FaBrain,
  FaLungs,
  FaBone,
  FaBaby,
  FaTooth,
  FaSkull,
  FaEye as FaEyeIcon,
  FaAllergies,
  FaCapsules
} from 'react-icons/fa';
import { 
  GiMedicines, 
  GiHealthNormal,
  GiHeartOrgan,
  GiKidneys,
  GiLiver,
  GiStomach,
  GiMedicalPackAlt,
  GiDoctorFace,
  GiHospitalCross
} from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMdFitness } from 'react-icons/io';

const Hospital = () => {
  const [appointmentForm, setAppointmentForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    symptoms: '',
    doctor: '',
    department: ''
  });
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState('all');
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [emergencyMode, setEmergencyMode] = useState(false);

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

  // Departments/Specialties data
  const departments = [
    {
      id: 1,
      name: 'Cardiology',
      description: 'Heart care and cardiovascular treatment',
      icon: <FaHeart />,
      color: 'from-red-500 to-pink-500',
      doctors: 8,
      treatments: ['Echocardiography', 'Angioplasty', 'Pacemaker', 'Stress Test'],
      waitTime: '15 mins'
    },
    {
      id: 2,
      name: 'Neurology',
      description: 'Brain and nervous system disorders',
      icon: <FaBrain />,
      color: 'from-purple-500 to-indigo-500',
      doctors: 6,
      treatments: ['EEG', 'MRI Scan', 'Neuro Surgery', 'Stroke Care'],
      waitTime: '20 mins'
    },
    {
      id: 3,
      name: 'Orthopedics',
      description: 'Bone and joint care',
      icon: <FaBone />,
      color: 'from-blue-500 to-cyan-500',
      doctors: 7,
      treatments: ['Joint Replacement', 'Fracture Care', 'Sports Injury', 'Arthroscopy'],
      waitTime: '10 mins'
    },
    {
      id: 4,
      name: 'Pediatrics',
      description: 'Child healthcare',
      icon: <FaBaby />,
      color: 'from-pink-500 to-rose-500',
      doctors: 5,
      treatments: ['Vaccination', 'Child Development', 'Nutrition', 'Allergy Care'],
      waitTime: '25 mins'
    },
    {
      id: 5,
      name: 'Dermatology',
      description: 'Skin care and treatment',
      icon: <FaEyeIcon />,
      color: 'from-teal-500 to-emerald-500',
      doctors: 4,
      treatments: ['Skin Biopsy', 'Laser Therapy', 'Acne Treatment', 'Psoriasis Care'],
      waitTime: '30 mins'
    },
    {
      id: 6,
      name: 'Gastroenterology',
      description: 'Digestive system care',
      icon: <GiStomach />,
      color: 'from-orange-500 to-yellow-500',
      doctors: 6,
      treatments: ['Endoscopy', 'Colonoscopy', 'Liver Care', 'Digestive Disorders'],
      waitTime: '20 mins'
    }
  ];

  // Diseases treated data
  const diseasesTreated = [
    {
      id: 1,
      name: 'Diabetes',
      description: 'Comprehensive diabetes management and treatment',
      icon: <FaAppleAlt />,
      color: 'from-red-400 to-pink-400',
      treatments: ['Insulin Therapy', 'Medication', 'Diet Planning', 'Monitoring'],
      severity: 'Chronic'
    },
    {
      id: 2,
      name: 'Hypertension',
      description: 'Blood pressure management and treatment',
      icon: <FaHeartbeat />,
      color: 'from-blue-400 to-indigo-400',
      treatments: ['Medication', 'Lifestyle Changes', 'Regular Monitoring'],
      severity: 'Chronic'
    },
    {
      id: 3,
      name: 'Heart Diseases',
      description: 'Cardiac care and preventive cardiology',
      icon: <GiHeartOrgan />,
      color: 'from-pink-400 to-rose-400',
      treatments: ['Cardiac Screening', 'Medication', 'Rehabilitation'],
      severity: 'Critical'
    },
    {
      id: 4,
      name: 'Thyroid',
      description: 'Thyroid disorder diagnosis and treatment',
      icon: <GiHealthNormal />,
      color: 'from-purple-400 to-violet-400',
      treatments: ['Hormone Therapy', 'Medication', 'Regular Monitoring'],
      severity: 'Chronic'
    },
    {
      id: 5,
      name: 'Asthma',
      description: 'Respiratory condition management',
      icon: <FaLungs />,
      color: 'from-teal-400 to-emerald-400',
      treatments: ['Inhalers', 'Medication', 'Breathing Exercises'],
      severity: 'Chronic'
    },
    {
      id: 6,
      name: 'Arthritis',
      description: 'Joint inflammation treatment',
      icon: <FaBone />,
      color: 'from-orange-400 to-yellow-400',
      treatments: ['Medication', 'Physiotherapy', 'Joint Care'],
      severity: 'Chronic'
    }
  ];

  // Services offered
  const services = [
    { 
      id: 1, 
      name: 'Emergency Care', 
      icon: <FaAmbulance />, 
      description: '24/7 emergency services',
      color: 'from-red-400 to-pink-500',
      emergency: true
    },
    { 
      id: 2, 
      name: 'OPD Services', 
      icon: <FaUserFriends />, 
      description: 'Outpatient consultation',
      color: 'from-blue-400 to-cyan-500',
      emergency: false
    },
    { 
      id: 3, 
      name: 'Diagnostic Lab', 
      icon: <FaMicroscope />, 
      description: 'Advanced diagnostic tests',
      color: 'from-purple-400 to-violet-500',
      emergency: false
    },
    { 
      id: 4, 
      name: 'Health Checkups', 
      icon: <FaClipboardCheck />, 
      description: 'Comprehensive packages',
      color: 'from-green-400 to-emerald-500',
      emergency: false
    },
    { 
      id: 5, 
      name: 'Surgery', 
      icon: <FaProcedures />, 
      description: 'Advanced surgical procedures',
      color: 'from-orange-400 to-yellow-500',
      emergency: false
    },
    { 
      id: 6, 
      name: 'Pharmacy', 
      icon: <GiMedicines />, 
      description: 'In-house pharmacy',
      color: 'from-teal-400 to-emerald-500',
      emergency: false
    }
  ];

  // Doctor details
  const doctors = [
    {
      id: 1,
      name: 'Dr. Niten Gathge',
      specialization: 'MD (Medicine)',
      experience: '15+ years',
      rating: 4.8,
      patients: '5K+',
      availability: 'Mon-Sat: 10 AM - 5 PM',
      expertise: ['Diabetes Care', 'Hypertension', 'General Medicine'],
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Dr. Sarah Johnson',
      specialization: 'Cardiologist',
      experience: '12+ years',
      rating: 4.9,
      patients: '3K+',
      availability: 'Tue-Fri: 9 AM - 4 PM',
      expertise: ['Heart Disease', 'Angioplasty', 'Cardiac Care'],
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Dr. Michael Chen',
      specialization: 'Neurologist',
      experience: '10+ years',
      rating: 4.7,
      patients: '2.5K+',
      availability: 'Mon-Thu: 11 AM - 6 PM',
      expertise: ['Stroke Care', 'Epilepsy', 'Migraine'],
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  // Hospital stats
  const stats = [
    { id: 1, value: '500+', label: 'Beds', icon: <FaProcedures />, color: 'text-blue-500' },
    { id: 2, value: '45+', label: 'Specialists', icon: <FaUserMd />, color: 'text-green-500' },
    { id: 3, value: '24/7', label: 'Emergency', icon: <FaAmbulance />, color: 'text-red-500' },
    { id: 4, value: '99%', label: 'Success Rate', icon: <FaTrophy />, color: 'text-yellow-500' }
  ];

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    // Show success animation
    const submitBtn = document.getElementById('appointment-submit-btn');
    if (submitBtn) {
      submitBtn.classList.add('animate-pulse');
      setTimeout(() => {
        submitBtn.classList.remove('animate-pulse');
        alert('Appointment request submitted successfully! We will contact you shortly.');
        setAppointmentForm({
          name: '',
          phone: '',
          email: '',
          date: '',
          symptoms: '',
          doctor: '',
          department: ''
        });
        setFormStep(1);
        setShowAppointmentForm(false);
      }, 1000);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const nextFormStep = () => {
    if (formStep < 3) {
      setFormStep(prev => prev + 1);
    }
  };

  const prevFormStep = () => {
    if (formStep > 1) {
      setFormStep(prev => prev - 1);
    }
  };

  const handleEmergencyClick = () => {
    setEmergencyMode(true);
    const emergencyBtn = document.getElementById('emergency-btn');
    if (emergencyBtn) {
      emergencyBtn.classList.add('animate-pulse');
      setTimeout(() => {
        window.open('tel:+919876543210');
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Emergency Mode Overlay */}
      <AnimatePresence>
        {emergencyMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gradient-to-r from-red-600 to-red-700 z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-white text-center p-8"
            >
              <FaAmbulance className="text-6xl mb-4 animate-pulse mx-auto" />
              <h2 className="text-3xl font-bold mb-4">EMERGENCY MODE</h2>
              <p className="text-xl mb-6">Connecting you to emergency services...</p>
              <p className="text-2xl font-bold">📞 +91 98765 43210</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-[60vh] lg:min-h-[70vh] overflow-hidden"
      >
        {/* Background with Parallax Effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-emerald-900/80"></div>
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

        <div className="relative h-full flex items-center py-12 lg:py-20 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center mb-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <div className="mr-3">
                  <FaHospital className="text-white text-xl" />
                </div>
                <span className="font-semibold text-white">Award-Winning Hospital</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Excellence in <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">Healthcare</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto lg:mx-0">
                State-of-the-art medical facilities with compassionate care for all your healthcare needs
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAppointmentForm(true)}
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg"
                >
                  <FaCalendarCheck className="inline mr-3" />
                  Book Appointment
                </motion.button>

                <motion.button
                  id="emergency-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEmergencyClick}
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg flex items-center justify-center"
                >
                  <FaAmbulance className="inline mr-3 animate-pulse" />
                  Emergency
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <section className="py-8 lg:py-12 px-4 lg:px-8 bg-gradient-to-r from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`text-3xl lg:text-4xl mb-3 ${stat.color}`}>
                  {stat.icon}
                </div>
                <motion.div 
                  className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: stat.id * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-600 font-medium text-sm lg:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="py-8 lg:py-12 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Departments Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-12 lg:mb-16"
          >
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Our Specialties
              </h2>
              <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Comprehensive medical care across all major specialties
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:gap-4 mb-6 lg:mb-8 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveDepartment('all')}
                className={`px-4 lg:px-6 py-2 lg:py-3 rounded-full font-medium transition-all duration-300 ${
                  activeDepartment === 'all'
                    ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Departments
              </motion.button>
              {departments.map((dept) => (
                <motion.button
                  key={dept.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveDepartment(dept.name.toLowerCase())}
                  className={`px-4 lg:px-6 py-2 lg:py-3 rounded-full font-medium transition-all duration-300 ${
                    activeDepartment === dept.name.toLowerCase()
                      ? `bg-gradient-to-r ${dept.color} text-white shadow-lg`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {dept.name}
                </motion.button>
              ))}
            </div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
            >
              {departments.map((dept) => (
                <motion.div
                  key={dept.id}
                  variants={scaleIn}
                  whileHover={{ 
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                  className="bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 group"
                >
                  <div className="p-4 lg:p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`bg-gradient-to-r ${dept.color} w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center`}>
                        <div className="text-white text-xl lg:text-2xl">
                          {dept.icon}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center justify-end mb-1">
                          <FaUserMd className="text-gray-400 mr-1" />
                          <span className="text-gray-700 font-bold">{dept.doctors}</span>
                        </div>
                        <div className="flex items-center justify-end text-sm text-gray-500">
                          <FaClock className="mr-1" />
                          {dept.waitTime}
                        </div>
                      </div>
                    </div>

                    <h3 className="font-bold text-gray-800 mb-2 text-lg lg:text-xl group-hover:text-teal-600 transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm lg:text-base">{dept.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {dept.treatments.slice(0, 2).map((treatment, index) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs"
                        >
                          {treatment}
                        </motion.span>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAppointmentForm(true)}
                      className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-4 py-2 lg:py-3 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-medium text-sm lg:text-base flex items-center justify-center group"
                    >
                      <span>Book Consultation</span>
                      <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* Doctors Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-12 lg:mb-16"
          >
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Meet Our Experts
              </h2>
              <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Experienced medical professionals dedicated to your health
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {doctors.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  className="bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200"
                >
                  <div className="relative h-48 lg:h-56 overflow-hidden">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-lg flex items-center text-sm">
                      <FaStar className="mr-1" /> {doctor.rating}
                    </div>
                  </div>

                  <div className="p-4 lg:p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-gray-800 text-xl lg:text-2xl mb-1">{doctor.name}</h3>
                      <p className="text-gray-600 mb-3">{doctor.specialization}</p>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <FaClock className="mr-2" />
                        <span>{doctor.availability}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FaUsers className="mr-2" />
                        <span>{doctor.patients} Patients</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {doctor.expertise.map((skill, idx) => (
                          <span key={idx} className="bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 px-3 py-1 rounded-lg text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setAppointmentForm(prev => ({ ...prev, doctor: doctor.name }));
                        setShowAppointmentForm(true);
                      }}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 lg:py-3 rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
                    >
                      <FaCalendarCheck className="inline mr-2" />
                      Book Appointment
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Services Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-12 lg:mb-16"
          >
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Services & Facilities
              </h2>
              <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Comprehensive healthcare services under one roof
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
            >
              {services.map((service) => (
                <motion.div
                  key={service.id}
                  variants={scaleIn}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  className={`bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 group ${
                    service.emergency ? 'border-2 border-red-200' : ''
                  }`}
                >
                  <div className="p-4 lg:p-6">
                    <div className="flex items-center mb-4">
                      <div className={`bg-gradient-to-r ${service.color} w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center mr-4`}>
                        <div className="text-white text-xl lg:text-2xl">
                          {service.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg lg:text-xl">{service.name}</h3>
                        <p className="text-gray-600 text-sm lg:text-base">{service.description}</p>
                      </div>
                    </div>

                    {service.emergency && (
                      <div className="bg-gradient-to-r from-red-50 to-pink-50 p-3 rounded-lg mb-4">
                        <div className="flex items-center">
                          <FaBolt className="text-red-500 mr-2" />
                          <span className="text-red-600 font-bold">24/7 Available</span>
                        </div>
                      </div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-4 py-2 lg:py-3 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-medium text-sm lg:text-base"
                    >
                      Learn More
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* Contact & Appointment CTA */}
          <motion.section
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 lg:mb-16"
          >
            <div className="bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-400 rounded-xl lg:rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              </div>

              <div className="relative z-10">
                <div className="text-center mb-6 lg:mb-8">
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Need Medical Assistance?</h2>
                  <p className="text-white/90 text-lg">We're here to help you 24/7</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 lg:p-6 text-center">
                    <div className="bg-white/20 w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaPhoneAlt className="text-white text-xl lg:text-2xl" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Emergency</h3>
                    <p className="text-white/80 mb-3">Immediate assistance</p>
                    <p className="text-2xl font-bold text-white">+91 98765 43210</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 lg:p-6 text-center">
                    <div className="bg-white/20 w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaClock className="text-white text-xl lg:text-2xl" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Working Hours</h3>
                    <p className="text-white/80 mb-3">OPD Timings</p>
                    <p className="text-xl font-bold text-white">8:00 AM - 8:00 PM</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 lg:p-6 text-center">
                    <div className="bg-white/20 w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaMapMarkerAlt className="text-white text-xl lg:text-2xl" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Location</h3>
                    <p className="text-white/80 mb-3">Visit us at</p>
                    <p className="text-lg font-bold text-white">Healthcare Street, Mumbai</p>
                  </div>
                </div>

                <div className="mt-6 lg:mt-8 text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowAppointmentForm(true)}
                    className="bg-white text-teal-600 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg"
                  >
                    <FaCalendarCheck className="inline mr-3" />
                    Book Appointment Now
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Diseases Treated Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                Conditions We Treat
              </h2>
              <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Expert care for various medical conditions
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
            >
              {diseasesTreated.map((disease) => (
                <motion.div
                  key={disease.id}
                  variants={scaleIn}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  className="bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                >
                  <div className="p-4 lg:p-6">
                    <div className="flex items-center mb-4">
                      <div className={`bg-gradient-to-r ${disease.color} w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center mr-4`}>
                        <div className="text-white text-xl lg:text-2xl">
                          {disease.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg lg:text-xl">{disease.name}</h3>
                        <div className="flex items-center mt-1">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            disease.severity === 'Critical' 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {disease.severity}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{disease.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {disease.treatments.map((treatment, index) => (
                        <span key={index} className="bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs">
                          {treatment}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAppointmentForm(true)}
                      className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-4 py-2 lg:py-3 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-medium text-sm lg:text-base"
                    >
                      Consult Specialist
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        </div>
      </div>

      {/* Appointment Form Modal */}
      <AnimatePresence>
        {showAppointmentForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl lg:rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-4 lg:p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-800">Book Appointment</h3>
                  <button
                    onClick={() => {
                      setShowAppointmentForm(false);
                      setFormStep(1);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <FaTimes className="text-xl" />
                  </button>
                </div>

                {/* Form Steps */}
                <div className="mb-6">
                  <div className="flex justify-between mb-4">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex flex-col items-center">
                        <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center mb-2 ${
                          formStep >= step 
                            ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white' 
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {step}
                        </div>
                        <span className="text-xs text-gray-600">
                          {step === 1 ? 'Details' : step === 2 ? 'Timing' : 'Confirm'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleAppointmentSubmit} className="space-y-6">
                  {formStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={appointmentForm.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          placeholder="Enter your full name"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={appointmentForm.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={appointmentForm.email}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {formStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Department *</label>
                          <select
                            name="department"
                            value={appointmentForm.department}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          >
                            <option value="">Select Department</option>
                            {departments.map(dept => (
                              <option key={dept.id} value={dept.name}>{dept.name}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Preferred Doctor</label>
                          <select
                            name="doctor"
                            value={appointmentForm.doctor}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          >
                            <option value="">Any Available Doctor</option>
                            {doctors.map(doctor => (
                              <option key={doctor.id} value={doctor.name}>{doctor.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Appointment Date *</label>
                        <input
                          type="date"
                          name="date"
                          value={appointmentForm.date}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        />
                      </div>
                    </motion.div>
                  )}

                  {formStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Symptoms *</label>
                        <textarea
                          name="symptoms"
                          value={appointmentForm.symptoms}
                          onChange={handleInputChange}
                          required
                          rows="4"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none"
                          placeholder="Describe your symptoms in detail..."
                        ></textarea>
                      </div>
                      
                      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-4 rounded-xl">
                        <h4 className="font-bold text-gray-800 mb-2">Appointment Summary</h4>
                        <div className="space-y-2">
                          <p><strong>Name:</strong> {appointmentForm.name}</p>
                          <p><strong>Phone:</strong> {appointmentForm.phone}</p>
                          {appointmentForm.doctor && <p><strong>Doctor:</strong> {appointmentForm.doctor}</p>}
                          {appointmentForm.date && <p><strong>Date:</strong> {appointmentForm.date}</p>}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex justify-between pt-4">
                    {formStep > 1 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={prevFormStep}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-medium"
                      >
                        Previous
                      </motion.button>
                    )}
                    
                    {formStep < 3 ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={nextFormStep}
                        className="ml-auto px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all font-medium"
                      >
                        Next Step
                      </motion.button>
                    ) : (
                      <motion.button
                        id="appointment-submit-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="ml-auto px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all font-medium"
                      >
                        Confirm Appointment
                      </motion.button>
                    )}
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Floating Button */}
      <motion.button
        id="emergency-btn"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleEmergencyClick}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-red-500 to-pink-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <FaAmbulance className="text-2xl" />
      </motion.button>
    </div>
  );
};

export default Hospital;