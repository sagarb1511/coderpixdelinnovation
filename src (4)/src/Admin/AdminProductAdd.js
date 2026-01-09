// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   FaUpload,
//   FaImage,
//   FaRupeeSign,
//   FaPercentage,
//   FaTag,
//   FaBox,
//   FaClipboardList,
//   FaIndustry,
//   FaCalendarAlt,
//   FaCheckCircle,
//   FaTimes,
//   FaArrowLeft,
//   FaSave,
//   FaRedo,
//   FaTimesCircle,
//   FaInfoCircle,
//   FaShieldAlt
// } from 'react-icons/fa';
// import { GiMedicinePills } from 'react-icons/gi';

// const AdminProductAdd = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     productName: '',
//     price: '',
//     discountType: 'percentage',
//     discountValue: '',
//     discountedPrice: '',
//     description: '',
//     category: '',
//     stockQuantity: '',
//     status: 'In Stock',
//     manufacturer: '',
//     expiryDate: ''
//   });
  
//   const [imagePreview, setImagePreview] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');

//   const categories = [
//     'Medicines',
//     'Health Equipment',
//     'Supplements',
//     'Personal Care',
//     'Medical Devices',
//     'First Aid',
//     'Baby Care',
//     'Ayurvedic'
//   ];

//   const statusOptions = [
//     'In Stock',
//     'Out of Stock',
//     'Low Stock',
//     'Coming Soon',
//     'Discontinued'
//   ];

//   const discountTypes = [
//     { value: 'percentage', label: 'Percentage (%)' },
//     { value: 'amount', label: 'Fixed Amount' },
//     { value: 'none', label: 'No Discount' }
//   ];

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
//     if (name === 'discountValue' && formData.discountType === 'percentage' && formData.price) {
//       const discount = parseFloat(value) || 0;
//       const price = parseFloat(formData.price) || 0;
//       const discounted = price - (price * discount / 100);
//       setFormData(prev => ({
//         ...prev,
//         discountedPrice: discounted.toFixed(2)
//       }));
//     }
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) { // 5MB limit
//         setErrors(prev => ({ ...prev, productImage: 'File size should be less than 5MB' }));
//         return;
//       }
      
//       const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
//       if (!validTypes.includes(file.type)) {
//         setErrors(prev => ({ ...prev, productImage: 'Only JPG, PNG and WebP images are allowed' }));
//         return;
//       }
      
//       setImageFile(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImagePreview(reader.result);
//       };
//       reader.readAsDataURL(file);
      
//       // Clear image error
//       if (errors.productImage) {
//         setErrors(prev => ({ ...prev, productImage: '' }));
//       }
//     }
//   };

//   const calculateDiscountedPrice = () => {
//     if (formData.price && formData.discountValue && formData.discountType === 'percentage') {
//       const price = parseFloat(formData.price);
//       const discount = parseFloat(formData.discountValue);
//       return price - (price * discount / 100);
//     }
//     return formData.discountedPrice || '';
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     // Required fields validation
//     if (!imageFile) newErrors.productImage = 'Product image is required';
//     if (!formData.productName.trim()) newErrors.productName = 'Product name is required';
//     if (!formData.price) newErrors.price = 'Price is required';
//     if (!formData.description.trim()) newErrors.description = 'Description is required';
//     if (!formData.category) newErrors.category = 'Category is required';
//     if (!formData.stockQuantity) newErrors.stockQuantity = 'Stock quantity is required';
    
//     // Numeric validation
//     if (formData.price && (parseFloat(formData.price) <= 0)) {
//       newErrors.price = 'Price must be greater than 0';
//     }
    
//     if (formData.stockQuantity && (parseInt(formData.stockQuantity) < 0)) {
//       newErrors.stockQuantity = 'Stock quantity cannot be negative';
//     }
    
//     if (formData.discountType !== 'none' && formData.discountValue) {
//       const discount = parseFloat(formData.discountValue);
//       if (formData.discountType === 'percentage' && (discount < 0 || discount > 100)) {
//         newErrors.discountValue = 'Discount percentage must be between 0 and 100';
//       }
//       if (formData.discountType === 'amount') {
//         const price = parseFloat(formData.price) || 0;
//         if (discount < 0) {
//           newErrors.discountValue = 'Discount amount cannot be negative';
//         }
//         if (discount >= price) {
//           newErrors.discountValue = 'Discount amount must be less than price';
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
      
//       // Create form data for submission
//       const productData = {
//         ...formData,
//         image: imageFile,
//         finalPrice: calculateDiscountedPrice(),
//         addedDate: new Date().toISOString().split('T')[0]
//       };
      
//       console.log('Product data to submit:', productData);
      
//       // Show success message
//       setSuccessMessage('Product added successfully!');
      
//       // Reset form after 2 seconds
//       setTimeout(() => {
//         handleReset();
//         navigate('/admin/products');
//       }, 2000);
      
//     } catch (error) {
//       setErrors({ submit: 'Failed to add product. Please try again.' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleReset = () => {
//     setFormData({
//       productName: '',
//       price: '',
//       discountType: 'percentage',
//       discountValue: '',
//       discountedPrice: '',
//       description: '',
//       category: '',
//       stockQuantity: '',
//       status: 'In Stock',
//       manufacturer: '',
//       expiryDate: ''
//     });
//     setImagePreview(null);
//     setImageFile(null);
//     setErrors({});
//     setSuccessMessage('');
//   };

//   const handleCancel = () => {
//     navigate('/admin/products');
//   };

//   const removeImage = () => {
//     setImagePreview(null);
//     setImageFile(null);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <button
//             onClick={() => navigate('/admin/products')}
//             className="flex items-center text-teal-600 hover:text-teal-700 font-medium mb-4"
//           >
//             <FaArrowLeft className="mr-2" />
//             Back to Products
//           </button>
          
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Add New Product</h1>
//               <p className="text-gray-600 mt-2">
//                 Fill in the product details below. All fields marked with * are required.
//               </p>
//             </div>
//             <div className="mt-4 sm:mt-0">
//               <div className="flex items-center space-x-2 text-sm text-gray-500">
//                 <FaShieldAlt className="text-teal-500" />
//                 <span>All data is encrypted and secure</span>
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
//                 <p className="text-sm text-green-600">Redirecting to products page...</p>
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
//             {/* Left Column - Image Upload */}
//             <div className="lg:col-span-1">
//               <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
//                 <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
//                   <FaImage className="mr-3 text-teal-600" />
//                   Product Image
//                 </h2>
                
//                 {/* Image Upload Area */}
//                 <div className="mb-6">
//                   {imagePreview ? (
//                     <div className="relative">
//                       <div className="border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden">
//                         <img 
//                           src={imagePreview} 
//                           alt="Product preview" 
//                           className="w-full h-64 object-cover"
//                         />
//                       </div>
//                       <button
//                         type="button"
//                         onClick={removeImage}
//                         className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
//                       >
//                         <FaTimes />
//                       </button>
//                     </div>
//                   ) : (
//                     <label className="block">
//                       <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-teal-400 hover:bg-teal-50 transition-all cursor-pointer">
//                         <div className="mx-auto w-16 h-16 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mb-4">
//                           <FaUpload className="text-2xl text-teal-600" />
//                         </div>
//                         <h3 className="font-medium text-gray-700 mb-2">Upload Product Image</h3>
//                         <p className="text-sm text-gray-500 mb-4">
//                           JPG, PNG or WebP • Max 5MB
//                         </p>
//                         <span className="inline-block px-6 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
//                           Choose Image
//                         </span>
//                       </div>
//                       <input
//                         type="file"
//                         accept="image/jpeg,image/jpg,image/png,image/webp"
//                         onChange={handleImageUpload}
//                         className="hidden"
//                       />
//                     </label>
//                   )}
//                   {errors.productImage && (
//                     <p className="mt-2 text-sm text-red-600">{errors.productImage}</p>
//                   )}
//                   <p className="mt-3 text-xs text-gray-500">
//                     <FaInfoCircle className="inline mr-1" />
//                     Recommended size: 800x800px • Maximum file size: 5MB
//                   </p>
//                 </div>

//                 {/* Quick Stats */}
//                 <div className="space-y-4">
//                   <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
//                     <h4 className="font-medium text-gray-700 mb-2">Price Summary</h4>
//                     <div className="space-y-2">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Original Price:</span>
//                         <span className="font-medium">
//                           {formData.price ? `₹${formData.price}` : '₹0'}
//                         </span>
//                       </div>
//                       {formData.discountType !== 'none' && formData.discountValue && (
//                         <div className="flex justify-between">
//                           <span className="text-gray-600">Discount:</span>
//                           <span className="font-medium text-red-600">
//                             {formData.discountType === 'percentage' 
//                               ? `${formData.discountValue}%`
//                               : `₹${formData.discountValue}`
//                             }
//                           </span>
//                         </div>
//                       )}
//                       <div className="flex justify-between pt-2 border-t border-gray-200">
//                         <span className="font-bold text-gray-800">Final Price:</span>
//                         <span className="font-bold text-xl text-emerald-600">
//                           {formData.discountedPrice && formData.discountedPrice !== 'NaN' 
//                             ? `₹${parseFloat(formData.discountedPrice).toFixed(2)}`
//                             : formData.price ? `₹${formData.price}` : '₹0'
//                           }
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
//                     <h4 className="font-medium text-gray-700 mb-2">Stock Info</h4>
//                     <div className="space-y-2">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Stock Quantity:</span>
//                         <span className={`font-medium ${
//                           parseInt(formData.stockQuantity || 0) < 10 
//                             ? 'text-red-600' 
//                             : parseInt(formData.stockQuantity || 0) < 50 
//                             ? 'text-yellow-600' 
//                             : 'text-green-600'
//                         }`}>
//                           {formData.stockQuantity || 0} units
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Status:</span>
//                         <span className={`px-2 py-1 rounded text-xs font-medium ${
//                           formData.status === 'In Stock' ? 'bg-green-100 text-green-800' :
//                           formData.status === 'Out of Stock' ? 'bg-red-100 text-red-800' :
//                           formData.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
//                           'bg-gray-100 text-gray-800'
//                         }`}>
//                           {formData.status}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Form Fields */}
//             <div className="lg:col-span-2">
//               <div className="bg-white rounded-2xl shadow-lg p-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Product Name */}
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Product Name *
//                       <span className="text-xs text-gray-500 ml-2">(e.g., Paracetamol 500mg Tablets)</span>
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <GiMedicinePills className="text-gray-400" />
//                       </div>
//                       <input
//                         type="text"
//                         name="productName"
//                         value={formData.productName}
//                         onChange={handleChange}
//                         className={`pl-10 w-full p-3 border ${
//                           errors.productName ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="Enter product name"
//                       />
//                     </div>
//                     {errors.productName && (
//                       <p className="mt-1 text-sm text-red-600">{errors.productName}</p>
//                     )}
//                   </div>

//                   {/* Price */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Price (₹) *
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaRupeeSign className="text-gray-400" />
//                       </div>
//                       <input
//                         type="number"
//                         name="price"
//                         value={formData.price}
//                         onChange={handleChange}
//                         min="0"
//                         step="0.01"
//                         className={`pl-10 w-full p-3 border ${
//                           errors.price ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="0.00"
//                       />
//                     </div>
//                     {errors.price && (
//                       <p className="mt-1 text-sm text-red-600">{errors.price}</p>
//                     )}
//                   </div>

//                   {/* Discount Type */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Discount Type
//                     </label>
//                     <select
//                       name="discountType"
//                       value={formData.discountType}
//                       onChange={handleChange}
//                       className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                     >
//                       {discountTypes.map((type) => (
//                         <option key={type.value} value={type.value}>
//                           {type.label}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Discount Value */}
//                   {formData.discountType !== 'none' && (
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
//                           max={formData.discountType === 'percentage' ? '100' : formData.price || '999999'}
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

//                   {/* Category */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Category *
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaTag className="text-gray-400" />
//                       </div>
//                       <select
//                         name="category"
//                         value={formData.category}
//                         onChange={handleChange}
//                         className={`pl-10 w-full p-3 border ${
//                           errors.category ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                       >
//                         <option value="">Select Category</option>
//                         {categories.map((cat) => (
//                           <option key={cat} value={cat}>
//                             {cat}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                     {errors.category && (
//                       <p className="mt-1 text-sm text-red-600">{errors.category}</p>
//                     )}
//                   </div>

//                   {/* Stock Quantity */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Stock Quantity *
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaBox className="text-gray-400" />
//                       </div>
//                       <input
//                         type="number"
//                         name="stockQuantity"
//                         value={formData.stockQuantity}
//                         onChange={handleChange}
//                         min="0"
//                         className={`pl-10 w-full p-3 border ${
//                           errors.stockQuantity ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="0"
//                       />
//                     </div>
//                     {errors.stockQuantity && (
//                       <p className="mt-1 text-sm text-red-600">{errors.stockQuantity}</p>
//                     )}
//                   </div>

//                   {/* Status */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Product Status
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

//                   {/* Manufacturer */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Manufacturer
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaIndustry className="text-gray-400" />
//                       </div>
//                       <input
//                         type="text"
//                         name="manufacturer"
//                         value={formData.manufacturer}
//                         onChange={handleChange}
//                         className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                         placeholder="Manufacturer name"
//                       />
//                     </div>
//                   </div>

//                   {/* Expiry Date */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Expiry Date
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <FaCalendarAlt className="text-gray-400" />
//                       </div>
//                       <input
//                         type="date"
//                         name="expiryDate"
//                         value={formData.expiryDate}
//                         onChange={handleChange}
//                         min={new Date().toISOString().split('T')[0]}
//                         className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
//                       />
//                     </div>
//                   </div>

//                   {/* Description */}
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Product Description *
//                       <span className="text-xs text-gray-500 ml-2">(2-4 lines recommended)</span>
//                     </label>
//                     <div className="relative">
//                       <div className="absolute top-3 left-3 pointer-events-none">
//                         <FaClipboardList className="text-gray-400" />
//                       </div>
//                       <textarea
//                         name="description"
//                         value={formData.description}
//                         onChange={handleChange}
//                         rows="4"
//                         className={`pl-10 w-full p-3 border ${
//                           errors.description ? 'border-red-300' : 'border-gray-300'
//                         } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
//                         placeholder="Describe the product features, benefits, and usage..."
//                       />
//                     </div>
//                     <div className="flex justify-between mt-1">
//                       {errors.description && (
//                         <p className="text-sm text-red-600">{errors.description}</p>
//                       )}
//                       <p className="text-xs text-gray-500 ml-auto">
//                         {formData.description.length}/500 characters
//                       </p>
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
//                           Adding Product...
//                         </>
//                       ) : (
//                         <>
//                           <FaSave className="mr-2" />
//                           Save Product
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Form Validation Tips */}
//                 <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
//                   <h4 className="font-medium text-gray-700 mb-2 flex items-center">
//                     <FaInfoCircle className="mr-2 text-blue-500" />
//                     Quick Tips
//                   </h4>
//                   <ul className="text-sm text-gray-600 space-y-1">
//                     <li>• Fields marked with * are required</li>
//                     <li>• Upload clear product images for better visibility</li>
//                     <li>• Set proper stock quantity to avoid overselling</li>
//                     <li>• Add expiry date for perishable items</li>
//                     <li>• Review all information before saving</li>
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

// export default AdminProductAdd;




import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FaUpload,
  FaImage,
  FaRupeeSign,
  FaPercentage,
  FaBox,
  FaClipboardList,
  FaIndustry,
  FaCheckCircle,
  FaTimes,
  FaArrowLeft,
  FaSave,
  FaRedo,
  FaTimesCircle,
  FaInfoCircle,
  FaShieldAlt
} from 'react-icons/fa';
import { GiMedicinePills } from 'react-icons/gi';

// Firebase imports
import { database, storage } from '../firebase'; // Adjust path if needed
import { ref as dbRef, push, get, set, update } from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

const AdminProductAdd = () => {
  const navigate = useNavigate();
  const { productId } = useParams(); // Get product ID from URL for edit mode
  const isEditMode = Boolean(productId);

  const [formData, setFormData] = useState({
    productName: '',
    price: '',
    discountType: 'percentage',
    discountValue: '',
    description: '',
    stockQuantity: '',
    status: 'In Stock',
    manufacturer: ''
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const statusOptions = ['In Stock', 'Out of Stock', 'Low Stock', 'Coming Soon', 'Discontinued'];
  const discountTypes = [
    { value: 'percentage', label: 'Percentage (%)' },
    { value: 'amount', label: 'Fixed Amount' },
    { value: 'none', label: 'No Discount' }
  ];

  // Fetch product data if in edit mode
  useEffect(() => {
    if (isEditMode && productId) {
      const fetchProduct = async () => {
        setIsLoading(true);
        try {
          const productRef = dbRef(database, `Dr/products/${productId}`);
          const snapshot = await get(productRef);
          
          if (snapshot.exists()) {
            const productData = snapshot.val();
            setFormData({
              productName: productData.productName || '',
              price: productData.price || '',
              discountType: productData.discountType || 'percentage',
              discountValue: productData.discountValue || '',
              description: productData.description || '',
              stockQuantity: productData.stockQuantity || '',
              status: productData.status || 'In Stock',
              manufacturer: productData.manufacturer || ''
            });
            
            if (productData.imageUrl) {
              setExistingImageUrl(productData.imageUrl);
              setImagePreview(productData.imageUrl);
            }
          } else {
            setErrors({ submit: 'Product not found' });
            setTimeout(() => navigate('/admin/products'), 2000);
          }
        } catch (error) {
          console.error('Error fetching product:', error);
          setErrors({ submit: 'Failed to load product data' });
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchProduct();
    }
  }, [isEditMode, productId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Auto-calculate discounted price
    if ((name === 'price' || name === 'discountValue') && formData.price && formData.discountValue) {
      if (formData.discountType === 'percentage') {
        const price = parseFloat(formData.price) || 0;
        const discount = parseFloat(value) || 0;
        const discounted = price - (price * discount / 100);
        setFormData(prev => ({ ...prev, discountedPrice: discounted.toFixed(2) }));
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, productImage: 'File size must be less than 5MB' }));
      return;
    }

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setErrors(prev => ({ ...prev, productImage: 'Only JPG, PNG, WebP allowed' }));
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);

    if (errors.productImage) {
      setErrors(prev => ({ ...prev, productImage: '' }));
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageFile(null);
  };

  const validateForm = () => {
    const newErrors = {};

    // In edit mode, image is optional if there's an existing image
    if (!imageFile && !existingImageUrl) newErrors.productImage = 'Product image is required';
    if (!formData.productName.trim()) newErrors.productName = 'Product name is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.stockQuantity || parseInt(formData.stockQuantity) < 0) {
      newErrors.stockQuantity = 'Valid stock quantity required';
    }

    if (formData.discountType !== 'none' && formData.discountValue) {
      const discount = parseFloat(formData.discountValue);
      if (formData.discountType === 'percentage' && (discount < 0 || discount > 100)) {
        newErrors.discountValue = 'Percentage must be 0-100';
      }
      if (formData.discountType === 'amount' && discount >= parseFloat(formData.price || 0)) {
        newErrors.discountValue = 'Discount cannot be ≥ price';
      }
    }

    return newErrors;
  };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validateForm();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       // 1. Upload image to Firebase Storage
//       const productId = Date.now().toString(); // Unique ID
//       const imageRef = storageRef(storage, `Dr/products/${productId}/image.jpg`);
//       await uploadBytes(imageRef, imageFile);
//       const imageUrl = await getDownloadURL(imageRef);

//       // 2. Calculate final price
//       let finalPrice = parseFloat(formData.price);
//       if (formData.discountType === 'percentage' && formData.discountValue) {
//         const discount = parseFloat(formData.discountValue);
//         finalPrice = finalPrice - (finalPrice * discount / 100);
//       } else if (formData.discountType === 'amount' && formData.discountValue) {
//         finalPrice -= parseFloat(formData.discountValue);
//       }

//       // 3. Prepare product data
//       const productData = {
//         productName: formData.productName.trim(),
//         price: parseFloat(formData.price),
//         discountType: formData.discountType,
//         discountValue: formData.discountValue ? parseFloat(formData.discountValue) : 0,
//         finalPrice: parseFloat(finalPrice.toFixed(2)),
//         description: formData.description.trim(),
//         stockQuantity: parseInt(formData.stockQuantity),
//         status: formData.status,
//         manufacturer: formData.manufacturer.trim() || 'Not specified',
//         imageUrl: imageUrl,
//         addedAt: new Date().toISOString(),
//         productId: productId
//       };

//       // 4. Save to Realtime Database under /Dr/products
//       const productsRef = dbRef(database, 'Dr/products');
//       await push(productsRef, productData);

//       setSuccessMessage('Product added successfully!');

//       setTimeout(() => {
//         navigate('/admin/products');
//       }, 2000);

//     } catch (error) {
//       console.error('Error adding product:', error);
//       setErrors({ submit: 'Failed to add product. Check internet or try again.' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };


const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validateForm();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setIsSubmitting(true);

  try {
    let imageUrl = existingImageUrl; // Use existing image URL by default
    let currentProductId = productId; // Use existing product ID in edit mode

    // If in add mode, generate new product ID
    if (!isEditMode) {
      const productsRef = dbRef(database, "Dr/products");
      const snapshot = await get(productsRef);

      let nextId = 1;
      if (snapshot.exists()) {
        const ids = Object.keys(snapshot.val()).map(Number);
        nextId = Math.max(...ids) + 1;
      }
      currentProductId = nextId.toString();
    }

    // Upload new image if one was selected
    if (imageFile) {
      const imageRef = storageRef(
        storage,
        `Dr/products/${currentProductId}/image.jpg`
      );
      await uploadBytes(imageRef, imageFile);
      imageUrl = await getDownloadURL(imageRef);
    }

    // Calculate final price
    let finalPrice = parseFloat(formData.price);

    if (formData.discountType === "percentage" && formData.discountValue) {
      finalPrice -= (finalPrice * parseFloat(formData.discountValue)) / 100;
    } else if (formData.discountType === "amount" && formData.discountValue) {
      finalPrice -= parseFloat(formData.discountValue);
    }

    // Prepare product object
    const productData = {
      productId: currentProductId,
      productName: formData.productName.trim(),
      price: parseFloat(formData.price),
      discountType: formData.discountType,
      discountValue: formData.discountValue
        ? parseFloat(formData.discountValue)
        : 0,
      finalPrice: parseFloat(finalPrice.toFixed(2)),
      description: formData.description.trim(),
      stockQuantity: parseInt(formData.stockQuantity),
      status: formData.status,
      manufacturer: formData.manufacturer.trim() || "Not specified",
      imageUrl,
      addedAt: isEditMode ? undefined : new Date().toISOString(), // Don't update addedAt in edit mode
      updatedAt: isEditMode ? new Date().toISOString() : undefined // Add updatedAt in edit mode
    };

    // Remove undefined fields
    Object.keys(productData).forEach(key => 
      productData[key] === undefined && delete productData[key]
    );

    // Save or update product
    const productRef = dbRef(database, `Dr/products/${currentProductId}`);
    await set(productRef, productData);

    setSuccessMessage(isEditMode ? "Product updated successfully!" : "Product added successfully!");

    setTimeout(() => {
      navigate("/admin/products");
    }, 2000);

  } catch (error) {
    console.error(isEditMode ? "Error updating product:" : "Error adding product:", error);
    setErrors({ submit: isEditMode ? "Failed to update product. Please try again." : "Failed to add product. Please try again." });
  } finally {
    setIsSubmitting(false);
  }
};


  const handleReset = () => {
    setFormData({
      productName: '',
      price: '',
      discountType: 'percentage',
      discountValue: '',
      description: '',
      stockQuantity: '',
      status: 'In Stock',
      manufacturer: ''
    });
    setImagePreview(null);
    setImageFile(null);
    setErrors({});
    setSuccessMessage('');
  };

  const handleCancel = () => navigate('/admin/products');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading product data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button onClick={handleCancel} className="flex items-center text-teal-600 hover:text-teal-700 font-medium mb-4">
            <FaArrowLeft className="mr-2" /> Back to Products
          </button>
          <h1 className="text-3xl font-bold text-gray-800">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="text-gray-600 mt-2">{isEditMode ? 'Update product details below.' : 'Fill in the details. Fields with * are required.'}</p>
        </div>

        {/* Messages */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center">
            <FaCheckCircle className="text-green-600 text-xl mr-3" />
            <div>
              <p className="font-bold text-green-800">{successMessage}</p>
              <p className="text-sm text-green-600">Redirecting...</p>
            </div>
          </div>
        )}

        {errors.submit && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center">
            <FaTimesCircle className="text-red-600 text-xl mr-3" />
            <p className="font-bold text-red-800">{errors.submit}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Image Upload */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <FaImage className="mr-3 text-teal-600" /> Product Image *
                </h2>

                {imagePreview ? (
                  <div className="relative mb-6">
                    <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-2xl" />
                    <button type="button" onClick={removeImage}
                      className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 shadow-lg"
                      title="Remove image">
                      <FaTimes />
                    </button>
                    {/* Change Image Button - appears on hover */}
                    <label className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity cursor-pointer rounded-2xl flex items-center justify-center">
                      <div className="bg-white px-6 py-3 rounded-xl font-semibold text-gray-800 flex items-center shadow-lg">
                        <FaUpload className="mr-2" />
                        {isEditMode ? 'Change Image' : 'Replace Image'}
                      </div>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                ) : (
                  <label className="block cursor-pointer mb-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center hover:border-teal-500 hover:bg-teal-50">
                      <FaUpload className="mx-auto text-5xl text-teal-600 mb-4" />
                      <p className="font-semibold text-gray-700">Click to upload image</p>
                      <p className="text-sm text-gray-500 mt-2">JPG, PNG, WebP • Max 5MB</p>
                    </div>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                )}

                {errors.productImage && <p className="text-red-600 text-sm">{errors.productImage}</p>}
                
                {/* Helpful hint for edit mode */}
                {isEditMode && imagePreview && (
                  <p className="text-xs text-gray-500 mt-2 flex items-center">
                    <FaInfoCircle className="mr-1" />
                    Hover over the image to change it
                  </p>
                )}

                {/* Price Summary */}
                <div className="mt-6 p-5 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl">
                  <h4 className="font-bold mb-3">Price Preview</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between"><span>Original:</span> <strong>₹{formData.price || '0'}</strong></div>
                    {formData.discountValue && formData.discountType !== 'none' && (
                      <div className="flex justify-between text-red-600">
                        <span>Discount:</span>
                        <strong>-{formData.discountType === 'percentage' ? `${formData.discountValue}%` : `₹${formData.discountValue}`}</strong>
                      </div>
                    )}
                    <div className="pt-2 border-t border-teal-200 flex justify-between text-lg font-bold">
                      <span>Final Price:</span>
                      <span className="text-emerald-700">₹{formData.discountedPrice || formData.price || '0'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Product Name */}
                  <div className="md:col-span-2">
                    <label className="block font-medium text-gray-700 mb-2">Product Name *</label>
                    <div className="relative">
                      <GiMedicinePills className="absolute left-3 top-3.5 text-gray-400" />
                      <input
                        type="text" name="productName" value={formData.productName} onChange={handleChange}
                        className={`pl-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 ${errors.productName ? 'border-red-300' : 'border-gray-300'}`}
                        placeholder="e.g., Vitamin D3 Capsules"
                      />
                    </div>
                    {errors.productName && <p className="text-red-600 text-sm mt-1">{errors.productName}</p>}
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block font-medium text-gray-700 mb-2">Price (₹) *</label>
                    <div className="relative">
                      <FaRupeeSign className="absolute left-3 top-3.5 text-gray-400" />
                      <input
                        type="number" name="price" value={formData.price} onChange={handleChange}
                        min="0" step="0.01"
                        className={`pl-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 ${errors.price ? 'border-red-300' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
                  </div>

                  {/* Discount Type */}
                  <div>
                    <label className="block font-medium text-gray-700 mb-2">Discount Type</label>
                    <select name="discountType" value={formData.discountType} onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500">
                      {discountTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </div>

                  {/* Discount Value */}
                  {formData.discountType !== 'none' && (
                    <div>
                      <label className="block font-medium text-gray-700 mb-2">
                        {formData.discountType === 'percentage' ? 'Discount (%)' : 'Discount Amount (₹)'}
                      </label>
                      <div className="relative">
                        {formData.discountType === 'percentage' ? <FaPercentage className="absolute left-3 top-3.5 text-gray-400" /> : <FaRupeeSign className="absolute left-3 top-3.5 text-gray-400" />}
                        <input
                          type="number" name="discountValue" value={formData.discountValue} onChange={handleChange}
                          min="0"
                          className={`pl-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 ${errors.discountValue ? 'border-red-300' : 'border-gray-300'}`}
                        />
                      </div>
                      {errors.discountValue && <p className="text-red-600 text-sm mt-1">{errors.discountValue}</p>}
                    </div>
                  )}

                  {/* Stock Quantity */}
                  <div>
                    <label className="block font-medium text-gray-700 mb-2">Stock Quantity *</label>
                    <div className="relative">
                      <FaBox className="absolute left-3 top-3.5 text-gray-400" />
                      <input
                        type="number" name="stockQuantity" value={formData.stockQuantity} onChange={handleChange}
                        min="0"
                        className={`pl-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 ${errors.stockQuantity ? 'border-red-300' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.stockQuantity && <p className="text-red-600 text-sm mt-1">{errors.stockQuantity}</p>}
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block font-medium text-gray-700 mb-2">Status</label>
                    <select name="status" value={formData.status} onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500">
                      {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  {/* Manufacturer */}
                  <div>
                    <label className="block font-medium text-gray-700 mb-2">Manufacturer</label>
                    <div className="relative">
                      <FaIndustry className="absolute left-3 top-3.5 text-gray-400" />
                      <input
                        type="text" name="manufacturer" value={formData.manufacturer} onChange={handleChange}
                        className="pl-10 w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500"
                        placeholder="e.g., Sun Pharma"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-2">
                    <label className="block font-medium text-gray-700 mb-2">Description *</label>
                    <div className="relative">
                      <FaClipboardList className="absolute left-3 top-4 text-gray-400" />
                      <textarea
                        name="description" value={formData.description} onChange={handleChange}
                        rows="5"
                        className={`pl-10 w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 ${errors.description ? 'border-red-300' : 'border-gray-300'}`}
                        placeholder="Key features, benefits, usage instructions..."
                      />
                    </div>
                    {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex gap-3">
                    <button type="button" onClick={handleCancel}
                      className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 flex items-center">
                      <FaTimes className="mr-2" /> Cancel
                    </button>
                    <button type="button" onClick={handleReset}
                      className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 flex items-center">
                      <FaRedo className="mr-2" /> Reset
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-8 py-3 rounded-xl font-bold text-white flex items-center justify-center ${
                      isSubmitting
                        ? 'bg-teal-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:shadow-lg'
                    } transition-all`}
                  >
                    {isSubmitting ? (
                      <>{isEditMode ? 'Updating...' : 'Uploading & Saving...'}</>
                    ) : (
                      <><FaSave className="mr-2" /> {isEditMode ? 'Update Product' : 'Save Product'}</>
                    )}
                  </button>
                </div>

                {/* Tips */}
                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <h4 className="font-medium flex items-center mb-2">
                    <FaInfoCircle className="mr-2 text-blue-600" /> Tips
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Use high-quality product images</li>
                    <li>• Accurate stock prevents overselling</li>
                    <li>• Clear description improves sales</li>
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

export default AdminProductAdd;