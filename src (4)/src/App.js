
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';

// import HomePage from './pages/HomePage';
// import AboutUs from './pages/AboutUs';
// import Dietplan from './pages/Dietplan';
// import ContactUs from './pages/ContactUs';
// import Ebook from './pages/Ebook';
// import Hospital from './pages/Hospital';
// import Product from './pages/Product';
// import Rigester from './pages/Rigester';
// import Login from './Login';


// import AdminSidebar from './Admin/AdminSidebar';
// import AdminNavbar from './Admin/AdminNavbar';
// import AdminDashboard from './Admin/AdminDashboard';


// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/about" element={<AboutUs />} />
//         <Route path="/diet-plans" element={<Dietplan />} />
//         <Route path="/contact" element={<ContactUs />} />
//         <Route path="/ebooks" element={<Ebook />} />
//         <Route path="/hospital" element={<Hospital />} />
//         <Route path="/products" element={<Product />} />
//         <Route path="/register" element={<Rigester />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// }

// export default App;









import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AdminNavbar from './Admin/AdminNavbar';
import AdminSidebar from './Admin/AdminSidebar';
import AdminDashboard from './Admin/AdminDashboard';
import AdminProductAdd from './Admin/AdminProductAdd';
import AdminViewproducts from './Admin/AdminViewproduct';
import AdminAddDietPlan from './Admin/AdminAddDietPlan';
import AdminViewDiet from './Admin/AdminViewDite';
import AdminAddEbook from './Admin/AdminAddEbook';



function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <AdminSidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Fixed Navbar */}
          <AdminNavbar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />

          {/* Page Content - Scrollable */}
          <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 to-teal-50/30">
            <div className="container mx-auto px-4 py-6 lg:px-8">
              <Routes>
                <Route path="/" element={<AdminDashboard />} />
                <Route path="/admin/products/add" element={<AdminProductAdd />} />
                <Route path="/admin/products/edit/:productId" element={<AdminProductAdd />} />
                <Route path="/admin/products" element={<AdminViewproducts />} />
                <Route path="/admin/diet-plans/add" element={<AdminAddDietPlan />} />
                <Route path="/admin/diet-plans/edit/:planId" element={<AdminAddDietPlan />} />
                <Route path="/admin/diet-plans" element={<AdminViewDiet />} />
                <Route path="/admin/ebooks/add" element={<AdminAddEbook />} />
              </Routes>
            </div>
          </main>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </div>
    </Router>
  );
}

export default App;