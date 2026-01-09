import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaMoneyBillWave,
  FaBook,
  FaAppleAlt,
  FaChartLine,
  FaUserPlus,
  FaExclamationTriangle,
  FaEnvelope,
  FaHospital,
  FaUserMd,
  FaPlus,
  FaEdit,
  FaArrowRight,
  FaEye,
  FaCalendarAlt,
  FaRupeeSign,
  FaPhoneAlt,
  FaHeartbeat
} from 'react-icons/fa';
import { GiMedicalPack } from 'react-icons/gi';

const AdminDashboard = () => {
  // Mock data (replace with API calls later)
  const dashboardData = {
    totalUsers: 1254,
    totalProducts: 89,
    totalOrders: 568,
    totalRevenue: 245678,
    totalEbooks: 24,
    totalDietPlans: 18,
    newMessages: 7
  };

  const recentOrders = [
    { id: 'ORD-78945', user: 'John Doe', amount: 2499, status: 'Paid', date: '2024-01-15', delivery: 'Delivered' },
    { id: 'ORD-78946', user: 'Sarah Smith', amount: 1899, status: 'Pending', date: '2024-01-15', delivery: 'Processing' },
    { id: 'ORD-78947', user: 'Rajesh Kumar', amount: 3299, status: 'Paid', date: '2024-01-14', delivery: 'Shipped' },
    { id: 'ORD-78948', user: 'Priya Sharma', amount: 999, status: 'Failed', date: '2024-01-14', delivery: 'Pending' },
    { id: 'ORD-78949', user: 'Amit Patel', amount: 4599, status: 'Paid', date: '2024-01-13', delivery: 'Delivered' }
  ];

  const recentUsers = [
    { name: 'Dr. Ramesh Gupta', email: 'dr.ramesh@email.com', date: '2024-01-15', status: 'Active' },
    { name: 'Anjali Desai', email: 'anjali.d@email.com', date: '2024-01-14', status: 'Active' },
    { name: 'Suresh Reddy', email: 'suresh.r@email.com', date: '2024-01-14', status: 'Active' },
    { name: 'Meera Iyer', email: 'meera.i@email.com', date: '2024-01-13', status: 'Active' },
    { name: 'Vikram Singh', email: 'vikram.s@email.com', date: '2024-01-12', status: 'Active' }
  ];

  const stockAlerts = [
    { name: 'Vitamin C Tablets', stock: 8, minStock: 20, status: 'Low' },
    { name: 'Blood Pressure Monitor', stock: 3, minStock: 10, status: 'Low' },
    { name: 'Diabetes Strips', stock: 0, minStock: 15, status: 'Out of Stock' },
    { name: 'Surgical Masks (50 pack)', stock: 12, minStock: 25, status: 'Low' },
    { name: 'Hand Sanitizer 500ml', stock: 25, minStock: 30, status: 'Low' }
  ];

  const contactMessages = [
    { name: 'Rohit Verma', email: 'rohit.v@email.com', message: 'Need information about diabetes monitoring devices...', time: '2 hours ago' },
    { name: 'Neha Kapoor', email: 'neha.k@email.com', message: 'When will the new diet plans be available?', time: '4 hours ago' },
    { name: 'Dr. Arjun Nair', email: 'arjun.n@email.com', message: 'Interested in bulk purchase for hospital...', time: '1 day ago' }
  ];

  const hospitalInfo = {
    name: 'MedCare General Hospital',
    doctor: 'Dr. Niten Gathge (MD)',
    specialty: 'Cardiology & General Medicine',
    emergency: 'Available 24/7',
    contact: '+91 98765 43210',
    rating: '4.8/5'
  };

  const summaryCards = [
    { title: 'Total Users', value: dashboardData.totalUsers, icon: <FaUsers />, color: 'from-blue-500 to-cyan-500', change: '+12%', link: '/admin/users' },
    { title: 'Total Products', value: dashboardData.totalProducts, icon: <FaBox />, color: 'from-emerald-500 to-green-500', change: '+5%', link: '/admin/products' },
    { title: 'Total Orders', value: dashboardData.totalOrders, icon: <FaShoppingCart />, color: 'from-purple-500 to-pink-500', change: '+23%', link: '/admin/orders' },
    { title: 'Total Revenue', value: `₹${dashboardData.totalRevenue.toLocaleString('en-IN')}`, icon: <FaMoneyBillWave />, color: 'from-amber-500 to-orange-500', change: '+18%', link: '/admin/reports' },
    { title: 'E-Books', value: dashboardData.totalEbooks, icon: <FaBook />, color: 'from-indigo-500 to-blue-500', change: '+3%', link: '/admin/ebooks' },
    { title: 'Diet Plans', value: dashboardData.totalDietPlans, icon: <FaAppleAlt />, color: 'from-teal-500 to-emerald-500', change: '+7%', link: '/admin/diet-plans' }
  ];

  const quickActions = [
    { title: 'Add Product', icon: <FaPlus className="text-3xl" />, link: '/admin/products/add', color: 'bg-gradient-to-r from-emerald-500 to-green-500' },
    { title: 'Add E-Book', icon: <FaBook className="text-3xl" />, link: '/admin/ebooks/add', color: 'bg-gradient-to-r from-indigo-500 to-blue-500' },
    { title: 'Add Diet Plan', icon: <FaAppleAlt className="text-3xl" />, link: '/admin/diet-plans/add', color: 'bg-gradient-to-r from-teal-500 to-emerald-500' },
    { title: 'Update Hospital Info', icon: <FaEdit className="text-3xl" />, link: '/admin/hospital/details', color: 'bg-gradient-to-r from-purple-500 to-pink-500' }
  ];

  const getStatusColor = (status) => {
    const map = {
      Paid: 'bg-green-100 text-green-800',
      Delivered: 'bg-green-100 text-green-800',
      Pending: 'bg-yellow-100 text-yellow-800',
      Processing: 'bg-blue-100 text-blue-800',
      Failed: 'bg-red-100 text-red-800'
    };
    return map[status] || 'bg-gray-100 text-gray-800';
  };

  const getStockStatusColor = (status) => {
    return status === 'Out of Stock' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800';
  };

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-teal-50 to-emerald-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Dashboard Overview</h1>
            <p className="text-gray-600 mt-3 text-lg">
              Welcome back, <span className="font-semibold text-teal-700">Admin</span>! Here's your platform summary as of today.
            </p>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <FaCalendarAlt className="text-teal-600" />
            <span className="font-medium">{today}</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-10">
        {summaryCards.map((card, i) => (
          <Link
            key={i}
            to={card.link}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-3">{card.value}</p>
                  <p className="text-sm text-green-600 font-semibold mt-3 flex items-center">
                    <FaChartLine className="mr-1" />
                    {card.change} <span className="text-gray-500 ml-1">vs last month</span>
                  </p>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg`}>
                  {card.icon}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-gradient-to-r from-teal-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-semibold text-teal-700 flex items-center">
                View Details <FaArrowRight className="ml-2 text-xs" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
        {/* Recent Orders & Users */}
        <div className="xl:col-span-2 space-y-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Recent Orders</h2>
              <Link to="/admin/orders" className="text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Order ID</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Customer</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Amount</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-teal-50/30 transition-colors">
                      <td className="px-6 py-5">
                        <div className="font-semibold text-gray-900">{order.id}</div>
                        <div className="text-sm text-gray-500">{order.date}</div>
                      </td>
                      <td className="px-6 py-5 font-medium text-gray-800">{order.user}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-center font-bold text-gray-900">
                          <FaRupeeSign className="mr-1 text-gray-600" />
                          {order.amount.toLocaleString('en-IN')}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">{order.delivery}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Users */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">New Users</h2>
              <Link to="/admin/users" className="text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
            </div>
            <div className="p-6 space-y-4">
              {recentUsers.map((user) => (
                <div key={user.email} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-teal-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center">
                      <FaUserPlus className="text-blue-600 text-xl" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{user.name}</h4>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{user.date}</p>
                    <span className="inline-block mt-1 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                      {user.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Sections */}
        <div className="space-y-8">
          {/* Stock Alerts */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FaExclamationTriangle className="text-amber-500" />
                Stock Alerts
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {stockAlerts.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-4">
                    <GiMedicalPack className="text-2xl text-amber-600" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Stock: <strong>{item.stock}</strong> units</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`block px-3 py-1.5 rounded-full text-xs font-bold ${getStockStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <Link to="/admin/products" className="block text-center py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors">
                Manage Inventory
              </Link>
            </div>
          </div>

          {/* Hospital Info */}
          <div className="bg-gradient-to-br from-teal-600 via-emerald-600 to-teal-700 rounded-2xl shadow-xl text-white overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <FaHospital />
                  Hospital Info
                </h2>
                <FaHeartbeat className="text-4xl opacity-50 animate-pulse" />
              </div>

              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur rounded-2xl p-5">
                  <h3 className="text-xl font-bold">{hospitalInfo.name}</h3>
                  <p className="text-teal-200 mt-1">Premier Healthcare Provider</p>
                </div>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FaUserMd className="text-xl" />
                    </div>
                    <div>
                      <p className="text-teal-200 text-sm">Chief Consultant</p>
                      <p className="font-bold text-lg">{hospitalInfo.doctor}</p>
                      <p className="text-sm opacity-90">{hospitalInfo.specialty}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FaPhoneAlt className="text-xl" />
                    </div>
                    <div>
                      <p className="text-teal-200 text-sm">Emergency Hotline</p>
                      <p className="font-bold text-lg">{hospitalInfo.contact}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-3 py-1 bg-green-500/30 rounded-lg text-sm">{hospitalInfo.emergency}</span>
                        <span className="px-3 py-1 bg-amber-400/30 rounded-lg text-sm">★ {hospitalInfo.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-white/20">
              <Link to="/admin/hospital/details" className="block text-center py-3 bg-white/20 hover:bg-white/30 backdrop-blur rounded-xl font-semibold transition-all">
                <FaEdit className="inline mr-2" />
                Update Information
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-6">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.link}
                className={`${action.color} text-white rounded-2xl p-8 flex flex-col items-center justify-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group`}
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform">
                  {action.icon}
                </div>
                <span className="font-bold text-lg">{action.title}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Queries */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center">
                  <FaEnvelope className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Contact Queries</h2>
                  <p className="text-gray-600">{dashboardData.newMessages} unread messages</p>
                </div>
              </div>
              <Link to="/admin/contact" className="text-teal-600 hover:text-teal-700 font-medium">View All →</Link>
            </div>
          </div>
          <div className="p-6 space-y-5">
            {contactMessages.map((msg) => (
              <div key={msg.email} className="p-5 border border-gray-200 rounded-2xl hover:border-teal-400 hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-gray-800">{msg.name}</h4>
                    <p className="text-sm text-gray-600">{msg.email}</p>
                  </div>
                  <span className="text-sm text-gray-500">{msg.time}</span>
                </div>
                <p className="text-gray-700 line-clamp-2">{msg.message}</p>
                <div className="mt-4 text-right">
                  <button className="text-teal-600 hover:text-teal-700 font-medium text-sm flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <FaEye className="mr-2" />
                    View Message
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;