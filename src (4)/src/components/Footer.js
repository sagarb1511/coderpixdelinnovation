import React, { useState } from 'react';
import { 
  FaHospital, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaEnvelope,
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaYoutube,
  FaWhatsapp,
  FaHeartbeat,
  FaAppleAlt,
  FaBookMedical,
  FaShoppingCart,
  FaHeart,
  FaShieldAlt,
  FaUserMd,
  FaChevronDown,
  FaChevronUp,
  FaHome,
  FaStethoscope,
  FaPills,
  FaClipboardList,
  FaFileMedical
} from 'react-icons/fa';

const Footer = () => {
  const [openSections, setOpenSections] = useState({});

  // Toggle mobile sections
  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Quick links data
  const quickLinks = [
    { id: 1, name: "Healthcare Products", icon: <FaShoppingCart />, link: "#" },
    { id: 2, name: "Hospital Services", icon: <FaHospital />, link: "#" },
    { id: 3, name: "Diet Plans", icon: <FaAppleAlt />, link: "#" },
    { id: 4, name: "E-Books", icon: <FaBookMedical />, link: "#" },
    { id: 5, name: "About Us", icon: <FaUserMd />, link: "#" },
    { id: 6, name: "Contact Us", icon: <FaPhoneAlt />, link: "#" }
  ];

  // Services data
  const services = [
    { id: 1, name: "Online Pharmacy", icon: <FaPills /> },
    { id: 2, name: "Doctor Consultation", icon: <FaStethoscope /> },
    { id: 3, name: "Health Checkup", icon: <FaFileMedical /> },
    { id: 4, name: "Emergency Care", icon: <FaHospital /> },
    { id: 5, name: "Diet Planning", icon: <FaClipboardList /> },
    { id: 6, name: "Medical Store", icon: <FaHome /> }
  ];

  // Social media data
  const socialMedia = [
    { id: 1, name: "Facebook", icon: <FaFacebook />, link: "#", color: "hover:text-blue-500 hover:bg-blue-900/20" },
    { id: 2, name: "Twitter", icon: <FaTwitter />, link: "#", color: "hover:text-blue-400 hover:bg-blue-800/20" },
    { id: 3, name: "Instagram", icon: <FaInstagram />, link: "#", color: "hover:text-pink-500 hover:bg-pink-900/20" },
    { id: 4, name: "LinkedIn", icon: <FaLinkedin />, link: "#", color: "hover:text-blue-600 hover:bg-blue-900/20" },
    { id: 5, name: "YouTube", icon: <FaYoutube />, link: "#", color: "hover:text-red-500 hover:bg-red-900/20" },
    { id: 6, name: "WhatsApp", icon: <FaWhatsapp />, link: "#", color: "hover:text-green-500 hover:bg-green-900/20" }
  ];

  // Contact info
  const contactInfo = [
    { id: 1, icon: <FaPhoneAlt />, text: "+91 1800 123 4567", desc: "Toll Free" },
    { id: 2, icon: <FaPhoneAlt />, text: "+91 98765 43210", desc: "Emergency" },
    { id: 3, icon: <FaMapMarkerAlt />, text: "Healthcare City, Mumbai", desc: "Head Office" },
    { id: 4, icon: <FaEnvelope />, text: "support@medcare.com", desc: "Email Support" }
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white w-full">
      {/* Top Section */}
      <div className="pt-8 pb-8 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Mobile - Accordion Layout */}
          <div className="lg:hidden space-y-4">
            {/* Brand Section - Always visible on mobile */}
            <div className="bg-gray-800/50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-lg mr-3">
                    <FaHospital className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">MedCare</h3>
                    <p className="text-teal-200 text-xs">Complete Healthcare Solution</p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-400 text-sm mb-4">
                Your trusted partner for comprehensive healthcare services, products, and expert guidance.
              </p>
              
              {/* Social Media - Mobile */}
              <div>
                <h4 className="font-bold mb-3 text-sm">Follow Us</h4>
                <div className="flex justify-center gap-2">
                  {socialMedia.slice(0, 4).map((social) => (
                    <a
                      key={social.id}
                      href={social.link}
                      className={`bg-gray-800 hover:bg-gray-700 p-2 rounded-lg transition-all ${social.color}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <div className="text-lg">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links - Accordion */}
            <div className="bg-gray-800/50 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleSection('quickLinks')}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div className="flex items-center">
                  <FaHeart className="text-red-400 mr-3" />
                  <h4 className="font-bold">Quick Links</h4>
                </div>
                {openSections.quickLinks ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              
              {openSections.quickLinks && (
                <div className="px-4 pb-4">
                  <ul className="space-y-2">
                    {quickLinks.map((link) => (
                      <li key={link.id}>
                        <a 
                          href={link.link} 
                          className="text-gray-400 hover:text-white transition flex items-center py-2"
                        >
                          <span className="mr-3 text-teal-400">{link.icon}</span>
                          <span>{link.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Services - Accordion */}
            <div className="bg-gray-800/50 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleSection('services')}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div className="flex items-center">
                  <FaShieldAlt className="text-blue-400 mr-3" />
                  <h4 className="font-bold">Services</h4>
                </div>
                {openSections.services ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              
              {openSections.services && (
                <div className="px-4 pb-4">
                  <ul className="space-y-2">
                    {services.map((service) => (
                      <li key={service.id}>
                        <a 
                          href="#" 
                          className="text-gray-400 hover:text-white transition flex items-center py-2"
                        >
                          <span className="mr-3 text-emerald-400">{service.icon}</span>
                          <span>{service.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Contact Info - Accordion */}
            <div className="bg-gray-800/50 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleSection('contact')}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-orange-400 mr-3" />
                  <h4 className="font-bold">Contact Info</h4>
                </div>
                {openSections.contact ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              
              {openSections.contact && (
                <div className="px-4 pb-4 space-y-3">
                  {contactInfo.map((info) => (
                    <div key={info.id} className="flex items-center">
                      <div className="bg-gray-800 p-2 rounded-lg mr-3">
                        <div className="text-teal-400">
                          {info.icon}
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{info.text}</p>
                        <p className="text-gray-400 text-xs">{info.desc}</p>
                      </div>
                    </div>
                  ))}
                  
                  {/* Newsletter - Mobile */}
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <h5 className="font-bold mb-2 text-sm">Subscribe to Newsletter</h5>
                    <div className="flex">
                      <input
                        type="email"
                        placeholder="Your email"
                        className="bg-gray-800 text-white px-3 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-teal-500 flex-grow text-sm"
                      />
                      <button className="bg-gradient-to-r from-teal-500 to-emerald-500 px-3 py-2 rounded-r-lg hover:opacity-90 transition-opacity text-sm">
                        Subscribe
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop - Grid Layout */}
          <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div>
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-3 rounded-xl mr-4">
                  <FaHospital className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">MedCare</h3>
                  <p className="text-teal-200 text-sm">Complete Healthcare Solution</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 text-sm">
                Your trusted partner for comprehensive healthcare services, products, and expert guidance. 
                We provide complete healthcare solutions for your wellness needs.
              </p>
              
              {/* Social Media Icons */}
              <div className="mb-6">
                <h4 className="text-lg font-bold mb-4">Follow Us</h4>
                <div className="flex flex-wrap gap-3">
                  {socialMedia.map((social) => (
                    <a
                      key={social.id}
                      href={social.link}
                      className={`bg-gray-800 hover:bg-gray-700 p-3 rounded-lg transition-all duration-300 ${social.color} transform hover:-translate-y-1`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <div className="text-xl">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6 flex items-center">
                <FaHeart className="text-red-400 mr-2" /> Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <a 
                      href={link.link} 
                      className="text-gray-400 hover:text-white transition flex items-center group"
                    >
                      <span className="mr-3 text-teal-400 transition-transform group-hover:scale-110">{link.icon}</span>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-6 flex items-center">
                <FaShieldAlt className="text-blue-400 mr-2" /> Services
              </h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.id}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-white transition flex items-center group"
                    >
                      <span className="mr-3 text-emerald-400 transition-transform group-hover:scale-110">{service.icon}</span>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">{service.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-6 flex items-center">
                <FaMapMarkerAlt className="text-orange-400 mr-2" /> Contact Info
              </h4>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.id} className="flex items-start">
                    <div className="bg-gray-800 p-2 rounded-lg mr-3 mt-1">
                      <div className="text-teal-400">
                        {info.icon}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium">{info.text}</p>
                      <p className="text-gray-400 text-sm">{info.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Newsletter Subscription */}
              <div className="mt-8">
                <h5 className="font-bold mb-3 text-sm">Subscribe to Newsletter</h5>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-500 flex-grow text-sm"
                  />
                  <button className="bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2 rounded-r-lg hover:opacity-90 transition-opacity text-sm">
                    Subscribe
                  </button>
                </div>
                <p className="text-gray-500 text-xs mt-2">
                  Get health tips and updates
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4 md:py-6 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-xs sm:text-sm">
                © 2024 MedCare Platform. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                <FaShieldAlt className="inline mr-1" /> 
                Your health and privacy are our priority
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition text-xs sm:text-sm">Privacy Policy</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition text-xs sm:text-sm">Terms of Service</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition text-xs sm:text-sm">Cookie Policy</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition text-xs sm:text-sm">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Notice - Mobile */}
      <div className="lg:hidden bg-gradient-to-r from-red-900/40 to-red-800/40 border-t border-red-800/50 py-3 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center">
            <FaHospital className="text-red-400 mr-2 text-sm" />
            <p className="text-xs text-center">
              <span className="font-bold">Emergency:</span> Call{" "}
              <span className="font-bold text-red-300">102</span> immediately
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;