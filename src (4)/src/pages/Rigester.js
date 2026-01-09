// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   FaUser, FaEnvelope, FaPhone, FaLock,
//   FaEye, FaEyeSlash, FaCheck,
//   FaGoogle, FaFacebook, FaApple, FaArrowLeft
// } from 'react-icons/fa';
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { ref, set } from "firebase/database";
// import { auth, db } from '../firebase'; // Make sure path is correct

// const Register = () => {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     password: '',
//     confirmPassword: '',
//     termsAccepted: false
//   });
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.fullName.trim()) {
//       newErrors.fullName = 'Full name is required';
//     } else if (formData.fullName.length < 3) {
//       newErrors.fullName = 'Name must be at least 3 characters';
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!emailRegex.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     const mobileRegex = /^[6-9]\d{9}$/;
//     if (!formData.mobile) {
//       newErrors.mobile = 'Mobile number is required';
//     } else if (!mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = 'Please enter a valid 10-digit mobile number';
//     }

//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (!passwordRegex.test(formData.password)) {
//       newErrors.password = 'Password must be 8+ chars with uppercase, lowercase, number & special character';
//     }

//     if (!formData.confirmPassword) {
//       newErrors.confirmPassword = 'Please confirm your password';
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }

//     if (!formData.termsAccepted) {
//       newErrors.termsAccepted = 'You must accept the terms and conditions';
//     }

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

//     try {
//       // Create user in Firebase Authentication (password is securely handled here)
//       const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
//       const user = userCredential.user;

//       // Store ONLY safe data in Realtime Database (NO PASSWORD!)
//       await set(ref(db, `Dr/Admin/`), {
//         fullName: formData.fullName,
//         email: formData.email,
//         mobile: formData.mobile,
//         createdAt: new Date().toISOString(),
//         role: 'admin',
//         uid: user.uid
//       });

//       console.log('User registered and profile saved:', user.uid);

//       navigate('/login', {
//         state: {
//           message: 'Registration successful! Please login.',
//           email: formData.email
//         }
//       });
//     } catch (error) {
//       console.error('Registration error:', error);
//       let errorMessage = 'Registration failed. Please try again.';

//       if (error.code === 'auth/email-already-in-use') {
//         errorMessage = 'This email is already registered.';
//       } else if (error.code === 'auth/weak-password') {
//         errorMessage = 'Password is too weak.';
//       } else if (error.code === 'auth/invalid-email') {
//         errorMessage = 'Invalid email address.';
//       }

//       setErrors({ submit: errorMessage });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const getPasswordStrength = (password) => {
//     if (!password) return { strength: 0, label: '', color: 'gray' };

//     let strength = 0;
//     if (password.length >= 8) strength++;
//     if (/[a-z]/.test(password)) strength++;
//     if (/[A-Z]/.test(password)) strength++;
//     if (/\d/.test(password)) strength++;
//     if (/[@$!%*?&]/.test(password)) strength++;

//     const levels = [
//       { label: 'Very Weak', color: 'red' },
//       { label: 'Weak', color: 'orange' },
//       { label: 'Fair', color: 'yellow' },
//       { label: 'Good', color: 'lightgreen' },
//       { label: 'Strong', color: 'green' }
//     ];

//     return levels[strength - 1] || { strength: 0, label: '', color: 'gray' };
//   };

//   const passwordStrength = getPasswordStrength(formData.password);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 flex items-center justify-center p-4">
//       <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
//         <div className="grid grid-cols-1 lg:grid-cols-2">
//           {/* Left Side - Form */}
//           <div className="p-8 md:p-12">
//             <div className="mb-8">
//               <Link to="/" className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium mb-6">
//                 <FaArrowLeft className="mr-2" />
//                 Back to Home
//               </Link>
//               <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Your Account</h2>
//               <p className="text-gray-600">Join our healthcare community today</p>
//             </div>

//             {errors.submit && (
//               <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
//                 {errors.submit}
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-6">

//               {/* Full Name */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
//                 <div className="relative">
//                   <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleChange}
//                     className={`pl-10 w-full p-3 border ${errors.fullName ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500`}
//                     placeholder="John Doe"
//                   />
//                 </div>
//                 {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
//                 <div className="relative">
//                   <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className={`pl-10 w-full p-3 border ${errors.email ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500`}
//                     placeholder="you@example.com"
//                   />
//                 </div>
//                 {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
//               </div>

//               {/* Mobile */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number *</label>
//                 <div className="flex">
//                   <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-xl bg-gray-50 text-gray-600">+91</span>
//                   <div className="relative flex-1">
//                     <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="tel"
//                       name="mobile"
//                       value={formData.mobile}
//                       onChange={handleChange}
//                       maxLength="10"
//                       className={`pl-10 w-full p-3 border ${errors.mobile ? 'border-red-300' : 'border-gray-300'} rounded-r-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500`}
//                       placeholder="9876543210"
//                     />
//                   </div>
//                 </div>
//                 {errors.mobile && <p className="mt-1 text-sm text-red-600">{errors.mobile}</p>}
//               </div>

//               {/* Password */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
//                 <div className="relative">
//                   <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     className={`pl-10 pr-10 w-full p-3 border ${errors.password ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500`}
//                     placeholder="••••••••"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2"
//                   >
//                     {showPassword ? <FaEyeSlash className="text-gray-500" /> : <FaEye className="text-gray-500" />}
//                   </button>
//                 </div>

//                 {formData.password && (
//                   <div className="mt-3">
//                     <div className="flex justify-between mb-1">
//                       <span className="text-xs text-gray-600">Strength:</span>
//                       <span className={`text-xs font-bold ${
//                         passwordStrength.color === 'red' ? 'text-red-600' :
//                         passwordStrength.color === 'orange' ? 'text-orange-600' :
//                         passwordStrength.color === 'yellow' ? 'text-yellow-600' :
//                         passwordStrength.color === 'lightgreen' ? 'text-green-500' :
//                         'text-green-600'
//                       }`}>
//                         {passwordStrength.label}
//                       </span>
//                     </div>
//                     <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                       <div
//                         className={`h-full transition-all duration-300 ${
//                           passwordStrength.color === 'red' ? 'bg-red-500' :
//                           passwordStrength.color === 'orange' ? 'bg-orange-500' :
//                           passwordStrength.color === 'yellow' ? 'bg-yellow-500' :
//                           passwordStrength.color === 'lightgreen' ? 'bg-green-400' :
//                           'bg-green-500'
//                         }`}
//                         style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
//                       />
//                     </div>
//                   </div>
//                 )}

//                 <div className="mt-3 space-y-1 text-xs text-gray-600">
//                   <p className="flex items-center"><FaCheck className={`mr-2 ${formData.password.length >= 8 ? 'text-green-500' : 'text-gray-400'}`} /> At least 8 characters</p>
//                   <p className="flex items-center"><FaCheck className={`mr-2 ${/[a-z]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One lowercase letter</p>
//                   <p className="flex items-center"><FaCheck className={`mr-2 ${/[A-Z]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One uppercase letter</p>
//                   <p className="flex items-center"><FaCheck className={`mr-2 ${/\d/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One number</p>
//                   <p className="flex items-center"><FaCheck className={`mr-2 ${/[@$!%*?&]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One special character</p>
//                 </div>

//                 {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}
//               </div>

//               {/* Confirm Password */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
//                 <div className="relative">
//                   <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     type={showConfirmPassword ? "text" : "password"}
//                     name="confirmPassword"
//                     value={formData.confirmPassword}
//                     onChange={handleChange}
//                     className={`pl-10 pr-10 w-full p-3 border ${errors.confirmPassword ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500`}
//                     placeholder="••••••••"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2"
//                   >
//                     {showConfirmPassword ? <FaEyeSlash className="text-gray-500" /> : <FaEye className="text-gray-500" />}
//                   </button>
//                 </div>
//                 {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
//               </div>

//               {/* Terms */}
//               <div className="flex items-start space-x-3">
//                 <input
//                   id="terms"
//                   name="termsAccepted"
//                   type="checkbox"
//                   checked={formData.termsAccepted}
//                   onChange={handleChange}
//                   className={`mt-1 h-4 w-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500 ${errors.termsAccepted ? 'border-red-300' : ''}`}
//                 />
//                 <label htmlFor="terms" className="text-sm text-gray-700">
//                   I agree to the <Link to="/terms" className="text-teal-600 hover:underline">Terms of Service</Link> and{' '}
//                   <Link to="/privacy" className="text-teal-600 hover:underline">Privacy Policy</Link>
//                 </label>
//               </div>
//               {errors.termsAccepted && <p className="text-sm text-red-600 -mt-4">{errors.termsAccepted}</p>}

//               {/* Submit */}
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center transition-all ${
//                   isSubmitting
//                     ? 'bg-teal-400 cursor-not-allowed'
//                     : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-lg'
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <>
//                     <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
//                     Creating Account...
//                   </>
//                 ) : (
//                   'Create Account'
//                 )}
//               </button>
//             </form>

//             {/* Social & Login Link */}
//             <div className="mt-8">
//               <div className="relative">
//                 <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300" /></div>
//                 <div className="relative flex justify-center text-sm"><span className="px-4 bg-white text-gray-500">Or continue with</span></div>
//               </div>
//               <div className="mt-6 grid grid-cols-3 gap-3">
//                 <button type="button" className="flex justify-center items-center py-3 border border-gray-300 rounded-xl hover:bg-gray-50"><FaGoogle className="text-red-500 text-lg" /></button>
//                 <button type="button" className="flex justify-center items-center py-3 border border-gray-300 rounded-xl hover:bg-gray-50"><FaFacebook className="text-blue-600 text-lg" /></button>
//                 <button type="button" className="flex justify-center items-center py-3 border border-gray-300 rounded-xl hover:bg-gray-50"><FaApple className="text-gray-800 text-lg" /></button>
//               </div>
//             </div>

//             <div className="mt-8 text-center text-sm text-gray-600">
//               Already have an account?{' '}
//               <Link to="/login" className="font-medium text-teal-600 hover:text-teal-500">Sign in here</Link>
//             </div>
//           </div>

//           {/* Right Side Illustration */}
//           <div className="hidden lg:block bg-gradient-to-br from-teal-600 to-emerald-700 p-12 relative overflow-hidden">
//             <div className="absolute inset-0 opacity-5" style={{
//               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
//               backgroundSize: '60px 60px'
//             }}></div>

//             <div className="relative z-10 h-full flex flex-col justify-center text-white">
//               <div className="text-center mb-8">
//                 <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6">
//                   <span className="text-4xl">🏥</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mb-3">Welcome to MedCare</h3>
//                 <p className="text-teal-100 text-lg">Your journey to better health starts here</p>
//               </div>

//               <div className="space-y-6">
//                 <div className="flex items-center">
//                   <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">✅</div>
//                   <div className="ml-4">
//                     <h4 className="font-semibold">Secure & Private</h4>
//                     <p className="text-teal-100">Your data is encrypted and protected</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center">
//                   <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">⚕️</div>
//                   <div className="ml-4">
//                     <h4 className="font-semibold">Expert Healthcare</h4>
//                     <p className="text-teal-100">Access trusted medical professionals</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center">
//                   <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">🚀</div>
//                   <div className="ml-4">
//                     <h4 className="font-semibold">Instant Access</h4>
//                     <p className="text-teal-100">Get started immediately after registration</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
//                 <p className="italic mb-4">"MedCare transformed my healthcare experience. Easy to use and reliable!"</p>
//                 <div className="flex items-center">
//                   <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">👩‍⚕️</div>
//                   <div className="ml-3">
//                     <p className="font-semibold">Dr. Sarah Johnson</p>
//                     <p className="text-teal-100 text-sm">Medical Director</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;





import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaUser, FaEnvelope, FaPhone, FaLock, FaMapMarkerAlt, FaCity, FaEye, FaEyeSlash, FaCheck, FaArrowLeft
} from 'react-icons/fa';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set, runTransaction } from "firebase/database";
import { auth, db } from '../firebase';

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    pincode: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    else if (formData.fullName.length < 3) newErrors.fullName = 'Name must be at least 3 characters';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email address';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile) newErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) newErrors.mobile = 'Enter valid 10-digit mobile number';

    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';

    const pincodeRegex = /^\d{6}$/;
    if (!formData.pincode) newErrors.pincode = 'Pincode is required';
    else if (!pincodeRegex.test(formData.pincode)) newErrors.pincode = 'Pincode must be 6 digits';

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!formData.password) newErrors.password = 'Password is required';
    else if (!passwordRegex.test(formData.password))
      newErrors.password = 'Password must be 8+ chars with uppercase, lowercase, number & special char';

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm your password';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept terms and conditions';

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

    try {
      // Step 1: Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Step 2: Get next sequential numeric ID using transaction
      const counterRef = ref(db, 'Dr/users/counter');
      const transactionResult = await runTransaction(counterRef, (current) => {
        return (current || 0) + 1;
      });

      const userId = transactionResult.snapshot.val(); // This will be 1, 2, 3, ...

      // Step 3: Save user data with numeric ID
      await set(ref(db, `Dr/users/${userId}`), {
        id: userId,
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        address: formData.address,
        city: formData.city,
        pincode: formData.pincode,
        createdAt: new Date().toISOString(),
        role: 'user'
      });

      console.log('User registered successfully with ID:', userId);

      navigate('/login', {
        state: {
          message: 'Registration successful! Please login to continue.',
          email: formData.email
        }
      });
    } catch (error) {
      console.error('Registration error:', error);
      let errorMessage = 'Registration failed. Please try again.';

      if (error.code === 'auth/email-already-in-use') errorMessage = 'Email already registered.';
      else if (error.code === 'auth/weak-password') errorMessage = 'Password is too weak.';
      else if (error.code === 'auth/invalid-email') errorMessage = 'Invalid email address.';

      setErrors({ submit: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: 'gray' };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[@$!%*?&]/.test(password)) strength++;

    const levels = [
      { label: 'Very Weak', color: 'red' },
      { label: 'Weak', color: 'orange' },
      { label: 'Fair', color: 'yellow' },
      { label: 'Good', color: 'lightgreen' },
      { label: 'Strong', color: 'green' }
    ];
    return levels[strength - 1] || { strength: 0, label: '', color: 'gray' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side - Form */}
          <div className="p-8 md:p-12 overflow-y-auto max-h-screen">
            <div className="mb-8">
              <Link to="/" className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium mb-6">
                <FaArrowLeft className="mr-2" /> Back to Home
              </Link>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Register as Patient</h2>
              <p className="text-gray-600">Create your account to book appointments</p>
            </div>

            {errors.submit && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
                {errors.submit}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`pl-10 w-full p-3 border ${errors.fullName ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`pl-10 w-full p-3 border ${errors.email ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number *</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 border border-r-0 rounded-l-xl bg-gray-50 text-gray-600">+91</span>
                  <div className="relative flex-1">
                    <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      maxLength="10"
                      className={`pl-10 w-full p-3 border ${errors.mobile ? 'border-red-300' : 'border-gray-300'} rounded-r-xl focus:ring-2 focus:ring-teal-500`}
                      placeholder="9876543210"
                    />
                  </div>
                </div>
                {errors.mobile && <p className="mt-1 text-sm text-red-600">{errors.mobile}</p>}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-4 text-gray-400" />
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className={`pl-10 w-full p-3 border ${errors.address ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                    placeholder="123 Main Street, Apt 4B"
                  />
                </div>
                {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
              </div>

              {/* City & Pincode */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <div className="relative">
                    <FaCity className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`pl-10 w-full p-3 border ${errors.city ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                      placeholder="Mumbai"
                    />
                  </div>
                  {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    maxLength="6"
                    className={`w-full p-3 border ${errors.pincode ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                    placeholder="400001"
                  />
                  {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`pl-10 pr-10 w-full p-3 border ${errors.password ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                    {showPassword ? <FaEyeSlash className="text-gray-500" /> : <FaEye className="text-gray-500" />}
                  </button>
                </div>

                {formData.password && (
                  <div className="mt-3">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-600">Password Strength:</span>
                      <span className={`text-xs font-bold ${passwordStrength.color === 'green' ? 'text-green-600' : passwordStrength.color === 'lightgreen' ? 'text-green-500' : 'text-' + passwordStrength.color + '-600'}`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-300 bg-${passwordStrength.color}-500`} style={{ width: `${(passwordStrength.strength / 5) * 100}%` }} />
                    </div>
                  </div>
                )}

                <div className="mt-3 space-y-1 text-xs text-gray-600">
                  <p className="flex items-center"><FaCheck className={`mr-2 ${formData.password.length >= 8 ? 'text-green-500' : 'text-gray-400'}`} /> At least 8 characters</p>
                  <p className="flex items-center"><FaCheck className={`mr-2 ${/[a-z]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One lowercase</p>
                  <p className="flex items-center"><FaCheck className={`mr-2 ${/[A-Z]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One uppercase</p>
                  <p className="flex items-center"><FaCheck className={`mr-2 ${/\d/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One number</p>
                  <p className="flex items-center"><FaCheck className={`mr-2 ${/[@$!%*?&]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`} /> One special char</p>
                </div>
                {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`pl-10 pr-10 w-full p-3 border ${errors.confirmPassword ? 'border-red-300' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-teal-500`}
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                    {showConfirmPassword ? <FaEyeSlash className="text-gray-500" /> : <FaEye className="text-gray-500" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
              </div>

              {/* Terms */}
              <div className="flex items-start space-x-3">
                <input
                  id="terms"
                  name="termsAccepted"
                  type="checkbox"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  className={`mt-1 h-4 w-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500 ${errors.termsAccepted ? 'border-red-300' : ''}`}
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  I agree to the <Link to="/terms" className="text-teal-600 hover:underline">Terms</Link> and <Link to="/privacy" className="text-teal-600 hover:underline">Privacy Policy</Link>
                </label>
              </div>
              {errors.termsAccepted && <p className="text-sm text-red-600">{errors.termsAccepted}</p>}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center transition-all ${
                  isSubmitting
                    ? 'bg-teal-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-lg'
                }`}
              >
                {isSubmitting ? (
                  <> <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" /> Creating Account... </>
                ) : (
                  'Register Now'
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-teal-600 hover:text-teal-500">Sign in here</Link>
            </div>
          </div>

          {/* Right Side - Same as before */}
          <div className="hidden lg:block bg-gradient-to-br from-teal-600 to-emerald-700 p-12 relative overflow-hidden">
            {/* Your existing illustration panel */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}></div>

            <div className="relative z-10 h-full flex flex-col justify-center text-white">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6">
                  <span className="text-4xl">Patient</span>
                </div>
                <h3 className="text-3xl font-bold mb-3">Welcome to MedCare</h3>
                <p className="text-teal-100 text-lg">Book appointments easily and manage your health</p>
              </div>
              {/* Features and testimonial remain same */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;