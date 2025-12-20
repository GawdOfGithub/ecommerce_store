import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
// 1. Update import to the central API slice
import { useGetProductQuery } from '../features/api/productsApi'; 
import { addItem } from '../features/cart/cartSlice';
// 2. Import UI Toast action
import { showToast } from '../features/ui/uiSlice'; 

const ProductDetails = () => {
  const { id } = useParams(); 
  const dispatch = useDispatch();

  // 3. Fetch data using the hook
  // The hook automatically uses the backend URL: /products/:id [cite: 50]
  const { data: product, isLoading, error } = useGetProductQuery(id);

  // 4. Enhanced Handler (Data + UI)
  const handleAddToCart = () => {
    dispatch(addItem(product));
    dispatch(showToast({
      message: `${product.title.substring(0, 15)}... ADDED!`,
      type: 'success'
    }));
  };

  if (isLoading) return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <div className="font-black text-2xl bg-yellow-300 border-4 border-black px-6 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-pulse">
        LOADING ITEM...
      </div>
    </div>
  );

  if (error) return (
    <div className="flex flex-col justify-center items-center min-h-[50vh] gap-4">
      <div className="font-black text-xl text-white bg-red-600 border-4 border-black px-6 py-2">
        PRODUCT NOT FOUND.
      </div>
      <Link to="/" className="font-bold underline uppercase">Return to Base</Link>
    </div>
  );

  return (
    <div className="min-h-screen px-6 py-12">
      <Link to="/" className="inline-block mb-8 font-bold border-b-2 border-black hover:bg-yellow-300 transition uppercase">
        &larr; Back to Stash
      </Link>

      <div className="max-w-6xl mx-auto bg-white border-4 border-black p-6 md:p-12 neo-shadow relative">
        
        {/* Decorative Badge */}
        <div className="absolute -top-4 -right-4 bg-yellow-300 border-2 border-black px-4 py-1 font-black rotate-3 neo-shadow">
          HOT ITEM
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Image Section */}
          <div className="border-4 border-black p-8 bg-white flex items-center justify-center h-[400px] relative">
            <img 
              src={product.image} // [cite: 112]
              alt={product.title} 
              className="max-h-full max-w-full object-contain drop-shadow-lg z-10 relative" 
            />
            {/* Background grid pattern decoration */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
          </div>

          {/* Details Section */}
          <div>
            <span className="bg-black text-white text-xs font-bold px-2 py-1 uppercase mb-4 inline-block">
              {product.category} {/* [cite: 111] */}
            </span>
            
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-none uppercase">
              {product.title} {/* [cite: 108] */}
            </h1>

            <p className="text-gray-700 font-mono text-sm md:text-base leading-relaxed mb-8 border-l-4 border-gray-300 pl-4">
              {product.description} {/* [cite: 110] */}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <span className="text-4xl font-black text-blue-600">
                ${product.price} {/* [cite: 109] */}
              </span>

              <button 
                onClick={handleAddToCart}
                className="w-full sm:w-auto bg-black text-white px-8 py-4 font-black uppercase text-lg border-4 border-transparent hover:bg-yellow-300 hover:text-black hover:border-black hover:neo-shadow transition-all active:translate-y-1"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;