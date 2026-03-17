import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductCard from './components/ProductCard';
import CartSummary from './components/CartSummary';
import CheckoutForm from './components/CheckoutForm';

const initialProducts = [
  { id: 1, name: "Wireless Earbuds", price: 99.99, category: "Electronics" },
  { id: 2, name: "Smart Watch", price: 199.99, category: "Electronics" },
  { id: 3, name: "Cotton T-Shirt", price: 19.99, category: "Clothing" },
  { id: 4, name: "Denim Jacket", price: 59.99, category: "Clothing" },
  { id: 5, name: "React Design Patterns", price: 39.99, category: "Books" },
  { id: 6, name: "Clean Code", price: 44.99, category: "Books" },
  { id: 7, name: "Gaming Mouse", price: 49.99, category: "Electronics" },
  { id: 8, name: "Premium Hoodie", price: 64.99, category: "Clothing" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const categories = ['All', 'Electronics', 'Clothing', 'Books'];

  const filteredProducts = activeCategory === 'All' 
    ? initialProducts 
    : initialProducts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16 selection:bg-indigo-200">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-indigo-200 rotate-3 transition-transform hover:rotate-0">
              A
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Akash Store</h1>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-100 px-5 py-2.5 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-200 transition-colors shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="flex gap-1 items-baseline">
              <span className="font-extrabold text-lg text-slate-900">{totalQuantity}</span>
              <span className="text-xs font-medium text-slate-500 hidden sm:inline">items</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Shop Section */}
          <div className="lg:col-span-8 flex flex-col space-y-8">
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-slate-800 shrink-0">Our Products</h2>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl font-medium transition-all duration-300 active:scale-95 text-sm sm:text-base ${
                        activeCategory === category 
                          ? 'bg-slate-900 text-white shadow-lg shadow-slate-300' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No products found</h3>
                <p className="text-slate-500">We don't have any products in this category yet.</p>
              </div>
            )}
          </div>

          {/* Sidebar: Cart & Checkout */}
          <div className="lg:col-span-4 flex flex-col space-y-8">
            <div className="sticky top-[104px] space-y-8 pb-10">
              <CartSummary />
              <CheckoutForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
