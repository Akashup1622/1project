import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../store/cartSlice';

const CartSummary = () => {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = items.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center h-full flex flex-col justify-center items-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-1">Your cart is empty</h3>
        <p className="text-slate-500 text-sm">Looks like you haven't added anything yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center justify-between">
        <span>Cart Summary</span>
        <span className="text-sm font-medium bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{items.length} items</span>
      </h2>
      
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {items.map(item => (
          <div key={item.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
            <div className="flex-1">
              <h4 className="font-semibold text-slate-800">{item.name}</h4>
              <div className="text-sm text-slate-500 mt-1 flex items-center gap-3">
                <span className="font-medium text-indigo-600">${item.price.toFixed(2)}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span>Qty: {item.quantity}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4 ml-4">
              <p className="font-bold text-slate-900 hidden sm:block">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                aria-label="Remove item"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-100">
        <div className="flex justify-between items-center mb-2 text-slate-500">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center mb-4 text-slate-500">
          <span>Shipping</span>
          <span className="text-green-600 font-medium">Free</span>
        </div>
        <div className="flex justify-between items-end">
          <span className="text-lg font-medium text-slate-800">Total</span>
          <span className="text-3xl font-extrabold text-slate-900">${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;
