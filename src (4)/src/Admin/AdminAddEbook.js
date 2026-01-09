// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   FaBook,
//   FaUpload,
//   FaImage,
//   FaUserEdit,
//   FaFilePdf,
//   FaGlobe,
//   FaLink,
//   FaRupeeSign,
//   FaTag,
//   FaStar,
//   FaCheckCircle,
//   FaTimes,
//   FaArrowLeft,
//   FaSave,
//   FaRedo,
//   FaTimesCircle,
//   FaInfoCircle,
//   FaShieldAlt,
//   FaGooglePlay,
//   FaExternalLinkAlt,
//   FaPercentage,
//   FaFileAlt
// } from 'react-icons/fa';

// const AdminAddEbook = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     bookName: '',
//     authorName: 'Dr. Niten Gathge',
//     totalPages: '',
//     description: '',
//     language: 'English',
//     bookType: 'Free',
//     bookPrice: '',
//     discountType: 'percentage',
//     discountValue: '',
//     discountedPrice: '',
//     tableOfContents: '',
//     playStoreLink: '',
//     websiteLink: '',
//     rating: 4,
//     status: 'Active',
//     createdBy: 'Admin User'
//   });
  
//   const [coverImage, setCoverImage] = useState(null);
//   const [coverPreview, setCoverPreview] = useState('');
//   const [pdfFiles, setPdfFiles] = useState({
//     english: null,
//     marathi: null,
//     hindi: null,
//     other: null
//   });
//   const [pdfPreviews, setPdfPreviews] = useState({
//     english: '',
//     marathi: '',
//     hindi: '',
//     other: ''
//   });
  
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');

//   const languages = ['English', 'Marathi', 'Hindi', 'Other'];
//   const bookTypes = ['Free', 'Paid'];
//   const discountTypes = [
//     { value: 'percentage', label: 'Percentage (%)' },
//     { value: 'amount', label: 'Fixed Amount' },
//     { value: 'none', label: 'No Discount' }
//   ];
//   const statusOptions = ['Active', 'Inactive'];
//   const ratings = [1, 2, 3, 4, 5];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     // Clear error for this field
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
    
//     // Calculate discounted price if discount type is percentage
//     if (name === 'discountValue' && formData.discountType === 'percentage' && formData.bookPrice) {
//       const discount = parseFloat(value) || 0;
//       const price = parseFloat(formData.bookPrice) || 0;
//       const discounted = price - (price * discount / 100);
//       setFormData(prev => ({
//         ...prev,
//         discountedPrice: discounted.toFixed(2)
//       }));
//     }
    
//     // If book type changes to Free, clear price fields
//     if (name === 'bookType' && value === 'Free') {
//       setFormData(prev => ({
//         ...prev,
//         bookPrice: '',
//         discountType: 'none',
//         discountValue: '',
//         discountedPrice: ''
//       }));
//     }
//   };

//   const handleCoverImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) { // 5MB limit
//         setErrors(prev => ({ ...prev, coverImage: 'File size should be less than 5MB' }));
//         return;
//       }
      
//       const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
//       if (!validTypes.includes(file.type)) {
//         setErrors(prev => ({ ...prev, coverImage: 'Only JPG, PNG and WebP images are allowed' }));
//         return;
//       }
      
//       setCoverImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setCoverPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
      
//       // Clear image error
//       if (errors.coverImage) {
//         setErrors(prev => ({ ...prev, coverImage: '' }));
//       }
//     }
//   };

//   const handlePdfUpload = (language, e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 50 * 1024 * 1024) { // 50MB limit
//         setErrors(prev => ({ ...prev, [`pdf_${language}`]: 'PDF size should be less than 50MB' }));
//         return;
//       }
      
//       if (file.type !== 'application/pdf') {
//         setErrors(prev => ({ ...prev, [`pdf_${language}`]: 'Only PDF files are allowed' }));
//         return;
//       }
      
//       setPdfFiles(prev => ({
//         ...prev,
//         [language.toLowerCase()]: file
//       }));
      
//       setPdfPreviews(prev => ({
//         ...prev,
//         [language.toLowerCase()]: file.name
//       }));
      
//       // Clear PDF error
//       if (errors[`pdf_${language}`]) {
//         setErrors(prev => ({ ...prev, [`pdf_${language}`]: '' }));
//       }
//     }
//   };

//   const removeCoverImage = () => {
//     setCoverImage(null);
//     setCoverPreview('');
//   };

//   const removePdfFile = (language) => {
//     setPdfFiles(prev => ({
//       ...prev,
//       [language]: null
//     }));
    
//     setPdfPreviews(prev => ({
//       ...prev,
//       [language]: ''
//     }));
//   };

//   const calculateDiscountedPrice = () => {
//     if (formData.bookPrice && formData.discountValue && formData.discountType === 'percentage') {
//       const price = parseFloat(formData.bookPrice);
//       const discount = parseFloat(formData.discountValue);
//       return price - (price * discount / 100);
//     }
//     return formData.discountedPrice || '';
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     // Required fields validation
//     if (!coverImage) newErrors.coverImage = 'Book cover image is required';
//     if (!formData.bookName.trim()) newErrors.bookName = 'Book name is required';
//     if (!formData.authorName.trim()) newErrors.authorName = 'Author name is required';
//     if (!formData.totalPages) newErrors.totalPages = 'Total pages is required';
//     if (!formData.description.trim()) newErrors.description = 'Description is required';
    
//     // Check if at least one PDF is uploaded
//     const hasPdf = Object.values(pdfFiles).some(file => file !== null);
//     if (!hasPdf) newErrors.pdfFiles = 'At least one PDF file is required';
    
//     // Numeric validation
//     if (formData.totalPages && (parseInt(formData.totalPages) <= 0)) {
//       newErrors.totalPages = 'Total pages must be greater than 0';
//     }
    
//     if (formData.bookType === 'Paid' && formData.bookPrice) {
//       const price = parseFloat(formData.bookPrice);
//       if (price <= 0) {
//         newErrors.bookPrice = 'Price must be greater than 0';
//       }
      
//       if (formData.discountType !== 'none' && formData.discountValue) {
//         const discount = parseFloat(formData.discountValue);
//         if (formData.discountType === 'percentage' && (discount < 0 || discount > 100)) {
//           newErrors.discountValue = 'Discount percentage must be between 0 and 100';
//         }
//         if (formData.discountType === 'amount') {
//           if (discount < 0) {
//             newErrors.discountValue = 'Discount amount cannot be negative';
//           }
//           if (discount >= price) {
//             newErrors.discountValue = 'Discount amount must be less than price';
//           }
//         }
//       }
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
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1500));
      
//       // Prepare ebook data
//       const ebookData = {
//         ...formData,
//         coverImage,
//         pdfFiles,
//         totalPages: parseInt(formData.totalPages),
//         bookPrice: formData.bookType === 'Paid' ? parseFloat(formData.bookPrice || 0) : 0,
//         discountedPrice: formData.bookType === 'Paid' ? parseFloat(calculateDiscountedPrice() || formData.bookPrice || 0) : 0,
//         rating: parseInt(formData.rating),
//         createdAt: new Date().toISOString(),
//         isActive: formData.status === 'Active',
//         bookCode: `EBOOK-${Date.now().toString().slice(-6)}`
//       };
      
//       console.log('E-Book data to submit:', ebookData);
      
//       // Show success message
//       setSuccessMessage('E-Book added successfully!');
      
//       // Reset form after 2 seconds
//       setTimeout(() => {
//         handleReset();
//         navigate('/admin/ebooks');
//       }, 2000);
      
//     } catch (error) {
//       setErrors({ submit: 'Failed to add e-book. Please try again.' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleReset = () => {
//     setFormData({
//       bookName: '',
//       authorName: 'Dr. Niten Gathge',
//       totalPages: '',
//       description: '',
//       language: 'English',
//       bookType: 'Free',
//       bookPrice: '',
//       discountType: 'percentage',
//       discountValue: '',
//       discountedPrice: '',
//       tableOfContents: '',
//       playStoreLink: '',
//       websiteLink: '',
//       rating: 4,
//       status: 'Active',
//       createdBy: 'Admin User'
//     });
//     setCoverImage(null);
//     setCoverPreview('');
//     setPdfFiles({
//       english: null,
//       marathi: null,
//       hindi: null,
//       other: null
//     });
//     setPdfPreviews({
//       english: '',
//       marathi: '',
//       hindi: '',
//       other: ''
//     });
//     setErrors({});
//     setSuccessMessage('');
//   };

//   const handleCancel = () => {
//     navigate('/admin/ebooks');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 md:p-6">
//       <div className="max-w-6xl mx-auto">
//         {/* Page Header */}
//         <div className="mb-8">
//           <nav className="flex text-sm text-gray-600 mb-4" aria-label="Breadcrumb">
//             <Link to="/admin/dashboard" className="hover:text-teal-600">Dashboard</Link>
//             <span className="mx-2">/</span>
//             <Link to="/admin/ebooks" className="hover:text-teal-600">Manage E-Books</Link>
//             <span className="mx-2">/</span>
//             <span className="text-gray-800 font-medium">Add E-Book</span>
//           </nav>
          
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Add New E-Book</h1>
//               <p className="text-gray-600 mt-2">
//                 Upload and publish new healthcare e-books to your platform
//               </p>
//             </div>
//             <div className="mt-4 sm:mt-0">
//               <div className="flex items-center space-x-2 text-sm text-gray-500">
//                 <FaShieldAlt className="text-teal-500" />
//                 <span>All content is verified by medical experts</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {successMessage && (
//           <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
//             <div className="flex items-center">
//               <FaCheckCircle className="text-green-500 text-xl mr-3" />
//               <div>
//                 <p className="font-medium text-green-800">{successMessage}</p>
//                 <p className="text-sm text-green-600">Redirecting to e-books page...</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {errors.submit && (
//           <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl">
//             <div className="flex items-center">
//               <FaTimesCircle className="text-red-500 text-xl mr-3" />
//               <div>
//                 <p className="font-medium text-red-800">{errors.submit}</p>
//               </div>
//             </div>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-8">
//           {/* Main Form Grid */}
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Left Column - Cover Image & PDF Upload */}
//             <div className="lg:col-span-1">
//               <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
//                 <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
//                   <FaBook className="mr-3 text-indigo-600" />
//                   Media Upload
//                 </h2>
                
//                 {/* Book Cover Image */}
//                 <div className="mb-8">
//                   <label className="block text-sm font-medium text-gray-700 mb-3">
//                     Book Cover Image *
//                     <span className="text-xs text-gray-500 ml-2">(JPG, PNG, WebP • Max 5MB)</span>
//                   </label>
                  
//                   {coverPreview ? (
//                     <div className="relative">
//                       <div className="border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden">
//                         <img 
//                           src={coverPreview} 
//                           alt="Book cover preview" 
//                           className="w-full h-64 object-cover"
//                         />
//                       </div>
//                       <button
//                         type="button"
//                         onClick={removeCoverImage}
//                         className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
//                       >
//                         <FaTimes />
//                       </button>
//                     </div>
//                   ) : (
//                     <label className="block cursor-pointer">
//                       <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-indigo-400 hover:bg-indigo-50 transition-all">
//                         <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
//                           <FaUpload className="text-2xl text-indigo-600" />
//                         </div>
//                         <h3 className="font-medium text-gray-700 mb-2">Upload Book Cover</h3>
//                         <p className="text-sm text-gray-500 mb-4">
//                           Drag & drop or click to upload
//                         </p>
//                         <span className="inline-block px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
//                           Choose Image
//                         </span>
//                       </div>
//                       <input
//                         type="file"
//                         accept="image/jpeg,image/jpg,image/png,image/webp"
//                         onChange={handleCoverImageUpload}
//                         className="hidden"
//                       />
//                     </label>
//                   )}
//                   {errors.coverImage && (
//                     <p className="mt-2 text-sm text-red-600">{errors.coverImage}</p>
//                   )}
//                   <p className="mt-3 text-xs text-gray-500">
//                     <FaInfoCircle className="inline mr-1" />
//                     Recommended size: 800x1200px • Aspect ratio: 2:3
//                   </p>
//                 </div>

//                 {/* PDF Uploads */}
//                 <div className="mb-6">
//                   <div className="flex items-center justify-between mb-4">
//                     <label className="block text-sm font-medium text-gray-700">
//                       Upload E-Book PDF *
//                       <span className="text-xs text-gray-500 ml-2">(Max 50MB per file)</span>
//                     </label>
//                     {errors.pdfFiles && (
//                       <span className="text-sm text-red-600">{errors.pdfFiles}</span>
//                     )}
//                   </div>
                  
//                   <div className="space-y-4">
//                     {['English', 'Marathi', 'Hindi', 'Other'].map((lang) => (
//                       <div key={lang} className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
//                         <div className="flex items-center justify-between mb-3">
//                           <span className="font-medium text-gray-700">{lang} PDF</span>
//                           {pdfFiles[lang.toLowerCase()] && (
//                             <button
//                               type="button"
//                               onClick={() => removePdfFile(lang.toLowerCase())}
//                               className="text-red-500 hover:text-red-700 text-sm"
//                             >
//                               Remove
//                             </button>
//                           )}
//                         </div>
                        
//                         {pdfPreviews[lang.toLowerCase()] ? (
//                           <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-300">
//                             <FaFilePdf className="text-red-500 text-xl" />
//                             <div className="flex-1">
//                               <p className="text-sm font-medium text-gray-800 truncate">
//                                 {pdfPreviews[lang.toLowerCase()]}
//                               </p>
//                               <p className="text-xs text-gray-500">PDF Document</p>
//                             </div>
//                           </div>
//                         ) : (
//                           <label className="block cursor-pointer">
//                             <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-300 hover:bg-indigo-50 transition-colors">
//                               <FaFilePdf className="text-gray-400 text-2xl mx-auto mb-2" />
//                               <span className="text-sm text-gray-600">
//                                 Upload {lang} PDF
//                               </span>
//                               <input
//                                 type="file"
//                                 accept=".pdf,application/pdf"
//                                 onChange={(e) => handlePdfUpload(lang, e)}
//                                 className="hidden"
//                               />
//                             </div>
//                           </label>
//                         )}
//                         {errors[`pdf_${lang}`] && (
//                           <p className="mt-2 text-sm text-red-600">{errors[`pdf_${lang}`]}</p>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Quick Stats */}
//                 <div className="space-y-4">
//                   <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
//                     <h4 className="font-medium text-gray-700 mb-3">Book Summary</h4>
//                     <div className="space-y-2">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Book Type:</span>
//                         <span className={`font-medium ${
//                           formData.bookType === 'Free' ? 'text-green-600' : 'text-blue-600'
//                         }`}>
//                           {formData.bookType}
//                         </span>
//                       </div>
//                       {formData.bookType === 'Paid' && formData.bookPrice && (
//                         <>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600">Original Price:</span>
//                             <span className="font-medium">₹{formData.bookPrice}</span>
//                           </div>
//                           {formData.discountType !== 'none' && formData.discountValue && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">Discount:</span>
//                               <span className="font-medium text-red-600">
//                                 {formData.discountType === 'percentage' 
//                                   ? `${formData.discountValue}%`
//                                   : `₹${formData.discountValue}`
//                                 }
//                               </span>
//                             </div>
//                           )}
//                           <div className="flex justify-between pt-2 border-t border-gray-200">
//                             <span className="font-bold text-gray-800">Final Price:</span>
//                             <span className="font-bold text-xl text-green-600">
//                               {formData.discountedPrice && formData.discountedPrice !== 'NaN' 
//                                 ? `₹${parseFloat(formData.discountedPrice).toFixed(2)}`
//                                 : formData.bookPrice ? `₹${formData.bookPrice}` : '₹0'
//                               }
//                             </span>
//                           </div>
//                         </>
//                       )}
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Status:</span>
//                         <span className={`px-2 py-1 rounded text-xs font-medium ${
//                           formData.status === 'Active' 
//                             ? 'bg-green-100 text-green-800'
//                             : 'bg-red-100 text-red-800'
//                         }`}>
//                           {formData.status}
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-100">
//                     <h4 className="font-medium text-gray-700 mb-2 flex items-center">
//                       <FaInfoCircle className="mr-2 text-amber-500" />
//                       Upload Guidelines
//                     </h4>
//                     <ul className="text-xs text-gray-600 space-y-1">
//                       <li>• Cover image: 800x1200px, JPG/PNG/WebP</li>
//                       <li>• PDF files: Max 50MB each</li>
//                       <li>• Ensure copyright permissions</li>
//                       <li>• Verify medical accuracy</li>
//                       <li>• Include all language versions</li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Form Fields */}
//             <div className="lg:col-span-2">
//               <div className="bg-white rounded-2xl shadow-lg p-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Book Name */}
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Book Name / Title *
//                       <span className="text-xs text-gray-500 ml-2">(e.g., Complete Guide to Diabetes Care)</span>
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaBook className="text-gray-400" />
//                       </div>
//                       <input
//                         type="text"
//                         name="bookName"
//                         value={formData.bookName}
//                         onChange={handleChange}
//                         className={`pl-10 w-full p-3 border ${
//                           errors.bookName ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="Enter book title"
//                       />
//                     </div>
//                     {errors.bookName && (
//                       <p className="mt-1 text-sm text-red-600">{errors.bookName}</p>
//                     )}
//                   </div>

//                   {/* Author Name */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Author Name *
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaUserEdit className="text-gray-400" />
//                       </div>
//                       <input
//                         type="text"
//                         name="authorName"
//                         value={formData.authorName}
//                         onChange={handleChange}
//                         className={`pl-10 w-full p-3 border ${
//                           errors.authorName ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="Author name"
//                       />
//                     </div>
//                     {errors.authorName && (
//                       <p className="mt-1 text-sm text-red-600">{errors.authorName}</p>
//                     )}
//                   </div>

//                   {/* Total Pages */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Total Pages *
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaFileAlt className="text-gray-400" />
//                       </div>
//                       <input
//                         type="number"
//                         name="totalPages"
//                         value={formData.totalPages}
//                         onChange={handleChange}
//                         min="1"
//                         className={`pl-10 w-full p-3 border ${
//                           errors.totalPages ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="Number of pages"
//                       />
//                     </div>
//                     {errors.totalPages && (
//                       <p className="mt-1 text-sm text-red-600">{errors.totalPages}</p>
//                     )}
//                   </div>

//                   {/* Language */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Book Language *
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaGlobe className="text-gray-400" />
//                       </div>
//                       <select
//                         name="language"
//                         value={formData.language}
//                         onChange={handleChange}
//                         className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                       >
//                         {languages.map((lang) => (
//                           <option key={lang} value={lang}>
//                             {lang}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   {/* Book Type */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Book Type *
//                     </label>
//                     <select
//                       name="bookType"
//                       value={formData.bookType}
//                       onChange={handleChange}
//                       className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                     >
//                       {bookTypes.map((type) => (
//                         <option key={type} value={type}>
//                           {type}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Book Price (conditionally shown) */}
//                   {formData.bookType === 'Paid' && (
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">
//                         Book Price (₹) *
//                       </label>
//                       <div className="relative">
//                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                           <FaRupeeSign className="text-gray-400" />
//                         </div>
//                         <input
//                           type="number"
//                           name="bookPrice"
//                           value={formData.bookPrice}
//                           onChange={handleChange}
//                           min="0"
//                           step="0.01"
//                           className={`pl-10 w-full p-3 border ${
//                             errors.bookPrice ? 'border-red-300' : 'border-gray-300'
//                           } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                           placeholder="0.00"
//                         />
//                       </div>
//                       {errors.bookPrice && (
//                         <p className="mt-1 text-sm text-red-600">{errors.bookPrice}</p>
//                       )}
//                     </div>
//                   )}

//                   {/* Discount Type (conditionally shown) */}
//                   {formData.bookType === 'Paid' && (
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">
//                         Discount Type
//                       </label>
//                       <select
//                         name="discountType"
//                         value={formData.discountType}
//                         onChange={handleChange}
//                         className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                       >
//                         {discountTypes.map((type) => (
//                           <option key={type.value} value={type.value}>
//                             {type.label}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   )}

//                   {/* Discount Value (conditionally shown) */}
//                   {formData.bookType === 'Paid' && formData.discountType !== 'none' && (
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">
//                         {formData.discountType === 'percentage' ? 'Discount (%)' : 'Discount Amount (₹)'}
//                       </label>
//                       <div className="relative">
//                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                           {formData.discountType === 'percentage' ? (
//                             <FaPercentage className="text-gray-400" />
//                           ) : (
//                             <FaRupeeSign className="text-gray-400" />
//                           )}
//                         </div>
//                         <input
//                           type="number"
//                           name="discountValue"
//                           value={formData.discountValue}
//                           onChange={handleChange}
//                           min="0"
//                           max={formData.discountType === 'percentage' ? '100' : formData.bookPrice || '999999'}
//                           step={formData.discountType === 'percentage' ? '1' : '0.01'}
//                           className={`pl-10 w-full p-3 border ${
//                             errors.discountValue ? 'border-red-300' : 'border-gray-300'
//                           } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                           placeholder={formData.discountType === 'percentage' ? '0-100' : '0.00'}
//                         />
//                       </div>
//                       {errors.discountValue && (
//                         <p className="mt-1 text-sm text-red-600">{errors.discountValue}</p>
//                       )}
//                     </div>
//                   )}

//                   {/* Rating */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Rating (Optional)
//                     </label>
//                     <div className="flex items-center space-x-2">
//                       {ratings.map((star) => (
//                         <button
//                           key={star}
//                           type="button"
//                           onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
//                           className={`text-2xl ${
//                             star <= formData.rating ? 'text-yellow-500' : 'text-gray-300'
//                           } hover:text-yellow-600 transition-colors`}
//                         >
//                           <FaStar />
//                         </button>
//                       ))}
//                       <span className="ml-2 text-gray-700 font-medium">{formData.rating}/5</span>
//                     </div>
//                   </div>

//                   {/* Status */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Status
//                     </label>
//                     <select
//                       name="status"
//                       value={formData.status}
//                       onChange={handleChange}
//                       className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                     >
//                       {statusOptions.map((status) => (
//                         <option key={status} value={status}>
//                           {status}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Short Description */}
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Short Description *
//                       <span className="text-xs text-gray-500 ml-2">(3-4 lines about book content)</span>
//                     </label>
//                     <div className="relative">
//                       <textarea
//                         name="description"
//                         value={formData.description}
//                         onChange={handleChange}
//                         rows="4"
//                         className={`w-full p-3 border ${
//                           errors.description ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="Provide a brief description of the e-book content, target audience, and key topics covered..."
//                       />
//                     </div>
//                     {errors.description && (
//                       <p className="mt-1 text-sm text-red-600">{errors.description}</p>
//                     )}
//                     <div className="flex justify-between mt-1">
//                       <p className="text-xs text-gray-500">
//                         Keep it concise but informative
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {formData.description.length}/500 characters
//                       </p>
//                     </div>
//                   </div>

//                   {/* Table of Contents */}
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Book Index / Table of Contents (Optional)
//                       <span className="text-xs text-gray-500 ml-2">(List chapters and sections)</span>
//                     </label>
//                     <div className="relative">
//                       <textarea
//                         name="tableOfContents"
//                         value={formData.tableOfContents}
//                         onChange={handleChange}
//                         rows="4"
//                         className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                         placeholder="Chapter 1: Introduction
// Chapter 2: Symptoms and Diagnosis
// Chapter 3: Treatment Options
// Chapter 4: Diet and Nutrition
// Chapter 5: Prevention and Care..."
//                       />
//                     </div>
//                     <p className="text-xs text-gray-500 mt-1">
//                       Use line breaks to separate chapters and sections
//                     </p>
//                   </div>

//                   {/* Play Store Link */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Play Store App Link (Optional)
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaGooglePlay className="text-gray-400" />
//                       </div>
//                       <input
//                         type="url"
//                         name="playStoreLink"
//                         value={formData.playStoreLink}
//                         onChange={handleChange}
//                         className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                         placeholder="https://play.google.com/store/apps/..."
//                       />
//                     </div>
//                   </div>

//                   {/* Website Link */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       E-Book Website Link (Optional)
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaExternalLinkAlt className="text-gray-400" />
//                       </div>
//                       <input
//                         type="url"
//                         name="websiteLink"
//                         value={formData.websiteLink}
//                         onChange={handleChange}
//                         className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                         placeholder="https://example.com/ebook"
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="mt-8 pt-6 border-t border-gray-200">
//                   <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
//                     <div className="flex space-x-3">
//                       <button
//                         type="button"
//                         onClick={handleCancel}
//                         className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors flex items-center"
//                       >
//                         <FaTimes className="mr-2" />
//                         Cancel
//                       </button>
//                       <button
//                         type="button"
//                         onClick={handleReset}
//                         className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors flex items-center"
//                       >
//                         <FaRedo className="mr-2" />
//                         Reset
//                       </button>
//                     </div>
//                     <button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className={`px-8 py-3 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center ${
//                         isSubmitting
//                           ? 'bg-teal-400 cursor-not-allowed'
//                           : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 hover:shadow-lg transform hover:-translate-y-0.5'
//                       }`}
//                     >
//                       {isSubmitting ? (
//                         <>
//                           <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                           Saving E-Book...
//                         </>
//                       ) : (
//                         <>
//                           <FaSave className="mr-2" />
//                           Save E-Book
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Form Guidelines */}
//                 <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl border border-teal-100">
//                   <h4 className="font-medium text-gray-700 mb-2 flex items-center">
//                     <FaInfoCircle className="mr-2 text-teal-500" />
//                     Guidelines for E-Book Upload
//                   </h4>
//                   <ul className="text-sm text-gray-600 space-y-1">
//                     <li>• <strong>Medical Accuracy:</strong> Ensure all medical information is verified by experts</li>
//                     <li>• <strong>Copyright:</strong> Only upload content you have rights to distribute</li>
//                     <li>• <strong>File Quality:</strong> Use high-resolution images and clear PDFs</li>
//                     <li>• <strong>Accessibility:</strong> Consider adding multiple language versions</li>
//                     <li>• <strong>Metadata:</strong> Fill all fields accurately for better searchability</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AdminAddEbook;





import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaBook,
  FaUpload,
  FaImage,
  FaUserEdit,
  FaFilePdf,
  FaGlobe,
  FaLink,
  FaRupeeSign,
  FaTag,
  FaCheckCircle,
  FaTimes,
  FaArrowLeft,
  FaSave,
  FaRedo,
  FaTimesCircle,
  FaInfoCircle,
  FaShieldAlt,
  FaGooglePlay,
  FaExternalLinkAlt,
  FaPercentage,
  FaFileAlt,
  FaPlus,
  FaMinus
} from 'react-icons/fa';

const AdminAddEbook = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bookName: '',
    authorName: 'Dr. Niten Gathge',
    totalPages: '',
    description: '',
    language: 'English',
    bookType: 'Free',
    bookPrice: '',
    discountType: 'percentage',
    discountValue: '',
    discountedPrice: '',
    playStoreLink: '',
    websiteLink: '',
    status: 'Active',
    createdBy: 'Admin User'
  });
  
  const [coverImage, setCoverImage] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [pdfFiles, setPdfFiles] = useState({
    english: null,
    marathi: null,
    hindi: null,
    other: null
  });
  const [pdfPreviews, setPdfPreviews] = useState({
    english: '',
    marathi: '',
    hindi: '',
    other: ''
  });
  
  const [tableOfContents, setTableOfContents] = useState(['']);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const languages = ['English', 'Marathi', 'Hindi', 'Other'];
  const bookTypes = ['Free', 'Paid'];
  const discountTypes = [
    { value: 'percentage', label: 'Percentage (%)' },
    { value: 'amount', label: 'Fixed Amount' },
    { value: 'none', label: 'No Discount' }
  ];
  const statusOptions = ['Active', 'Inactive'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Calculate discounted price if discount type is percentage
    if (name === 'discountValue' && formData.discountType === 'percentage' && formData.bookPrice) {
      const discount = parseFloat(value) || 0;
      const price = parseFloat(formData.bookPrice) || 0;
      const discounted = price - (price * discount / 100);
      setFormData(prev => ({
        ...prev,
        discountedPrice: discounted.toFixed(2)
      }));
    }
    
    // If book type changes to Free, clear price fields
    if (name === 'bookType' && value === 'Free') {
      setFormData(prev => ({
        ...prev,
        bookPrice: '',
        discountType: 'none',
        discountValue: '',
        discountedPrice: ''
      }));
    }
  };

  const handleCoverImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({ ...prev, coverImage: 'File size should be less than 5MB' }));
        return;
      }
      
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, coverImage: 'Only JPG, PNG and WebP images are allowed' }));
        return;
      }
      
      setCoverImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      // Clear image error
      if (errors.coverImage) {
        setErrors(prev => ({ ...prev, coverImage: '' }));
      }
    }
  };

  const handlePdfUpload = (language, e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        setErrors(prev => ({ ...prev, [`pdf_${language}`]: 'PDF size should be less than 50MB' }));
        return;
      }
      
      if (file.type !== 'application/pdf') {
        setErrors(prev => ({ ...prev, [`pdf_${language}`]: 'Only PDF files are allowed' }));
        return;
      }
      
      setPdfFiles(prev => ({
        ...prev,
        [language.toLowerCase()]: file
      }));
      
      setPdfPreviews(prev => ({
        ...prev,
        [language.toLowerCase()]: file.name
      }));
      
      // Clear PDF error
      if (errors[`pdf_${language}`]) {
        setErrors(prev => ({ ...prev, [`pdf_${language}`]: '' }));
      }
    }
  };

  const removeCoverImage = () => {
    setCoverImage(null);
    setCoverPreview('');
  };

  const removePdfFile = (language) => {
    setPdfFiles(prev => ({
      ...prev,
      [language]: null
    }));
    
    setPdfPreviews(prev => ({
      ...prev,
      [language]: ''
    }));
  };

  // Table of Contents functions
  const addTableOfContentsField = () => {
    setTableOfContents(prev => [...prev, '']);
  };

  const removeTableOfContentsField = (index) => {
    if (tableOfContents.length > 1) {
      setTableOfContents(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleTableOfContentsChange = (index, value) => {
    const newContents = [...tableOfContents];
    newContents[index] = value;
    setTableOfContents(newContents);
  };

  const calculateDiscountedPrice = () => {
    if (formData.bookPrice && formData.discountValue && formData.discountType === 'percentage') {
      const price = parseFloat(formData.bookPrice);
      const discount = parseFloat(formData.discountValue);
      return price - (price * discount / 100);
    }
    return formData.discountedPrice || '';
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required fields validation
    if (!coverImage) newErrors.coverImage = 'Book cover image is required';
    if (!formData.bookName.trim()) newErrors.bookName = 'Book name is required';
    if (!formData.authorName.trim()) newErrors.authorName = 'Author name is required';
    if (!formData.totalPages) newErrors.totalPages = 'Total pages is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    
    // Check if at least one PDF is uploaded
    const hasPdf = Object.values(pdfFiles).some(file => file !== null);
    if (!hasPdf) newErrors.pdfFiles = 'At least one PDF file is required';
    
    // Numeric validation
    if (formData.totalPages && (parseInt(formData.totalPages) <= 0)) {
      newErrors.totalPages = 'Total pages must be greater than 0';
    }
    
    if (formData.bookType === 'Paid' && formData.bookPrice) {
      const price = parseFloat(formData.bookPrice);
      if (price <= 0) {
        newErrors.bookPrice = 'Price must be greater than 0';
      }
      
      if (formData.discountType !== 'none' && formData.discountValue) {
        const discount = parseFloat(formData.discountValue);
        if (formData.discountType === 'percentage' && (discount < 0 || discount > 100)) {
          newErrors.discountValue = 'Discount percentage must be between 0 and 100';
        }
        if (formData.discountType === 'amount') {
          if (discount < 0) {
            newErrors.discountValue = 'Discount amount cannot be negative';
          }
          if (discount >= price) {
            newErrors.discountValue = 'Discount amount must be less than price';
          }
        }
      }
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
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Prepare ebook data
      const ebookData = {
        ...formData,
        coverImage,
        pdfFiles,
        tableOfContents: tableOfContents.filter(item => item.trim() !== ''),
        totalPages: parseInt(formData.totalPages),
        bookPrice: formData.bookType === 'Paid' ? parseFloat(formData.bookPrice || 0) : 0,
        discountedPrice: formData.bookType === 'Paid' ? parseFloat(calculateDiscountedPrice() || formData.bookPrice || 0) : 0,
        createdAt: new Date().toISOString(),
        isActive: formData.status === 'Active',
        bookCode: `EBOOK-${Date.now().toString().slice(-6)}`
      };
      
      console.log('E-Book data to submit:', ebookData);
      
      // Show success message
      setSuccessMessage('E-Book added successfully!');
      
      // Reset form after 2 seconds
      setTimeout(() => {
        handleReset();
        navigate('/admin/ebooks');
      }, 2000);
      
    } catch (error) {
      setErrors({ submit: 'Failed to add e-book. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      bookName: '',
      authorName: 'Dr. Niten Gathge',
      totalPages: '',
      description: '',
      language: 'English',
      bookType: 'Free',
      bookPrice: '',
      discountType: 'percentage',
      discountValue: '',
      discountedPrice: '',
      playStoreLink: '',
      websiteLink: '',
      status: 'Active',
      createdBy: 'Admin User'
    });
    setCoverImage(null);
    setCoverPreview('');
    setPdfFiles({
      english: null,
      marathi: null,
      hindi: null,
      other: null
    });
    setPdfPreviews({
      english: '',
      marathi: '',
      hindi: '',
      other: ''
    });
    setTableOfContents(['']);
    setErrors({});
    setSuccessMessage('');
  };

  const handleCancel = () => {
    navigate('/admin/ebooks');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <nav className="flex text-sm text-gray-600 mb-4" aria-label="Breadcrumb">
            <Link to="/admin/dashboard" className="hover:text-teal-600">Dashboard</Link>
            <span className="mx-2">/</span>
            <Link to="/admin/ebooks" className="hover:text-teal-600">Manage E-Books</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium">Add E-Book</span>
          </nav>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Add New E-Book</h1>
              <p className="text-gray-600 mt-2">
                Upload and publish new healthcare e-books to your platform
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <FaShieldAlt className="text-teal-500" />
                <span>All content is verified by medical experts</span>
              </div>
            </div>
          </div>
        </div>

        {successMessage && (
          <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
            <div className="flex items-center">
              <FaCheckCircle className="text-green-500 text-xl mr-3" />
              <div>
                <p className="font-medium text-green-800">{successMessage}</p>
                <p className="text-sm text-green-600">Redirecting to e-books page...</p>
              </div>
            </div>
          </div>
        )}

        {errors.submit && (
          <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl">
            <div className="flex items-center">
              <FaTimesCircle className="text-red-500 text-xl mr-3" />
              <div>
                <p className="font-medium text-red-800">{errors.submit}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Cover Image & PDF Upload */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <FaBook className="mr-3 text-indigo-600" />
                  Media Upload
                </h2>
                
                {/* Book Cover Image */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Book Cover Image *
                    <span className="text-xs text-gray-500 ml-2">(JPG, PNG, WebP • Max 5MB)</span>
                  </label>
                  
                  {coverPreview ? (
                    <div className="relative">
                      <div className="border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden">
                        <img 
                          src={coverPreview} 
                          alt="Book cover preview" 
                          className="w-full h-64 object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={removeCoverImage}
                        className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ) : (
                    <label className="block cursor-pointer">
                      <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-indigo-400 hover:bg-indigo-50 transition-all">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                          <FaUpload className="text-2xl text-indigo-600" />
                        </div>
                        <h3 className="font-medium text-gray-700 mb-2">Upload Book Cover</h3>
                        <p className="text-sm text-gray-500 mb-4">
                          Drag & drop or click to upload
                        </p>
                        <span className="inline-block px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                          Choose Image
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        onChange={handleCoverImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                  {errors.coverImage && (
                    <p className="mt-2 text-sm text-red-600">{errors.coverImage}</p>
                  )}
                  <p className="mt-3 text-xs text-gray-500">
                    <FaInfoCircle className="inline mr-1" />
                    Recommended size: 800x1200px • Aspect ratio: 2:3
                  </p>
                </div>

                {/* PDF Uploads */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Upload E-Book PDF *
                      <span className="text-xs text-gray-500 ml-2">(Max 50MB per file)</span>
                    </label>
                    {errors.pdfFiles && (
                      <span className="text-sm text-red-600">{errors.pdfFiles}</span>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    {['English', 'Marathi', 'Hindi', 'Other'].map((lang) => (
                      <div key={lang} className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-medium text-gray-700">{lang} PDF</span>
                          {pdfFiles[lang.toLowerCase()] && (
                            <button
                              type="button"
                              onClick={() => removePdfFile(lang.toLowerCase())}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        
                        {pdfPreviews[lang.toLowerCase()] ? (
                          <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-300">
                            <FaFilePdf className="text-red-500 text-xl" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800 truncate">
                                {pdfPreviews[lang.toLowerCase()]}
                              </p>
                              <p className="text-xs text-gray-500">PDF Document</p>
                            </div>
                          </div>
                        ) : (
                          <label className="block cursor-pointer">
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-300 hover:bg-indigo-50 transition-colors">
                              <FaFilePdf className="text-gray-400 text-2xl mx-auto mb-2" />
                              <span className="text-sm text-gray-600">
                                Upload {lang} PDF
                              </span>
                              <input
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={(e) => handlePdfUpload(lang, e)}
                                className="hidden"
                              />
                            </div>
                          </label>
                        )}
                        {errors[`pdf_${lang}`] && (
                          <p className="mt-2 text-sm text-red-600">{errors[`pdf_${lang}`]}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                    <h4 className="font-medium text-gray-700 mb-3">Book Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Book Type:</span>
                        <span className={`font-medium ${
                          formData.bookType === 'Free' ? 'text-green-600' : 'text-blue-600'
                        }`}>
                          {formData.bookType}
                        </span>
                      </div>
                      {formData.bookType === 'Paid' && formData.bookPrice && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Original Price:</span>
                            <span className="font-medium">₹{formData.bookPrice}</span>
                          </div>
                          {formData.discountType !== 'none' && formData.discountValue && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Discount:</span>
                              <span className="font-medium text-red-600">
                                {formData.discountType === 'percentage' 
                                  ? `${formData.discountValue}%`
                                  : `₹${formData.discountValue}`
                                }
                              </span>
                            </div>
                          )}
                          <div className="flex justify-between pt-2 border-t border-gray-200">
                            <span className="font-bold text-gray-800">Final Price:</span>
                            <span className="font-bold text-xl text-green-600">
                              {formData.discountedPrice && formData.discountedPrice !== 'NaN' 
                                ? `₹${parseFloat(formData.discountedPrice).toFixed(2)}`
                                : formData.bookPrice ? `₹${formData.bookPrice}` : '₹0'
                              }
                            </span>
                          </div>
                        </>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          formData.status === 'Active' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {formData.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-100">
                    <h4 className="font-medium text-gray-700 mb-2 flex items-center">
                      <FaInfoCircle className="mr-2 text-amber-500" />
                      Upload Guidelines
                    </h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Cover image: 800x1200px, JPG/PNG/WebP</li>
                      <li>• PDF files: Max 50MB each</li>
                      <li>• Ensure copyright permissions</li>
                      <li>• Verify medical accuracy</li>
                      <li>• Include all language versions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form Fields */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Book Name */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Book Name / Title *
                      <span className="text-xs text-gray-500 ml-2">(e.g., Complete Guide to Diabetes Care)</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaBook className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="bookName"
                        value={formData.bookName}
                        onChange={handleChange}
                        className={`pl-10 w-full p-3 border ${
                          errors.bookName ? 'border-red-300' : 'border-gray-300'
                        } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
                        placeholder="Enter book title"
                      />
                    </div>
                    {errors.bookName && (
                      <p className="mt-1 text-sm text-red-600">{errors.bookName}</p>
                    )}
                  </div>

                  {/* Author Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Author Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaUserEdit className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="authorName"
                        value={formData.authorName}
                        onChange={handleChange}
                        className={`pl-10 w-full p-3 border ${
                          errors.authorName ? 'border-red-300' : 'border-gray-300'
                        } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
                        placeholder="Author name"
                      />
                    </div>
                    {errors.authorName && (
                      <p className="mt-1 text-sm text-red-600">{errors.authorName}</p>
                    )}
                  </div>

                  {/* Total Pages */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Pages *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaFileAlt className="text-gray-400" />
                      </div>
                      <input
                        type="number"
                        name="totalPages"
                        value={formData.totalPages}
                        onChange={handleChange}
                        min="1"
                        className={`pl-10 w-full p-3 border ${
                          errors.totalPages ? 'border-red-300' : 'border-gray-300'
                        } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
                        placeholder="Number of pages"
                      />
                    </div>
                    {errors.totalPages && (
                      <p className="mt-1 text-sm text-red-600">{errors.totalPages}</p>
                    )}
                  </div>

                  {/* Language */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Book Language *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaGlobe className="text-gray-400" />
                      </div>
                      <select
                        name="language"
                        value={formData.language}
                        onChange={handleChange}
                        className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                      >
                        {languages.map((lang) => (
                          <option key={lang} value={lang}>
                            {lang}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Book Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Book Type *
                    </label>
                    <select
                      name="bookType"
                      value={formData.bookType}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                    >
                      {bookTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Book Price (conditionally shown) */}
                  {formData.bookType === 'Paid' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Book Price (₹) *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FaRupeeSign className="text-gray-400" />
                        </div>
                        <input
                          type="number"
                          name="bookPrice"
                          value={formData.bookPrice}
                          onChange={handleChange}
                          min="0"
                          step="0.01"
                          className={`pl-10 w-full p-3 border ${
                            errors.bookPrice ? 'border-red-300' : 'border-gray-300'
                          } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
                          placeholder="0.00"
                        />
                      </div>
                      {errors.bookPrice && (
                        <p className="mt-1 text-sm text-red-600">{errors.bookPrice}</p>
                      )}
                    </div>
                  )}

                  {/* Discount Type (conditionally shown) */}
                  {formData.bookType === 'Paid' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Discount Type
                      </label>
                      <select
                        name="discountType"
                        value={formData.discountType}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                      >
                        {discountTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Discount Value (conditionally shown) */}
                  {formData.bookType === 'Paid' && formData.discountType !== 'none' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {formData.discountType === 'percentage' ? 'Discount (%)' : 'Discount Amount (₹)'}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          {formData.discountType === 'percentage' ? (
                            <FaPercentage className="text-gray-400" />
                          ) : (
                            <FaRupeeSign className="text-gray-400" />
                          )}
                        </div>
                        <input
                          type="number"
                          name="discountValue"
                          value={formData.discountValue}
                          onChange={handleChange}
                          min="0"
                          max={formData.discountType === 'percentage' ? '100' : formData.bookPrice || '999999'}
                          step={formData.discountType === 'percentage' ? '1' : '0.01'}
                          className={`pl-10 w-full p-3 border ${
                            errors.discountValue ? 'border-red-300' : 'border-gray-300'
                          } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
                          placeholder={formData.discountType === 'percentage' ? '0-100' : '0.00'}
                        />
                      </div>
                      {errors.discountValue && (
                        <p className="mt-1 text-sm text-red-600">{errors.discountValue}</p>
                      )}
                    </div>
                  )}

                  {/* Short Description */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Short Description *
                      <span className="text-xs text-gray-500 ml-2">(3-4 lines about book content)</span>
                    </label>
                    <div className="relative">
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className={`w-full p-3 border ${
                          errors.description ? 'border-red-300' : 'border-gray-300'
                        } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
                        placeholder="Provide a brief description of the e-book content, target audience, and key topics covered..."
                      />
                    </div>
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                    )}
                    <div className="flex justify-between mt-1">
                      <p className="text-xs text-gray-500">
                        Keep it concise but informative
                      </p>
                      <p className="text-xs text-gray-500">
                        {formData.description.length}/500 characters
                      </p>
                    </div>
                  </div>

                  {/* Table of Contents */}
                  <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-medium text-gray-700">
                        Book Index / Table of Contents (Optional)
                      </label>
                      <button
                        type="button"
                        onClick={addTableOfContentsField}
                        className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                      >
                        <FaPlus className="mr-1" />
                        Add Chapter
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      {tableOfContents.map((content, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-indigo-100 text-indigo-600 rounded-full text-xs font-medium">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <input
                              type="text"
                              value={content}
                              onChange={(e) => handleTableOfContentsChange(index, e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                              placeholder={`Chapter ${index + 1}: Enter chapter title`}
                            />
                          </div>
                          {tableOfContents.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeTableOfContentsField(index)}
                              className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition-colors"
                            >
                              <FaMinus />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <p className="text-xs text-gray-500 mt-2">
                      <FaInfoCircle className="inline mr-1" />
                      Add individual chapters or sections. Click "Add Chapter" to add more.
                    </p>
                  </div>

                  {/* Play Store Link */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Play Store App Link (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaGooglePlay className="text-gray-400" />
                      </div>
                      <input
                        type="url"
                        name="playStoreLink"
                        value={formData.playStoreLink}
                        onChange={handleChange}
                        className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="https://play.google.com/store/apps/..."
                      />
                    </div>
                  </div>

                  {/* Website Link */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      E-Book Website Link (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaExternalLinkAlt className="text-gray-400" />
                      </div>
                      <input
                        type="url"
                        name="websiteLink"
                        value={formData.websiteLink}
                        onChange={handleChange}
                        className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="https://example.com/ebook"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
                    <div className="flex space-x-3">
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors flex items-center"
                      >
                        <FaTimes className="mr-2" />
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors flex items-center"
                      >
                        <FaRedo className="mr-2" />
                        Reset
                      </button>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-8 py-3 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center ${
                        isSubmitting
                          ? 'bg-teal-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 hover:shadow-lg transform hover:-translate-y-0.5'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Saving E-Book...
                        </>
                      ) : (
                        <>
                          <FaSave className="mr-2" />
                          Save E-Book
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Form Guidelines */}
                <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl border border-teal-100">
                  <h4 className="font-medium text-gray-700 mb-2 flex items-center">
                    <FaInfoCircle className="mr-2 text-teal-500" />
                    Guidelines for E-Book Upload
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• <strong>Medical Accuracy:</strong> Ensure all medical information is verified by experts</li>
                    <li>• <strong>Copyright:</strong> Only upload content you have rights to distribute</li>
                    <li>• <strong>File Quality:</strong> Use high-resolution images and clear PDFs</li>
                    <li>• <strong>Accessibility:</strong> Consider adding multiple language versions</li>
                    <li>• <strong>Metadata:</strong> Fill all fields accurately for better searchability</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAddEbook;