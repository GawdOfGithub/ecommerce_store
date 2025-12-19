import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-blue-600 border-b-4 border-black py-4">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        {/* Logo: Big, Bold, Uppercase */}
        <Link to="/" className="text-4xl font-black text-white italic tracking-tighter hover:text-yellow-300 transition-colors transform hover:-skew-y-2">
          BLUE<span className="text-black">COW</span>.
        </Link>

        {/* Cart Button: A physical-looking button */}
        <Link to="/cart" className="relative group">
          <div className="bg-white border-2 border-black px-6 py-2 font-bold text-black neo-shadow transition-all hover:bg-yellow-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
            MY STASH
          </div>
          
          {totalQuantity > 0 && (
            <div className="absolute -top-3 -right-3 bg-red-500 text-white font-bold h-8 w-8 flex items-center justify-center border-2 border-black rounded-full animate-bounce">
              {totalQuantity}
            </div>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;