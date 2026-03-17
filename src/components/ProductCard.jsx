import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="card flex flex-col h-full group relative overflow-hidden">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-3">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 rounded-full">
            {product.category}
          </span>
          <span className="text-xs font-medium text-slate-400">
            ID: {product.id}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-3xl font-extrabold text-slate-800">
          <span className="text-lg text-slate-500 font-medium">$</span>{product.price.toFixed(2)}
        </p>
      </div>
      <div className="mt-auto pt-4 relative z-10">
        <button
          onClick={handleAddToCart}
          className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-indigo-200 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
