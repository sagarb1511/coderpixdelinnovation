import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaCog,
  FaKey,
  FaSignOutAlt,
  FaHome,
  FaShoppingCart,
  FaEnvelope,
  FaExclamationTriangle,
  FaChevronDown,
  FaUser,
  FaChartLine
} from 'react-icons/fa';
import { GiMedicinePills } from 'react-icons/gi';

const AdminNavbar = ({ toggleSidebar, isSidebarOpen }) => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Order Received',
      description: 'Order #ORD-78945 from John Doe',
      time: '5 min ago',
      icon: <FaShoppingCart className="text-blue-500" />,
      read: false,
      type: 'order'
    },
    {
      id: 2,
      title: 'Contact Query',
      description: 'New message from Sarah Johnson',
      time: '15 min ago',
      icon: <FaEnvelope className="text-green-500" />,
      read: false,
      type: 'contact'
    },
    {
      id: 3,
      title: 'Low Stock Alert',
      description: 'Vitamin C tablets stock below 10 units',
      time: '1 hour ago',
      icon: <FaExclamationTriangle className="text-red-500" />,
      read: false,
      type: 'alert'
    },
    {
      id: 4,
      title: 'Order Delivered',
      description: 'Order #ORD-78944 delivered successfully',
      time: '2 hours ago',
      icon: <FaShoppingCart className="text-purple-500" />,
      read: true,
      type: 'order'
    },
    {
      id: 5,
      title: 'New User Registered',
      description: 'Dr. Rajesh Kumar joined the platform',
      time: '3 hours ago',
      icon: <FaUser className="text-teal-500" />,
      read: true,
      type: 'user'
    }
  ]);

  const handleLogout = () => {
    // Add logout logic here
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const handleNotificationClick = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
    setUnreadNotifications(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
    setUnreadNotifications(0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/admin/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  useEffect(() => {
    const unread = notifications.filter(n => !n.read).length;
    setUnreadNotifications(unread);
  }, [notifications]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-dropdown') && isProfileOpen) {
        setIsProfileOpen(false);
      }
      if (!event.target.closest('.notifications-dropdown') && isNotificationsOpen) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isProfileOpen, isNotificationsOpen]);

  return (
    <nav className="bg-gradient-to-r from-teal-800 to-emerald-800 text-white shadow-lg sticky top-0 z-40">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* LEFT SIDE */}
          <div className="flex items-center space-x-4">
            {/* Sidebar Toggle Button */}
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-teal-700 transition-colors lg:hidden"
              aria-label="Toggle sidebar"
            >
              {isSidebarOpen ? (
                <FaTimes className="text-xl" />
              ) : (
                <FaBars className="text-xl" />
              )}
            </button>

            {/* Logo and Title */}
            <Link to="/admin/dashboard" className="flex items-center space-x-3 group">
              <div className="bg-white p-2 rounded-xl shadow-lg">
                <div className="h-10 w-10 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <GiMedicinePills className="text-xl text-white" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold tracking-tight group-hover:text-teal-200 transition-colors">
                  MedCare Admin
                </h1>
                <p className="text-xs text-teal-300">Healthcare Management System</p>
              </div>
              <div className="sm:hidden">
                <h1 className="text-lg font-bold">Admin Panel</h1>
              </div>
            </Link>

            {/* Dashboard Quick Link - Desktop */}
            <Link
              to="/admin/dashboard"
              className="hidden md:flex items-center space-x-2 px-4 py-2 bg-teal-700/50 hover:bg-teal-700 rounded-lg transition-colors"
            >
              <FaChartLine />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="hidden md:block relative">
              <form onSubmit={handleSearch} className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, orders, users..."
                  className="pl-10 pr-4 py-2 w-64 lg:w-80 bg-white/10 backdrop-blur-sm border border-teal-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder-teal-300 text-white"
                />
                <button
                  type="submit"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <span className="text-xs text-teal-300 bg-teal-700 px-2 py-1 rounded">⌘K</span>
                </button>
              </form>
            </div>

            {/* Mobile Search Button */}
            <button className="md:hidden p-2 rounded-lg hover:bg-teal-700 transition-colors">
              <FaSearch className="text-lg" />
            </button>

            {/* Notifications */}
            <div className="relative notifications-dropdown">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2 rounded-lg hover:bg-teal-700 transition-colors"
                aria-label="Notifications"
              >
                <FaBell className="text-lg" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold h-5 w-5 rounded-full flex items-center justify-center animate-pulse">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-gray-800 rounded-xl shadow-2xl z-50 border border-teal-100">
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-lg text-gray-800">Notifications</h3>
                      {unreadNotifications > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          onClick={() => handleNotificationClick(notification.id)}
                          className={`p-3 rounded-lg cursor-pointer transition-all ${
                            notification.read
                              ? 'bg-gray-50 hover:bg-gray-100'
                              : 'bg-teal-50 border-l-4 border-teal-500 hover:bg-teal-100'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className="mt-1">{notification.icon}</div>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <h4 className="font-semibold text-gray-800">
                                  {notification.title}
                                </h4>
                                <span className="text-xs text-gray-500">
                                  {notification.time}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">
                                {notification.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <Link
                        to="/admin/notifications"
                        className="block w-full text-center py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-lg hover:opacity-90 transition-opacity"
                      >
                        View All Notifications
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile Dropdown */}
            <div className="relative profile-dropdown">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-teal-700 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <FaUserCircle className="w-8 h-8 text-teal-300" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-teal-800"></div>
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-medium">Admin User</p>
                    <p className="text-xs text-teal-300">Super Admin</p>
                  </div>
                  <FaChevronDown className={`text-sm transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-gray-800 rounded-xl shadow-2xl z-50 border border-teal-100">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gradient-to-r from-teal-100 to-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                        <FaUserCircle className="text-2xl text-teal-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">Admin User</h4>
                        <p className="text-sm text-gray-600">admin@medcare.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <Link
                      to="/admin/profile"
                      className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-lg transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <FaUserCircle className="text-teal-600" />
                      <span className="font-medium text-gray-700">My Profile</span>
                    </Link>

                    <Link
                      to="/admin/change-password"
                      className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-lg transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <FaKey className="text-teal-600" />
                      <span className="font-medium text-gray-700">Change Password</span>
                    </Link>

                    <Link
                      to="/admin/settings"
                      className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-lg transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <FaCog className="text-teal-600" />
                      <span className="font-medium text-gray-700">Settings</span>
                    </Link>

                    <div className="border-t border-gray-200 my-2"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 p-3 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                    >
                      <FaSignOutAlt />
                      <span className="font-medium">Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4 px-2">
          <form onSubmit={handleSearch} className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, orders, users..."
              className="pl-10 pr-4 py-2 w-full bg-white/10 backdrop-blur-sm border border-teal-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder-teal-300 text-white"
            />
          </form>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;