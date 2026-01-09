// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { ref, get } from "firebase/database";
// import { auth, db } from './firebase'; // Adjust path if needed

// const Login = () => {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.email.trim()) newErrors.email = 'Email is required';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address';

//     if (!formData.password) newErrors.password = 'Password is required';
//     else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validateForm();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     setIsSubmitting(true);
//     setErrors({});

//     try {
//       // Sign in with Firebase Auth
//       const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
//       const user = userCredential.user;

//       // Check role in Realtime Database
//       // First, try Admin path (Dr/Admin/{numericId or uid})
//       let role = null;
//       let userData = null;

//       // Since we used numeric ID for users, but uid is always available
//       // We'll check both possible locations

//       // Option 1: Check if admin (assuming admins are under Dr/Admin with uid or numeric)
//       const adminSnapshot = await get(ref(db, `Dr/Admin`));
//       if (adminSnapshot.exists()) {
//         const admins = adminSnapshot.val();
//         // Find if any admin has matching uid
//         const adminEntry = Object.entries(admins).find(([key, val]) => 
//           (typeof val === 'object' && val.uid === user.uid)
//         );
//         if (adminEntry) {
//           role = 'admin';
//           userData = adminEntry[1];
//         }
//       }

//       // Option 2: If not admin, check users (Dr/users/{numericId})
//       if (!role) {
//         const usersSnapshot = await get(ref(db, `Dr/users`));
//         if (usersSnapshot.exists()) {
//           const users = usersSnapshot.val();
//           const userEntry = Object.entries(users).find(([key, val]) => 
//             (typeof val === 'object' && val.uid === user.uid)
//           );
//           if (userEntry) {
//             role = 'user';
//             userData = userEntry[1];
//           }
//         }
//       }

//       if (!role) {
//         setErrors({ submit: 'No profile found. Please register first.' });
//         setIsSubmitting(false);
//         return;
//       }

//       console.log('Login successful:', { role, userData });

//       // Redirect based on role
//       if (role === 'admin') {
//         navigate('/admin-dashboard'); // Change to your admin dashboard route
//       } else if (role === 'user') {
//         navigate('/user-dashboard');   // Change to your user dashboard route
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       let errorMessage = 'Login failed. Please try again.';

//       if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
//         errorMessage = 'Invalid email or password.';
//       } else if (error.code === 'auth/invalid-email') {
//         errorMessage = 'Invalid email address.';
//       } else if (error.code === 'auth/too-many-requests') {
//         errorMessage = 'Too many attempts. Try again later.';
//       }

//       setErrors({ submit: errorMessage });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
//         <div className="p-8 md:p-12">
//           <div className="mb-8">
//             <Link to="/" className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium mb-6">
//               <FaArrowLeft className="mr-2" />
//               Back to Home
//             </Link>
//             <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
//             <p className="text-gray-600">Sign in to your MedCare account</p>
//           </div>

//           {errors.submit && (
//             <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
//               {errors.submit}
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
//               <div className="relative">
//                 <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className={`pl-10 w-full p-3 border ${errors.email ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                   placeholder="you@example.com"
//                 />
//               </div>
//               {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
//               <div className="relative">
//                 <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   className={`pl-10 pr-10 w-full p-3 border ${errors.password ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                   placeholder="••••••••"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2"
//                 >
//                   {showPassword ? <FaEyeSlash className="text-gray-500" /> : <FaEye className="text-gray-500" />}
//                 </button>
//               </div>
//               {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className={`w-full py-3 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center ${
//                 isSubmitting
//                   ? 'bg-teal-400 cursor-not-allowed'
//                   : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 hover:shadow-lg'
//               }`}
//             >
//               {isSubmitting ? (
//                 <>
//                   <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                   Signing In...
//                 </>
//               ) : (
//                 'Sign In'
//               )}
//             </button>
//           </form>

//           <div className="mt-8 text-center">
//             <p className="text-sm text-gray-600">
//               Don't have an account?{' '}
//               <Link to="/register" className="font-medium text-teal-600 hover:text-teal-500">
//                 Register here
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;




import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';
import { signInWithEmailAndPassword } from "firebase/auth";
import { ref, get } from "firebase/database";
import { auth, db } from './firebase'; // Adjust path if needed

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear field-specific errors
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    // Clear submit error when user starts typing
    if (errors.submit) {
      setErrors(prev => ({ ...prev, submit: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Firebase Authentication Sign In
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Step 1: Check if user is Admin
      const adminRef = ref(db, `Dr/Admin/${user.uid}`);
      const adminSnapshot = await get(adminRef);

      if (adminSnapshot.exists()) {
        const adminData = adminSnapshot.val();
        console.log('Admin login successful:', adminData);
        navigate('/admin-dashboard'); // Change to your actual admin route
        return;
      }

      // Step 2: Check if user is regular Patient/User
      const userRef = ref(db, `Dr/users/${user.uid}`);
      const userSnapshot = await get(userRef);

      if (userSnapshot.exists()) {
        const userData = userSnapshot.val();
        console.log('User login successful:', userData);
        navigate('/user-dashboard'); // Change to your actual user/patient dashboard route
        return;
      }

      // If no profile found in either location
      setErrors({ submit: 'Account exists but profile not set up. Please register again or contact support.' });

    } catch (error) {
      console.error('Login error:', error);
      let errorMessage = 'Login failed. Please try again.';

      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          errorMessage = 'Invalid email or password.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        default:
          errorMessage = 'An unexpected error occurred. Please try again.';
      }

      setErrors({ submit: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium mb-6">
              <FaArrowLeft className="mr-2" />
              Back to Home
            </Link>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your MedCare account</p>
          </div>

          {/* Submit Error Message */}
          {errors.submit && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`pl-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all ${
                    errors.email ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password *
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`pl-10 pr-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all ${
                    errors.password ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  disabled={isSubmitting}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center transition-all duration-300 ${
                isSubmitting
                  ? 'bg-teal-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-lg transform hover:scale-105'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-teal-600 hover:text-teal-500 underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;