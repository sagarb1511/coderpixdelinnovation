
import React, { useState, useEffect } from 'react';
import { 
  FaAppleAlt, 
  FaHeartbeat, 
  FaWeight, 
  FaLeaf, 
  FaUtensils, 
  FaDownload, 
  FaBookmark, 
  FaArrowLeft,
  FaCheckCircle,
  FaTimesCircle,
  FaPrint,
  FaShareAlt,
  FaClock,
  FaFire,
  FaWater,
  FaRunning,
  FaArrowRight,
  FaBolt,
  FaChartLine,
  FaSeedling,
  FaFish,
  FaUserMd,
  FaCalendarAlt,
  FaBalanceScale,
  FaGlassCheers,
  FaBed,
  FaHeart,
  FaBrain,
  FaAllergies,
  FaPizzaSlice,
  FaIceCream,
  FaHamburger,
  FaCoffee,
  FaWineBottle
} from 'react-icons/fa';
import { 
  GiMeal, 
  GiFruitBowl, 
  GiChickenLeg,
  GiBowlOfRice,
  GiMeat,
  GiFruitTree,
  GiMilkCarton,
  GiBread,
  GiHealthPotion,
  GiDoctorFace
} from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMdFitness, IoMdRestaurant } from 'react-icons/io';

const Dietplan = () => {
  const [selectedDisease, setSelectedDisease] = useState('diabetes');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [savedPlans, setSavedPlans] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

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

  // Disease categories for menu
  const diseaseCategories = [
    { 
      id: 'diabetes', 
      name: 'Diabetes', 
      icon: <FaAppleAlt />, 
      color: 'from-red-500 to-pink-500',
      gradient: 'bg-gradient-to-r from-red-500 to-pink-500',
      patients: '50M+',
      description: 'Blood sugar management'
    },
    { 
      id: 'bp', 
      name: 'Hypertension', 
      icon: <FaHeartbeat />, 
      color: 'from-blue-500 to-indigo-500',
      gradient: 'bg-gradient-to-r from-blue-500 to-indigo-500',
      patients: '120M+',
      description: 'Blood pressure control'
    },
    { 
      id: 'heart', 
      name: 'Heart Health', 
      icon: <FaHeart />, 
      color: 'from-pink-500 to-rose-500',
      gradient: 'bg-gradient-to-r from-pink-500 to-rose-500',
      patients: '30M+',
      description: 'Cardiovascular care'
    },
    { 
      id: 'weight-loss', 
      name: 'Weight Loss', 
      icon: <FaWeight />, 
      color: 'from-green-500 to-emerald-500',
      gradient: 'bg-gradient-to-r from-green-500 to-emerald-500',
      patients: '150M+',
      description: 'Healthy weight management'
    },
    { 
      id: 'thyroid', 
      name: 'Thyroid', 
      icon: <FaLeaf />, 
      color: 'from-purple-500 to-violet-500',
      gradient: 'bg-gradient-to-r from-purple-500 to-violet-500',
      patients: '42M+',
      description: 'Hormone balance'
    },
    { 
      id: 'brain', 
      name: 'Brain Health', 
      icon: <FaBrain />, 
      color: 'from-teal-500 to-cyan-500',
      gradient: 'bg-gradient-to-r from-teal-500 to-cyan-500',
      patients: 'All Ages',
      description: 'Cognitive function'
    }
  ];

  // Diet plans data
  const dietPlans = [
    {
      id: 'diabetes',
      title: 'Diabetes Management Diet',
      description: 'Balanced diet plan to maintain stable blood sugar levels and prevent complications',
      duration: '30 Days Plan',
      difficulty: 'Moderate',
      icon: <FaAppleAlt className="text-4xl" />,
      color: 'bg-gradient-to-r from-red-50 to-pink-50',
      borderColor: 'border-red-200',
      buttonColor: 'from-red-500 to-pink-500',
      calories: '1500-1800',
      water: '3-4L',
      exercise: '30 min',
      details: {
        overview: {
          description: "A scientifically designed diet plan for managing Type 2 Diabetes and maintaining optimal blood glucose levels through proper nutrition.",
          benefits: [
            "Stable blood sugar levels",
            "Weight management",
            "Reduced medication dependency",
            "Improved energy levels",
            "Better overall health"
          ]
        },
        importance: "Proper diet is crucial for diabetes management as it helps control blood sugar, maintain healthy weight, and prevent complications like nerve damage and heart disease.",
        dailyMealPlan: {
          breakfast: {
            time: "8:00 AM",
            items: [
              { name: "Oats porridge with nuts", icon: <GiBowlOfRice />, calories: 250 },
              { name: "2 Boiled eggs or Paneer", icon: <GiMeat />, calories: 150 },
              { name: "Green tea", icon: <FaCoffee />, calories: 5 },
              { name: "Seasonal fruits", icon: <GiFruitTree />, calories: 80 }
            ]
          },
          lunch: {
            time: "1:00 PM",
            items: [
              { name: "2 Multigrain chapatis", icon: <GiBread />, calories: 180 },
              { name: "Mixed vegetable curry", icon: <IoMdRestaurant />, calories: 150 },
              { name: "Dal/Lentils", icon: <GiBowlOfRice />, calories: 120 },
              { name: "Salad", icon: <GiFruitBowl />, calories: 50 }
            ]
          },
          eveningSnack: {
            time: "4:00 PM",
            items: [
              { name: "Sprouts chaat", icon: <GiFruitBowl />, calories: 120 },
              { name: "Green tea/Buttermilk", icon: <FaGlassCheers />, calories: 30 },
              { name: "Handful of nuts", icon: <GiFruitTree />, calories: 160 }
            ]
          },
          dinner: {
            time: "8:00 PM",
            items: [
              { name: "1-2 Chapati or Brown rice", icon: <GiBowlOfRice />, calories: 200 },
              { name: "Grilled chicken/Fish or Dal", icon: <GiMeat />, calories: 180 },
              { name: "Steamed vegetables", icon: <GiFruitTree />, calories: 80 },
              { name: "Low-fat yogurt", icon: <GiMilkCarton />, calories: 100 }
            ]
          }
        },
        foodsToEat: [
          { name: "Green leafy vegetables", icon: <FaLeaf />, category: "Vegetables" },
          { name: "Whole grains", icon: <GiBread />, category: "Grains" },
          { name: "Lean proteins", icon: <GiMeat />, category: "Protein" },
          { name: "Healthy fats", icon: <FaAppleAlt />, category: "Fats" },
          { name: "Low glycemic fruits", icon: <GiFruitTree />, category: "Fruits" }
        ],
        foodsToAvoid: [
          { name: "Sugar and sugary drinks", icon: <FaIceCream />, reason: "Spikes blood sugar" },
          { name: "White bread", icon: <GiBread />, reason: "High glycemic index" },
          { name: "Processed foods", icon: <FaHamburger />, reason: "Hidden sugars" },
          { name: "Fried foods", icon: <FaPizzaSlice />, reason: "Unhealthy fats" },
          { name: "Sweetened fruits", icon: <GiFruitTree />, reason: "High sugar content" }
        ],
        extraTips: [
          { tip: "Monitor blood sugar regularly", icon: <FaChartLine /> },
          { tip: "Stay hydrated - 8-10 glasses daily", icon: <FaWater /> },
          { tip: "Practice portion control", icon: <FaBalanceScale /> },
          { tip: "Exercise for 30 minutes daily", icon: <FaRunning /> },
          { tip: "Get 7-8 hours of sleep", icon: <FaBed /> }
        ],
        nutritionInfo: {
          calorieTarget: "1500-1800 calories/day",
          carbohydrate: "45-50% of total calories",
          protein: "20-25% of total calories",
          fat: "25-30% of total calories",
          fiber: "25-30g daily"
        },
        successStories: [
          { name: "Rahul S.", result: "HbA1c reduced from 8.5% to 6.2%" },
          { name: "Priya M.", result: "Lost 12kg in 3 months" },
          { name: "Ankit P.", result: "Reduced medication by 50%" }
        ]
      }
    },
    {
      id: 'bp',
      title: 'Hypertension Control Diet',
      description: 'Low sodium diet to control hypertension and improve heart health',
      duration: '30 Days Plan',
      difficulty: 'Easy',
      icon: <FaHeartbeat className="text-4xl" />,
      color: 'bg-gradient-to-r from-blue-50 to-indigo-50',
      borderColor: 'border-blue-200',
      buttonColor: 'from-blue-500 to-indigo-500',
      calories: '1800-2000',
      water: '3L',
      exercise: '30 min',
      details: {
        overview: {
          description: "A DASH (Dietary Approaches to Stop Hypertension) based diet plan designed to lower blood pressure through reduced sodium intake and heart-healthy foods.",
          benefits: [
            "Lower blood pressure",
            "Reduced stroke risk",
            "Better heart health",
            "Weight management",
            "Improved kidney function"
          ]
        },
        dailyMealPlan: {
          breakfast: {
            time: "8:00 AM",
            items: [
              { name: "Oatmeal with berries", icon: <GiBowlOfRice />, calories: 280 },
              { name: "Low-fat milk", icon: <GiMilkCarton />, calories: 100 },
              { name: "Whole wheat toast", icon: <GiBread />, calories: 120 },
              { name: "Banana", icon: <GiFruitTree />, calories: 105 }
            ]
          },
          lunch: {
            time: "1:00 PM",
            items: [
              { name: "Brown rice", icon: <GiBowlOfRice />, calories: 200 },
              { name: "Grilled fish/Chicken", icon: <FaFish />, calories: 180 },
              { name: "Steamed vegetables", icon: <GiFruitTree />, calories: 100 },
              { name: "Mixed salad", icon: <GiFruitBowl />, calories: 60 }
            ]
          },
          eveningSnack: {
            time: "4:00 PM",
            items: [
              { name: "Yogurt with flax seeds", icon: <GiMilkCarton />, calories: 150 },
              { name: "Apple with almond butter", icon: <GiFruitTree />, calories: 180 },
              { name: "Green tea", icon: <FaCoffee />, calories: 5 }
            ]
          },
          dinner: {
            time: "8:00 PM",
            items: [
              { name: "Lentil soup", icon: <GiBowlOfRice />, calories: 200 },
              { name: "Whole wheat roti", icon: <GiBread />, calories: 140 },
              { name: "Palak paneer/Chicken curry", icon: <GiMeat />, calories: 220 },
              { name: "Cucumber raita", icon: <GiMilkCarton />, calories: 100 }
            ]
          }
        },
        nutritionInfo: {
          calorieTarget: "1800-2000 calories/day",
          sodiumLimit: "Less than 1500mg daily",
          potassiumTarget: "3500-5000mg daily",
          protein: "18-22% of calories",
          fiber: "25-30g daily"
        }
      }
    }
  ];

  const handleDiseaseSelect = (diseaseId) => {
    setSelectedDisease(diseaseId);
    const plan = dietPlans.find(p => p.id === diseaseId);
    setSelectedPlan(plan);
  };

  const handleBackToList = () => {
    setSelectedPlan(null);
    setActiveTab('overview');
  };

  const simulateDownload = () => {
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleDownloadPlan = () => {
    simulateDownload();
  };

  const handleSaveForLater = () => {
    if (selectedPlan && !savedPlans.includes(selectedPlan.id)) {
      setSavedPlans([...savedPlans, selectedPlan.id]);
      // Show success animation
      const saveBtn = document.getElementById('save-plan-btn');
      if (saveBtn) {
        saveBtn.classList.add('animate-ping');
        setTimeout(() => saveBtn.classList.remove('animate-ping'), 500);
      }
    }
  };

  const handleSharePlan = () => {
    if (navigator.share) {
      navigator.share({
        title: selectedPlan.title,
        text: selectedPlan.description,
        url: window.location.href,
      });
    } else {
      alert('Plan link copied to clipboard!');
    }
  };

  const currentPlan = dietPlans.find(p => p.id === selectedDisease);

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
              <p className="font-bold">Download Complete!</p>
              <p className="text-sm opacity-90">Your diet plan is ready</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-[40vh] lg:min-h-[50vh] overflow-hidden bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-400"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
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
                  <FaAppleAlt className="text-white text-xl" />
                </div>
                <span className="font-semibold text-white">Personalized Nutrition</span>
              </div>

              <h1 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Expert <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">Diet Plans</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto lg:mx-0">
                Scientifically designed nutrition plans for specific health conditions
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="py-8 lg:py-12 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {!selectedPlan ? (
              /* Diet Plans List View */
              <motion.div
                key="list"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={fadeInUp}
              >
                {/* Disease Categories */}
                <motion.div
                  variants={fadeInUp}
                  className="mb-8 lg:mb-12"
                >
                  <div className="text-center mb-6 lg:mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                      Select Your Health Goal
                    </h2>
                    <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-4 rounded-full"></div>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                      Choose a category to view personalized diet plans
                    </p>
                  </div>

                  <motion.div
                    variants={staggerContainer}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6"
                  >
                    {diseaseCategories.map((disease) => (
                      <motion.button
                        key={disease.id}
                        variants={scaleIn}
                        whileHover={{ 
                          scale: 1.05, 
                          y: -5,
                          transition: { duration: 0.3 }
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDiseaseSelect(disease.id)}
                        className={`flex flex-col items-center p-4 lg:p-6 rounded-xl lg:rounded-2xl transition-all duration-300 ${
                          selectedDisease === disease.id
                            ? `${disease.gradient} text-white shadow-2xl transform -translate-y-2`
                            : 'bg-white text-gray-700 hover:shadow-xl border border-gray-200'
                        }`}
                      >
                        <div className={`text-2xl lg:text-3xl mb-3 ${
                          selectedDisease === disease.id ? 'text-white' : 'text-gray-600'
                        }`}>
                          {disease.icon}
                        </div>
                        <h3 className="font-bold text-sm lg:text-base text-center mb-1">
                          {disease.name}
                        </h3>
                        <p className="text-xs lg:text-sm text-center opacity-80">
                          {disease.description}
                        </p>
                        <div className="mt-2 text-xs opacity-70">
                          {disease.patients}
                        </div>
                      </motion.button>
                    ))}
                  </motion.div>
                </motion.div>

                {/* Featured Plans */}
                <motion.div
                  variants={fadeInUp}
                  className="mb-8 lg:mb-12"
                >
                  <div className="text-center mb-6 lg:mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Featured Diet Plans
                    </h2>
                    <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-4 rounded-full"></div>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                      Most popular plans based on user success stories
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    {dietPlans.map((plan) => (
                      <motion.div
                        key={plan.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        whileHover={{ 
                          y: -8,
                          transition: { duration: 0.3 }
                        }}
                        className={`${plan.color} border ${plan.borderColor} rounded-2xl lg:rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                          <div className={`bg-gradient-to-r ${plan.buttonColor} w-16 h-16 lg:w-20 lg:h-20 rounded-xl lg:rounded-2xl flex items-center justify-center flex-shrink-0`}>
                            <div className="text-white text-2xl lg:text-3xl">
                              {plan.icon}
                            </div>
                          </div>

                          <div className="flex-1">
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                              <div>
                                <h3 className="font-bold text-gray-800 text-xl lg:text-2xl mb-2 group-hover:text-teal-600 transition-colors">
                                  {plan.title}
                                </h3>
                                <p className="text-gray-600 mb-4">{plan.description}</p>
                              </div>
                              <div className="lg:text-right">
                                <div className="inline-flex items-center bg-white/50 px-3 py-1 rounded-full text-sm font-medium mb-2">
                                  <FaClock className="mr-2" /> {plan.duration}
                                </div>
                                <div className="text-xs text-gray-500">{plan.difficulty}</div>
                              </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-4 mb-6">
                              <div className="text-center">
                                <div className="text-lg lg:text-xl font-bold text-gray-800">{plan.calories}</div>
                                <div className="text-xs text-gray-600">Calories</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg lg:text-xl font-bold text-gray-800">{plan.water}</div>
                                <div className="text-xs text-gray-600">Water</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg lg:text-xl font-bold text-gray-800">{plan.exercise}</div>
                                <div className="text-xs text-gray-600">Exercise</div>
                              </div>
                            </div>

                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                setSelectedPlan(plan);
                                setSelectedDisease(plan.id);
                              }}
                              className={`w-full bg-gradient-to-r ${plan.buttonColor} text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all font-bold flex items-center justify-center group`}
                            >
                              <span>View Full Plan</span>
                              <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Nutrition Tips Banner */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl lg:rounded-3xl p-6 lg:p-8 text-white shadow-2xl"
                >
                  <div className="flex flex-col lg:flex-row items-center justify-between">
                    <div className="mb-6 lg:mb-0 lg:mr-8">
                      <h3 className="text-2xl lg:text-3xl font-bold mb-3">Need Personal Guidance?</h3>
                      <p className="text-white/90 mb-4">
                        Get a customized diet plan from our certified nutritionists
                      </p>
                      <div className="flex items-center">
                        <GiDoctorFace className="text-2xl mr-3" />
                        <div>
                          <div className="font-bold">Book Consultation</div>
                          <div className="text-sm opacity-80">Personalized meal plans</div>
                        </div>
                      </div>
                    </div>
                    <button className="bg-white text-orange-600 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg">
                      <FaUserMd className="inline mr-3" />
                      Talk to Expert
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              /* Diet Plan Details View */
              <motion.div
                key="details"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Back Button */}
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: -5 }}
                  onClick={handleBackToList}
                  className="flex items-center text-teal-600 hover:text-teal-700 font-medium transition-colors group"
                >
                  <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back to All Plans
                </motion.button>

                {/* Plan Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-2xl lg:rounded-3xl shadow-xl overflow-hidden border border-gray-200"
                >
                  <div className="p-6 lg:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-6">
                      <div className="mb-6 lg:mb-0 lg:mr-8">
                        <div className="flex items-center mb-4">
                          <div className={`bg-gradient-to-r ${selectedPlan.buttonColor} w-14 h-14 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl flex items-center justify-center mr-4`}>
                            <div className="text-white text-2xl lg:text-3xl">
                              {selectedPlan.icon}
                            </div>
                          </div>
                          <div>
                            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">{selectedPlan.title}</h1>
                            <div className="flex items-center mt-2">
                              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium mr-2">
                                <FaClock className="inline mr-1" /> {selectedPlan.duration}
                              </span>
                              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                <FaChartLine className="inline mr-1" /> {selectedPlan.difficulty}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 text-lg">{selectedPlan.description}</p>
                      </div>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-3 gap-4 lg:gap-6">
                        <div className="text-center">
                          <div className={`bg-gradient-to-r ${selectedPlan.buttonColor} bg-opacity-10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2`}>
                            <FaFire className="text-xl" />
                          </div>
                          <div className="text-xl font-bold text-gray-800">{selectedPlan.calories}</div>
                          <div className="text-xs text-gray-600">Calories</div>
                        </div>
                        <div className="text-center">
                          <div className={`bg-gradient-to-r ${selectedPlan.buttonColor} bg-opacity-10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2`}>
                            <FaWater className="text-xl" />
                          </div>
                          <div className="text-xl font-bold text-gray-800">{selectedPlan.water}</div>
                          <div className="text-xs text-gray-600">Water</div>
                        </div>
                        <div className="text-center">
                          <div className={`bg-gradient-to-r ${selectedPlan.buttonColor} bg-opacity-10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2`}>
                            <FaRunning className="text-xl" />
                          </div>
                          <div className="text-xl font-bold text-gray-800">{selectedPlan.exercise}</div>
                          <div className="text-xs text-gray-600">Exercise</div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleDownloadPlan}
                        className="flex items-center bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all font-medium"
                      >
                        <FaDownload className="mr-3" />
                        Download Plan
                      </motion.button>
                      <motion.button
                        id="save-plan-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSaveForLater}
                        className={`flex items-center border ${
                          savedPlans.includes(selectedPlan.id)
                            ? 'border-teal-500 text-teal-600 bg-teal-50'
                            : 'border-teal-500 text-teal-500 hover:bg-teal-50'
                        } px-6 py-3 rounded-xl transition-all font-medium`}
                      >
                        <FaBookmark className="mr-3" />
                        {savedPlans.includes(selectedPlan.id) ? 'Saved' : 'Save'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSharePlan}
                        className="flex items-center border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all font-medium"
                      >
                        <FaShareAlt className="mr-3" />
                        Share
                      </motion.button>
                    </div>

                    {/* Download Progress */}
                    {downloadProgress > 0 && downloadProgress < 100 && (
                      <div className="mt-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Downloading PDF...</span>
                          <span>{downloadProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${downloadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Navigation Tabs */}
                <div className="bg-white rounded-2xl shadow-lg p-2">
                  <div className="flex overflow-x-auto hide-scrollbar">
                    {['overview', 'mealplan', 'foods', 'tips', 'nutrition'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-shrink-0 px-4 py-3 font-medium text-sm lg:text-base transition-all ${
                          activeTab === tab
                            ? `bg-gradient-to-r ${selectedPlan.buttonColor} text-white rounded-lg`
                            : 'text-gray-600 hover:text-teal-600'
                        }`}
                      >
                        {tab === 'overview' && 'Overview'}
                        {tab === 'mealplan' && 'Meal Plan'}
                        {tab === 'foods' && 'Food Guide'}
                        {tab === 'tips' && 'Tips'}
                        {tab === 'nutrition' && 'Nutrition'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-2xl shadow-lg p-6 lg:p-8"
                    >
                      <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">Plan Overview</h2>
                      <p className="text-gray-600 mb-6">{selectedPlan.details.overview.description}</p>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-lg font-bold text-gray-800 mb-4">Key Benefits</h3>
                          <ul className="space-y-3">
                            {selectedPlan.details.overview.benefits.map((benefit, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl"
                              >
                                <FaCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                                <span className="text-gray-800">{benefit}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800 mb-4">Success Stories</h3>
                          <div className="space-y-4">
                            {selectedPlan.details.successStories?.map((story, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-gradient-to-r from-teal-50 to-emerald-50 p-4 rounded-xl"
                              >
                                <div className="flex items-center mb-2">
                                  <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                                    {story.name.charAt(0)}
                                  </div>
                                  <div>
                                    <div className="font-bold text-gray-800">{story.name}</div>
                                    <div className="text-sm text-teal-600 font-medium">{story.result}</div>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'mealplan' && (
                    <motion.div
                      key="mealplan"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">Daily Meal Plan</h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                        {Object.entries(selectedPlan.details.dailyMealPlan).map(([meal, data]) => (
                          <motion.div
                            key={meal}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                            className={`${
                              meal === 'breakfast' ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' :
                              meal === 'lunch' ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' :
                              meal === 'eveningSnack' ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200' :
                              'bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200'
                            } border rounded-2xl p-6`}
                          >
                            <div className="flex items-center mb-4">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                                meal === 'breakfast' ? 'bg-yellow-100 text-yellow-600' :
                                meal === 'lunch' ? 'bg-green-100 text-green-600' :
                                meal === 'eveningSnack' ? 'bg-blue-100 text-blue-600' :
                                'bg-purple-100 text-purple-600'
                              }`}>
                                {meal === 'breakfast' && <span className="text-lg">🌅</span>}
                                {meal === 'lunch' && <span className="text-lg">🍱</span>}
                                {meal === 'eveningSnack' && <span className="text-lg">☕</span>}
                                {meal === 'dinner' && <span className="text-lg">🌙</span>}
                              </div>
                              <div>
                                <h3 className="font-bold text-gray-800 capitalize">
                                  {meal === 'eveningSnack' ? 'Evening Snack' : meal}
                                </h3>
                                <div className="text-sm text-gray-500">
                                  <FaClock className="inline mr-1" /> {data.time}
                                </div>
                              </div>
                            </div>
                            <ul className="space-y-3">
                              {data.items.map((item, index) => (
                                <motion.li
                                  key={index}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                  className="flex items-start bg-white/50 p-3 rounded-lg"
                                >
                                  <div className="mr-3 mt-1">
                                    {item.icon}
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-medium text-gray-800 text-sm lg:text-base">{item.name}</div>
                                    <div className="text-xs text-gray-500 mt-1">{item.calories} calories</div>
                                  </div>
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'foods' && (
                    <motion.div
                      key="foods"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-8"
                    >
                      {/* Foods to Eat */}
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 lg:p-8 border border-green-200">
                        <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6 flex items-center">
                          <FaCheckCircle className="text-green-500 mr-3" />
                          Foods to Include
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {selectedPlan.details.foodsToEat.map((food, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.05 }}
                              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                            >
                              <div className="flex items-center mb-3">
                                <div className="bg-green-100 p-2 rounded-lg mr-3">
                                  {food.icon}
                                </div>
                                <div>
                                  <h4 className="font-bold text-gray-800">{food.name}</h4>
                                  <div className="text-xs text-green-600 font-medium">{food.category}</div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Foods to Avoid */}
                      <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-6 lg:p-8 border border-red-200">
                        <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6 flex items-center">
                          <FaTimesCircle className="text-red-500 mr-3" />
                          Foods to Avoid
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {selectedPlan.details.foodsToAvoid.map((food, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.05 }}
                              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                            >
                              <div className="flex items-center mb-3">
                                <div className="bg-red-100 p-2 rounded-lg mr-3">
                                  {food.icon}
                                </div>
                                <div>
                                  <h4 className="font-bold text-gray-800">{food.name}</h4>
                                  <div className="text-xs text-red-600">{food.reason}</div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'tips' && (
                    <motion.div
                      key="tips"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 lg:p-8 border border-blue-200"
                    >
                      <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">Essential Tips</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {selectedPlan.details.extraTips.map((tip, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
                          >
                            <div className="flex flex-col items-center text-center">
                              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                <div className="text-white text-xl">
                                  {tip.icon}
                                </div>
                              </div>
                              <p className="font-medium text-gray-800">{tip.tip}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'nutrition' && (
                    <motion.div
                      key="nutrition"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-2xl shadow-lg p-6 lg:p-8"
                    >
                      <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">Nutrition Information</h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                          <h3 className="text-lg font-bold text-gray-800 mb-4">Daily Targets</h3>
                          <div className="space-y-4">
                            {Object.entries(selectedPlan.details.nutritionInfo).map(([key, value]) => (
                              <div key={key} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                                <span className="font-medium text-gray-700 capitalize">
                                  {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <span className="font-bold text-gray-800">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800 mb-4">Macronutrient Distribution</h3>
                          <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-6 rounded-xl">
                            <div className="space-y-4">
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="font-medium text-gray-700">Carbohydrates</span>
                                  <span className="font-bold text-gray-800">45-50%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full w-[48%]"></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="font-medium text-gray-700">Protein</span>
                                  <span className="font-bold text-gray-800">20-25%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full w-[23%]"></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="font-medium text-gray-700">Fat</span>
                                  <span className="font-bold text-gray-800">25-30%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full w-[28%]"></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Consultation CTA */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-400 rounded-2xl lg:rounded-3xl p-6 lg:p-8 text-white shadow-2xl"
                >
                  <div className="flex flex-col lg:flex-row items-center justify-between">
                    <div className="mb-6 lg:mb-0 lg:mr-8">
                      <h3 className="text-2xl lg:text-3xl font-bold mb-3">Need Personalized Guidance?</h3>
                      <p className="text-white/90 mb-4">
                        Get a customized diet plan from our certified nutritionists
                      </p>
                      <div className="flex items-center">
                        <FaUserMd className="text-2xl mr-3" />
                        <div>
                          <div className="font-bold">Book Consultation</div>
                          <div className="text-sm opacity-80">Personalized meal plans based on your health</div>
                        </div>
                      </div>
                    </div>
                    <button className="bg-white text-teal-600 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-bold hover:shadow-2xl transition-all shadow-lg">
                      <FaCalendarAlt className="inline mr-3" />
                      Book Now
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Dietplan;