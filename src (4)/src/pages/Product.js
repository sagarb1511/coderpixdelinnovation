import React, { useState, useEffect } from "react";
import {
  FaShoppingCart,
  FaSearch,
  FaFilter,
  FaFire,
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaCreditCard,
  FaUndo,
  FaMedkit,
  FaStethoscope,
  FaPills,
  FaPlus,
  FaMinus,
  FaEye,
  FaTimes,
  FaCheckCircle,
  FaExclamationTriangle,
  FaAngleDown,
  FaAngleUp,
  FaBars,
  FaChevronLeft,
  FaHeart,
  FaRegHeart,
  FaBolt,
  FaTag,
  FaShoppingBag,
  FaArrowRight,
} from "react-icons/fa";
import {
  GiMedicines,
  GiHealthPotion,
  GiHeartBeats,
  GiChemicalDrop,
} from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";

const Product = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceSort, setPriceSort] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Filter options with animations
  const filterOptions = [
    {
      id: "all",
      label: "All Products",
      icon: <FaMedkit />,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "best",
      label: "Best Sellers",
      icon: <FaFire />,
      color: "from-orange-500 to-red-500",
    },
    {
      id: "discount",
      label: "Hot Deals",
      icon: <FaTag />,
      color: "from-green-500 to-teal-500",
    },
  ];

  // Categories with animations
  const categories = [
    {
      id: "all",
      label: "All",
      icon: <GiChemicalDrop />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "medicines",
      label: "Medicines",
      icon: <GiMedicines />,
      color: "from-purple-500 to-violet-500",
    },
    {
      id: "equipment",
      label: "Equipment",
      icon: <FaStethoscope />,
      color: "from-emerald-500 to-green-500",
    },
    {
      id: "supplements",
      label: "Supplements",
      icon: <GiHealthPotion />,
      color: "from-orange-500 to-yellow-500",
    },
  ];

  // Price sort options
  const sortOptions = [
    { id: "", label: "Recommended" },
    { id: "low-high", label: "Price: Low to High" },
    { id: "high-low", label: "Price: High to Low" },
  ];

  // Products data with enhanced details
  const products = [
    {
      id: 1,
      name: "Paracetamol 500mg Tablets",
      category: "medicines",
      description: "Fast-acting fever and pain relief tablets",
      longDescription:
        "Paracetamol 500mg tablets provide effective relief from fever and mild to moderate pain. These tablets work by inhibiting pain receptors in the brain and are suitable for headaches, muscle aches, arthritis, and cold symptoms.",
      uses: [
        "Fever reduction",
        "Headache relief",
        "Body pain",
        "Dental pain",
        "Arthritis pain",
      ],
      dosage:
        "Adults: 1-2 tablets every 4-6 hours as needed. Maximum 8 tablets in 24 hours.",
      price: 120,
      discountPrice: 99,
      discountPercent: 18,
      rating: 4.5,
      reviews: 245,
      inStock: true,
      isBestSeller: true,
      stockCount: 150,
      image:
        "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <GiMedicines className="text-4xl" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-r from-blue-50 to-cyan-50",
      features: ["Fast Acting", "Non-Drowsy", "Doctor Recommended"],
    },
    {
      id: 2,
      name: "Digital Thermometer Pro",
      category: "equipment",
      description: "Instant accurate temperature reading",
      longDescription:
        "Professional digital thermometer with advanced infrared technology for instant and accurate temperature readings. Features include fever alert, memory function, waterproof design, and easy-to-read LCD display.",
      uses: ["Body temperature", "Fever monitoring", "Health check"],
      dosage: "Place under tongue or underarm, wait for beep sound",
      price: 499,
      discountPrice: 399,
      discountPercent: 20,
      rating: 4.7,
      reviews: 189,
      inStock: true,
      isBestSeller: true,
      stockCount: 85,
      image:
        "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <FaStethoscope className="text-4xl" />,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-r from-green-50 to-emerald-50",
      features: ["Fast Reading", "Memory Function", "Waterproof"],
    },
    {
      id: 3,
      name: "Vitamin D3 2000IU",
      category: "supplements",
      description: "Bone health and immunity support",
      longDescription:
        "High-potency Vitamin D3 supplements designed to support calcium absorption for strong bones and teeth. Also enhances immune system function and promotes muscle health. Perfect for indoor lifestyles.",
      uses: ["Bone strength", "Immune boost", "Mood support"],
      dosage: "1 capsule daily with food",
      price: 599,
      discountPrice: 449,
      discountPercent: 25,
      rating: 4.3,
      reviews: 167,
      inStock: true,
      isBestSeller: false,
      stockCount: 120,
      image:
        "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <GiHealthPotion className="text-4xl" />,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-r from-purple-50 to-pink-50",
      features: ["High Potency", "Easy to Swallow", "No Aftertaste"],
    },
    {
      id: 4,
      name: "BP Monitor Deluxe",
      category: "equipment",
      description: "Smart blood pressure monitoring",
      longDescription:
        "Advanced automatic blood pressure monitor with irregular heartbeat detection and smartphone connectivity. Features large memory storage, adjustable cuff, and clinically validated accuracy for reliable readings.",
      uses: ["BP monitoring", "Heart health", "Daily tracking"],
      dosage: "Use daily at same time",
      price: 1499,
      discountPrice: 1199,
      discountPercent: 20,
      rating: 4.8,
      reviews: 312,
      inStock: true,
      isBestSeller: true,
      stockCount: 45,
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <GiHeartBeats className="text-4xl" />,
      color: "from-red-500 to-pink-500",
      bgColor: "bg-gradient-to-r from-red-50 to-pink-50",
      features: ["Smart Connect", "Memory Storage", "Clinically Validated"],
    },
    {
      id: 5,
      name: "Complete Multivitamin",
      category: "supplements",
      description: "25 essential vitamins & minerals",
      longDescription:
        "Comprehensive daily multivitamin containing 25 essential vitamins and minerals to fill nutritional gaps. Supports energy production, immune function, and overall wellness. Formulated for optimal absorption.",
      uses: ["Daily nutrition", "Energy boost", "Overall wellness"],
      dosage: "1 tablet daily with breakfast",
      price: 799,
      discountPrice: 599,
      discountPercent: 25,
      rating: 4.4,
      reviews: 198,
      inStock: true,
      isBestSeller: false,
      stockCount: 200,
      image:
        "https://images.unsplash.com/photo-1552900191-7c58f4f76c80?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <FaPills className="text-4xl" />,
      color: "from-orange-500 to-yellow-500",
      bgColor: "bg-gradient-to-r from-orange-50 to-yellow-50",
      features: ["Complete Formula", "Easy to Digest", "No Artificial Colors"],
    },
    {
      id: 6,
      name: "Hand Sanitizer Gel",
      category: "medicines",
      description: "99.9% germ protection",
      longDescription:
        "Advanced alcohol-based hand sanitizer with 70% ethanol content that kills 99.9% of germs instantly. Enriched with aloe vera and vitamin E to keep hands moisturized and soft with regular use.",
      uses: ["Hand hygiene", "Germ protection", "On-the-go"],
      dosage: "Apply and rub until dry",
      price: 249,
      discountPrice: 199,
      discountPercent: 20,
      rating: 4.6,
      reviews: 276,
      inStock: true,
      isBestSeller: true,
      stockCount: 300,
      image:
        "https://images.unsplash.com/photo-1583947215259-38e31be8751f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <FaMedkit className="text-4xl" />,
      color: "from-teal-500 to-emerald-500",
      bgColor: "bg-gradient-to-r from-teal-50 to-emerald-50",
      features: ["Quick Dry", "Moisturizing", "Pocket Size"],
    },
    {
      id: 7,
      name: "Glucose Test Strips",
      category: "equipment",
      description: "Accurate diabetes monitoring",
      longDescription:
        "High-accuracy blood glucose test strips compatible with most glucometers. Provides reliable results in just 5 seconds with minimal blood sample. Each strip is individually foil-wrapped for freshness.",
      uses: ["Diabetes management", "Glucose tracking"],
      dosage: "Use with compatible meter",
      price: 999,
      discountPrice: 799,
      discountPercent: 20,
      rating: 4.2,
      reviews: 143,
      inStock: true,
      isBestSeller: false,
      stockCount: 75,
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <FaMedkit className="text-4xl" />,
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-gradient-to-r from-indigo-50 to-blue-50",
      features: ["Fast Results", "Minimal Sample", "Accurate"],
    },
    {
      id: 8,
      name: "Omega-3 Fish Oil",
      category: "supplements",
      description: "Heart & brain health support",
      longDescription:
        "Premium fish oil capsules containing 1000mg of omega-3 fatty acids (EPA & DHA). Molecularly distilled for purity, supports cardiovascular health, brain function, joint mobility, and eye health.",
      uses: ["Heart health", "Brain function", "Joint support"],
      dosage: "2 capsules daily with meals",
      price: 899,
      discountPrice: 699,
      discountPercent: 22,
      rating: 4.7,
      reviews: 234,
      inStock: false,
      isBestSeller: false,
      stockCount: 0,
      image:
        "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: <GiHealthPotion className="text-4xl" />,
      color: "from-violet-500 to-purple-500",
      bgColor: "bg-gradient-to-r from-violet-50 to-purple-50",
      features: ["High EPA/DHA", "No Fishy Aftertaste", "Enteric Coated"],
    },
  ];

  // Trust features with animations
  const trustFeatures = [
    {
      id: 1,
      title: "100% Authentic",
      description: "Verified manufacturers only",
      icon: <FaShieldAlt />,
      color: "from-green-500 to-emerald-500",
      delay: 0.1,
    },
    {
      id: 2,
      title: "Secure Payment",
      description: "Encrypted transactions",
      icon: <FaCreditCard />,
      color: "from-blue-500 to-cyan-500",
      delay: 0.2,
    },
    {
      id: 3,
      title: "Fast Delivery",
      description: "2-4 hours in metro cities",
      icon: <FaTruck />,
      color: "from-orange-500 to-yellow-500",
      delay: 0.3,
    },
    {
      id: 4,
      title: "Easy Returns",
      description: "30-day return policy",
      icon: <FaUndo />,
      color: "from-purple-500 to-pink-500",
      delay: 0.4,
    },
  ];

  // Filter and sort products
  const filteredProducts = products
    .filter((product) => {
      if (activeFilter === "best" && !product.isBestSeller) return false;
      if (activeFilter === "discount" && product.discountPercent < 10)
        return false;
      if (selectedCategory !== "all" && product.category !== selectedCategory)
        return false;
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      return true;
    })
    .sort((a, b) => {
      if (priceSort === "low-high") return a.discountPrice - b.discountPrice;
      if (priceSort === "high-low") return b.discountPrice - a.discountPrice;
      return 0;
    });

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, { ...product, quantity: 1 }]);

    // Animation feedback
    const button = document.getElementById(`add-to-cart-${product.id}`);
    if (button) {
      button.classList.add("animate-bounce");
      setTimeout(() => button.classList.remove("animate-bounce"), 500);
    }
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };

  const handleBackToList = () => {
    setSelectedProduct(null);
  };

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const cardHoverVariants = {
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 300,
      },
    },
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-teal-200/20 to-emerald-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-xl">
                <FaMedkit className="text-2xl text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                  MedShop
                </h1>
                <p className="text-xs text-gray-500">Trusted Healthcare</p>
              </div>
            </motion.div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-6 hidden lg:block">
              <motion.div
                animate={{ scale: isSearchFocused ? 1.02 : 1 }}
                className="relative"
              >
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search medicines, equipment, supplements..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-100/80 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
                />
              </motion.div>
            </div>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-3 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl border border-teal-200"
            >
              <FaShoppingCart className="text-teal-600 text-xl" />
              {totalCartItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                >
                  {totalCartItems}
                </motion.span>
              )}
            </motion.button>
          </div>

          {/* Mobile Search */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 lg:hidden"
          >
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
              />
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {!selectedProduct ? (
            /* Product List View */
            <motion.div
              key="list"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              exit="hidden"
            >
              {/* Hero Section */}
              <motion.div variants={itemVariants} className="mb-8">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl p-8 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
                  <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-3">
                      Your Health, Our Priority
                    </h1>
                    <p className="text-teal-100 mb-6 max-w-2xl">
                      Discover authentic medicines, premium supplements, and
                      reliable health equipment at unbeatable prices
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <FaBolt className="text-yellow-300" />
                        <span className="font-semibold">Fast Delivery</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FaShieldAlt className="text-blue-300" />
                        <span className="font-semibold">100% Authentic</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FaCreditCard className="text-green-300" />
                        <span className="font-semibold">Secure Payment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Filters */}
              <motion.div variants={itemVariants} className="mb-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Category Filters */}
                  <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                    {categories.map((category) => (
                      <motion.button
                        key={category.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${
                          selectedCategory === category.id
                            ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                            : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {category.icon}
                        <span className="font-medium">{category.label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Sort Options */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <select
                        value={priceSort}
                        onChange={(e) => setPriceSort(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2.5 pr-10 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
                      >
                        {sortOptions.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <FaAngleDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <FaSearch className="text-5xl text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-600 mb-2">
                    No Products Found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search or filters
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      variants={{
                        hidden: { y: 20, opacity: 0 },
                        visible: {
                          y: 0,
                          opacity: 1,
                          transition: {
                            type: "spring",
                            stiffness: 100,
                            delay: index * 0.1, // staggered effect
                          },
                        },
                        hover: {
                          y: -5,
                          scale: 1.02,
                          transition: {
                            type: "spring",
                            stiffness: 300,
                          },
                        },
                      }}
                      whileHover="hover"
                      className="group"
                    >
                      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 overflow-hidden transition-all duration-300">
                        {/* Product Image */}
                        <div className="relative h-56 overflow-hidden">
                          <motion.img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            initial={{ scale: 1.1 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                          />

                          {/* Badges */}
                          <div className="absolute top-3 left-3 space-y-2">
                            {product.discountPercent > 0 && (
                              <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-lg"
                              >
                                {product.discountPercent}% OFF
                              </motion.div>
                            )}
                            {product.isBestSeller && (
                              <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-lg"
                              >
                                <FaFire className="inline mr-1" /> Best Seller
                              </motion.div>
                            )}
                          </div>

                          {/* Wishlist Button */}
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product.id);
                            }}
                            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
                          >
                            {wishlist.includes(product.id) ? (
                              <FaHeart className="text-red-500" />
                            ) : (
                              <FaRegHeart className="text-gray-400" />
                            )}
                          </motion.button>

                          {/* Out of Stock Overlay */}
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                              <span className="bg-gray-800 text-white px-4 py-2 rounded-lg font-bold">
                                Out of Stock
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="p-5">
                          {/* Category */}
                          <div className="flex items-center mb-3">
                            <div
                              className={`bg-gradient-to-r ${product.color} p-2 rounded-lg`}
                            >
                              {product.icon}
                            </div>
                            <span className="ml-3 text-sm font-medium text-gray-500">
                              {product.category.charAt(0).toUpperCase() +
                                product.category.slice(1)}
                            </span>
                          </div>

                          {/* Name */}
                          <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 text-lg">
                            {product.name}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {product.description}
                          </p>

                          {/* Rating */}
                          <div className="flex items-center mb-4">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <FaStar
                                  key={i}
                                  className={`${
                                    i < Math.floor(product.rating)
                                      ? "text-yellow-400"
                                      : "text-gray-300"
                                  } mr-1`}
                                  size={14}
                                />
                              ))}
                            </div>
                            <span className="text-gray-600 text-sm ml-2">
                              ({product.reviews})
                            </span>
                          </div>

                          {/* Price */}
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <div className="flex items-center">
                                <span className="text-xl font-bold text-gray-800">
                                  ₹{product.discountPrice}
                                </span>
                                {product.discountPrice < product.price && (
                                  <span className="text-gray-500 line-through ml-2">
                                    ₹{product.price}
                                  </span>
                                )}
                              </div>
                              {product.inStock ? (
                                <div className="flex items-center text-green-600 text-sm mt-1">
                                  <FaCheckCircle className="mr-2" />
                                  <span>In Stock</span>
                                </div>
                              ) : (
                                <div className="flex items-center text-red-600 text-sm mt-1">
                                  <FaExclamationTriangle className="mr-2" />
                                  <span>Out of Stock</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="grid grid-cols-2 gap-3">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleViewDetails(product)}
                              className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-xl hover:bg-gray-200 transition-colors"
                            >
                              <FaEye />
                              <span className="font-medium">View</span>
                            </motion.button>

                            <motion.button
                              id={`add-to-cart-${product.id}`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() =>
                                product.inStock && handleAddToCart(product)
                              }
                              disabled={!product.inStock}
                              className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl font-medium ${
                                product.inStock
                                  ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:shadow-lg"
                                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
                              }`}
                            >
                              <FaShoppingCart />
                              <span>Add to Cart</span>
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Trust Features */}
              <motion.div variants={itemVariants} className="mt-16">
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
                    Why Choose MedShop?
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    We're committed to providing you with the best healthcare
                    experience
                  </p>
                </div>

                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {trustFeatures.map((feature, index) => (
                    <motion.div
                      key={feature.id}
                      variants={itemVariants}
                      custom={index}
                      whileHover={{ y: -5 }}
                      className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-teal-200 hover:shadow-lg transition-all"
                    >
                      <div
                        className={`bg-gradient-to-r ${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}
                      >
                        <div className="text-white text-xl">{feature.icon}</div>
                      </div>
                      <h4 className="font-bold text-gray-800 mb-2 text-lg">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            /* Product Detail View */
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Back Button */}
              <motion.button
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBackToList}
                className="flex items-center text-teal-600 hover:text-teal-700 mb-6 font-medium"
              >
                <FaChevronLeft className="mr-2" />
                Back to Products
              </motion.button>

              {/* Product Detail Card */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
                <div className="flex flex-col lg:flex-row">
                  {/* Image Section */}
                  <div className="lg:w-2/5 p-6 lg:p-8">
                    <div className="relative h-64 lg:h-96 rounded-2xl overflow-hidden">
                      <motion.img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                      />

                      {/* Badges */}
                      <div className="absolute top-4 left-4 space-y-2">
                        {selectedProduct.discountPercent > 0 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg"
                          >
                            {selectedProduct.discountPercent}% OFF
                          </motion.div>
                        )}
                        {selectedProduct.isBestSeller && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg"
                          >
                            <FaFire className="inline mr-2" /> Best Seller
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Stock Status */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-6"
                    >
                      {selectedProduct.inStock ? (
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-2xl border border-green-200">
                          <div className="flex items-center">
                            <FaCheckCircle className="text-green-500 text-2xl mr-3" />
                            <div>
                              <h4 className="font-bold text-green-700">
                                In Stock
                              </h4>
                              <p className="text-green-600 text-sm">
                                {selectedProduct.stockCount} units available •
                                Fast delivery
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-2xl border border-red-200">
                          <div className="flex items-center">
                            <FaExclamationTriangle className="text-red-500 text-2xl mr-3" />
                            <div>
                              <h4 className="font-bold text-red-700">
                                Out of Stock
                              </h4>
                              <p className="text-red-600 text-sm">
                                Get notified when available
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>

                    {/* Features */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mt-6"
                    >
                      <h4 className="font-bold text-gray-800 mb-3">
                        Key Features
                      </h4>
                      <div className="space-y-2">
                        {selectedProduct.features?.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * index }}
                            className="flex items-center text-gray-600"
                          >
                            <FaCheckCircle className="text-teal-500 mr-2" />
                            {feature}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Details Section */}
                  <div className="lg:w-3/5 p-6 lg:p-8">
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex items-center mb-4">
                        <div
                          className={`bg-gradient-to-r ${selectedProduct.color} p-3 rounded-xl`}
                        >
                          {selectedProduct.icon}
                        </div>
                        <span className="ml-3 text-sm font-medium text-gray-500 uppercase tracking-wider">
                          {selectedProduct.category}
                        </span>
                      </div>

                      <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                        {selectedProduct.name}
                      </h1>

                      <div className="flex items-center mb-6">
                        <div className="flex mr-4">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`${
                                i < Math.floor(selectedProduct.rating)
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              } mr-1`}
                              size={18}
                            />
                          ))}
                        </div>
                        <span className="text-gray-700 font-bold">
                          {selectedProduct.rating}/5
                        </span>
                        <span className="text-gray-500 ml-2">
                          ({selectedProduct.reviews} reviews)
                        </span>
                      </div>
                    </div>

                    {/* Price */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="mb-8"
                    >
                      <div className="flex items-center mb-2">
                        <span className="text-4xl lg:text-5xl font-bold text-gray-800">
                          ₹{selectedProduct.discountPrice}
                        </span>
                        {selectedProduct.discountPrice <
                          selectedProduct.price && (
                          <>
                            <span className="text-2xl text-gray-500 line-through ml-4">
                              ₹{selectedProduct.price}
                            </span>
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="ml-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-lg font-bold"
                            >
                              Save ₹
                              {selectedProduct.price -
                                selectedProduct.discountPrice}
                            </motion.span>
                          </>
                        )}
                      </div>
                    </motion.div>

                    {/* Description */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="mb-8"
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-3">
                        Description
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {selectedProduct.longDescription}
                      </p>
                    </motion.div>

                    {/* Uses */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mb-8"
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-3">
                        Uses
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedProduct.uses.map((use, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * index }}
                            className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl"
                          >
                            <div className="flex items-center">
                              <FaCheckCircle className="text-teal-500 mr-3" />
                              <span className="text-gray-700">{use}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Quantity Selector */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="mb-8"
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-3">
                        Quantity
                      </h3>
                      <div className="flex items-center">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange("decrease")}
                          className="bg-gray-100 text-gray-700 w-12 h-12 rounded-l-xl flex items-center justify-center hover:bg-gray-200"
                        >
                          <FaMinus />
                        </motion.button>
                        <div className="bg-white border-y border-gray-200 w-16 h-12 flex items-center justify-center font-bold text-xl">
                          {quantity}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange("increase")}
                          className="bg-gray-100 text-gray-700 w-12 h-12 rounded-r-xl flex items-center justify-center hover:bg-gray-200"
                        >
                          <FaPlus />
                        </motion.button>
                        <div className="ml-6">
                          <div className="text-gray-600">Total Price</div>
                          <div className="text-2xl font-bold text-gray-800">
                            ₹{selectedProduct.discountPrice * quantity}
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex flex-col sm:flex-row gap-4"
                    >
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          selectedProduct.inStock &&
                          handleAddToCart(selectedProduct)
                        }
                        disabled={!selectedProduct.inStock}
                        className={`flex items-center justify-center space-x-3 px-8 py-4 rounded-xl font-bold text-lg ${
                          selectedProduct.inStock
                            ? "bg-gradient-to-r from-teal-500 to-emerald-500 hover:shadow-xl"
                            : "bg-gray-300 cursor-not-allowed"
                        } text-white shadow-lg transition-all flex-1`}
                      >
                        <FaShoppingCart />
                        <span>Add to Cart</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          selectedProduct.inStock &&
                          handleBuyNow(selectedProduct)
                        }
                        disabled={!selectedProduct.inStock}
                        className={`flex items-center justify-center space-x-3 px-8 py-4 rounded-xl font-bold text-lg ${
                          selectedProduct.inStock
                            ? "bg-gradient-to-r from-blue-500 to-indigo-500 hover:shadow-xl"
                            : "bg-gray-300 cursor-not-allowed"
                        } text-white shadow-lg transition-all flex-1`}
                      >
                        <FaCreditCard />
                        <span>Buy Now</span>
                      </motion.button>
                    </motion.div>

                    {/* Dosage Info */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6"
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-3">
                        Dosage Information
                      </h3>
                      <p className="text-gray-700 mb-4">
                        {selectedProduct.dosage}
                      </p>
                      <div className="bg-white/80 rounded-xl p-4">
                        <div className="flex items-start">
                          <FaExclamationTriangle className="text-red-500 text-xl mr-3 flex-shrink-0 mt-1" />
                          <p className="text-red-600 text-sm">
                            Important: Consult with a healthcare professional
                            for personalized dosage instructions. Do not exceed
                            recommended dosage. Store in a cool, dry place away
                            from children.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Related Products */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-12"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Related Products
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {products
                    .filter(
                      (p) =>
                        p.category === selectedProduct.category &&
                        p.id !== selectedProduct.id
                    )
                    .slice(0, 4)
                    .map((product) => (
                      <motion.div
                        key={product.id}
                        whileHover={{ y: -5 }}
                        onClick={() => handleViewDetails(product)}
                        className="bg-white rounded-xl p-4 shadow-sm hover:shadow-xl border border-gray-200 cursor-pointer transition-all"
                      >
                        <div className="h-40 rounded-lg overflow-hidden mb-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h4 className="font-bold text-gray-800 mb-2 line-clamp-2">
                          {product.name}
                        </h4>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800">
                            ₹{product.discountPrice}
                          </span>
                          <button className="text-teal-600 hover:text-teal-700 font-medium flex items-center">
                            View <FaArrowRight className="ml-2" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow-xl z-50"
          >
            <div className="flex items-center space-x-3">
              <FaShoppingCart className="text-xl" />
              <div>
                <div className="font-bold">Added to Cart!</div>
                <div className="text-sm opacity-90">
                  {totalCartItems} item{totalCartItems !== 1 ? "s" : ""} in cart
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 border-t border-gray-200 bg-white"
      ></motion.footer>
    </div>
  );
};

export default Product;
