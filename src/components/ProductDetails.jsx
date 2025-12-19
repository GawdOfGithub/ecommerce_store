import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductQuery } from '../features/api/productsApi';
import { addItem } from '../features/cart/cartSlice';

const ProductDetails = () => {
  const { id } = useParams(); // Grab the 'id' from the URL
  const { data: product, isLoading, error } = useGetProductQuery(id);
  const dispatch = useDispatch();

  if (isLoading) return <div className="text-center py-20 font-black text-2xl">LOADING DATA...</div>;
  if (error) return <div className="text-center py-20 text-red-600 font-black">PRODUCT NOT FOUND.</div>;

  return (
    <div className="min-h-screen px-6 py-12">
      <Link to="/" className="inline-block mb-8 font-bold border-b-2 border-black hover:bg-yellow-300 transition">
        &larr; BACK TO STASH
      </Link>

      <div className="max-w-6xl mx-auto bg-white border-4 border-black p-6 md:p-12 neo-shadow relative">
        
        {/* Decorative Badge */}
        <div className="absolute -top-4 -right-4 bg-yellow-300 border-2 border-black px-4 py-1 font-black rotate-3 neo-shadow">
          HOT ITEM
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Image Section */}
          <div className="border-4 border-black p-8 bg-white flex items-center justify-center h-[400px]">
            <img 
              src={product.image} 
              alt={product.title} 
              className="max-h-full max-w-full object-contain drop-shadow-lg" 
            />
          </div>

          {/* Details Section */}
          <div>
            <span className="bg-black text-white text-xs font-bold px-2 py-1 uppercase mb-4 inline-block">
              {product.category}
            </span>
            
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-none uppercase">
              {product.title}
            </h1>

            <p className="text-gray-700 font-mono text-sm md:text-base leading-relaxed mb-8 border-l-4 border-gray-300 pl-4">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <span className="text-4xl font-black text-blue-600">
                ${product.price}
              </span>

              <button 
                onClick={() => dispatch(addItem(product))}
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