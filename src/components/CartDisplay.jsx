import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom'; // <--- 1. IMPORT THIS
import { clearCart, removeItem } from '../features/cart/cartSlice';

const CartDisplay = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-4xl font-black bg-black text-white px-6 py-2 -rotate-3 mb-4">
          EMPTY
        </h2>
        <p className="font-bold text-xl">Go buy something cool.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-black text-center mb-10 uppercase">
        <span className="bg-yellow-300 px-4 border-2 border-black neo-shadow">Your Haul</span>
      </h2>
      
      <div className="bg-white border-4 border-black p-8 neo-shadow relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-blue-500/20 rotate-1"></div>

        <ul className="space-y-6">
          {cartItems.map((item) => (
            <li key={item.id} className="flex flex-col sm:flex-row items-center border-b-2 border-dashed border-gray-300 pb-6 last:border-0">
              <div className="h-24 w-24 border-2 border-black p-2 bg-white flex-shrink-0 mb-4 sm:mb-0">
                <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
              </div>

              <div className="flex-1 text-center sm:text-left sm:ml-6">
                <h3 className="font-bold text-xl uppercase">{item.title}</h3>
                <p className="text-sm font-bold text-gray-500 bg-gray-200 inline-block px-2 mt-1">
                  Qty: {item.quantity}
                </p>
              </div>

              <div className="text-center sm:text-right sm:ml-6 mt-4 sm:mt-0">
                <div className="text-2xl font-black text-blue-600 mb-2">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button 
                  onClick={() => dispatch(removeItem(item.id))}
                  className="text-xs font-bold bg-red-500 text-white px-3 py-1 border-2 border-black hover:bg-red-600 transition"
                >
                  DELETE
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-8 border-t-4 border-black flex flex-col sm:flex-row justify-between items-center gap-4">
           <button 
             onClick={() => dispatch(clearCart())}
             className="text-sm font-bold underline hover:text-red-600"
           >
             BURN IT ALL (Clear)
           </button>
           
           <div className="text-right flex flex-col sm:flex-row items-center gap-6">
             <span className="text-3xl font-black">TOTAL: ${totalPrice.toFixed(2)}</span>
             
             {/* 2. UPDATED BUTTON TO LINK */}
             <Link 
               to="/checkout"
               className="bg-blue-600 text-white font-black text-xl px-8 py-3 border-4 border-black hover:bg-blue-500 active:translate-y-1 transition-all inline-block text-center"
             >
               PAY UP
             </Link>
             
           </div>
        </div>
      </div>
    </div>
  );
};

export default CartDisplay;