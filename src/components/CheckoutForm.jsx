import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';

const CheckoutForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', address: '' });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      alert("Your cart is empty. Add some items before checking out!");
      return;
    }
    
    if (validate()) {
      setSuccessMsg(`Order placed for ${formData.name}!`);
      dispatch(clearCart());
      setFormData({ name: '', email: '', address: '' });
      setTimeout(() => setSuccessMsg(''), 5000);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Checkout details</h2>
      
      {successMsg && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">{successMsg}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-200' : ''}`}
          />
          {errors.name && <p className="mt-1.5 text-sm text-red-500 font-medium">{errors.name}</p>}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-200' : ''}`}
          />
          {errors.email && <p className="mt-1.5 text-sm text-red-500 font-medium">{errors.email}</p>}
        </div>
        
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-1.5">Shipping Address</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            placeholder="123 Main St, City, Country"
            className={`input-field resize-none ${errors.address ? 'border-red-500 focus:ring-red-200' : ''}`}
          ></textarea>
          {errors.address && <p className="mt-1.5 text-sm text-red-500 font-medium">{errors.address}</p>}
        </div>
        
        <button
          type="submit"
          disabled={items.length === 0}
          className="w-full btn-primary py-3.5 text-lg mt-4 disabled:bg-slate-300 disabled:text-slate-500 shadow-md shadow-indigo-200 hover:shadow-lg"
        >
          Complete Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;
