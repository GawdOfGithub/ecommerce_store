import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { useGetAllProductsQuery } from '../features/api/productsApi';
import { showToast } from '../features/ui/uiSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const { data: products, isLoading, error } = useGetAllProductsQuery();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // --- 2. NEW HANDLER FUNCTION ---
  // This groups the logic: Update Data + Update UI
  const handleAddToCart = (product) => {
    // A. Add to Cart (Data)
    dispatch(addItem(product));
    
    // B. Trigger Notification (UI)
    dispatch(showToast({
      // We truncate the title so the toast doesn't get too wide
      message: `${product.title.substring(0, 15)}... ADDED!`,
      type: 'success'
    }));
  };

  if (isLoading) return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <div className="font-black text-2xl bg-yellow-300 border-4 border-black px-6 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-pulse">
        LOADING THE GOODS...
      </div>
    </div>
  );

  if (error) return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <div className="font-black text-xl text-white bg-red-600 border-4 border-black px-6 py-2">
        SYSTEM FAILURE.
      </div>
    </div>
  );

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pb-20 px-8">
      {/* Hero Header */}
      <div className="py-12 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-blue-600 mb-4 drop-shadow-[4px_4px_0_rgba(0,0,0,1)] uppercase tracking-tighter">
          Fresh Drops
        </h1>
        
        {/* --- SEARCH AND FILTER CONTROLS --- */}
        <div className="max-w-4xl mx-auto mt-8 space-y-6">
          <input 
            type="text" 
            placeholder="SEARCH FOR STUFF..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-2/3 p-4 border-4 border-black font-bold text-xl neo-shadow focus:outline-none focus:bg-yellow-100 placeholder:text-gray-400 uppercase"
          />

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`
                  px-4 py-2 font-bold border-2 border-black uppercase transition-all
                  ${selectedCategory === cat 
                    ? 'bg-black text-white neo-shadow transform -translate-y-1' 
                    : 'bg-white text-black hover:bg-blue-200'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* --- THE GRID --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-20">
             <h2 className="text-3xl font-black text-gray-400 uppercase">Nothing found, chief.</h2>
          </div>
        )}

        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="bg-white border-4 border-black p-4 flex flex-col justify-between neo-shadow-hover transition-all duration-200 group relative"
          >
            <Link to={`/product/${product.id}`} className="block">
              <div className="bg-white border-b-4 border-black h-56 mb-4 flex items-center justify-center p-6 relative overflow-hidden">
                 <img 
                   src={product.image} 
                   alt={product.title} 
                   className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                 />
                 <div className="absolute top-0 left-0 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
                   {product.category}
                 </div>
              </div>
            </Link>

            <div className="mb-4">
              <Link to={`/product/${product.id}`} className="hover:text-blue-600 hover:underline decoration-4 underline-offset-4 decoration-yellow-300">
                <h3 className="font-black text-lg leading-tight mb-2 line-clamp-2 uppercase" title={product.title}>
                  {product.title}
                </h3>
              </Link>
              <div className="text-3xl font-black text-blue-600 mt-2">
                ${product.price}
              </div>
            </div>

            {/* --- 3. UPDATED BUTTON --- */}
            <button 
              onClick={() => handleAddToCart(product)} // Changed from inline dispatch
              className="w-full bg-black text-white font-bold py-3 uppercase tracking-wider border-2 border-transparent hover:bg-yellow-300 hover:text-black hover:border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all"
            >
              Grab It
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;