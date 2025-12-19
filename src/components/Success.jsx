import React from 'react';
import { Link } from 'react-router-dom';

const Success = () => {
  return (
    <div className="min-h-screen bg-green-400 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decor (Abstract Shapes) */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-yellow-300 border-4 border-black rounded-full neo-shadow animate-bounce"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500 border-4 border-black rotate-12 neo-shadow"></div>

      {/* Main Card */}
      <div className="bg-white border-4 border-black p-12 max-w-2xl w-full neo-shadow relative z-10 text-center">
        
        {/* Success Icon */}
        <div className="w-24 h-24 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-green-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-6xl font-black text-black uppercase mb-2 tracking-tighter">
          Order Secured!
        </h1>
        <p className="text-xl font-bold text-gray-600 mb-8 uppercase">
          Your gear is officially on the way.
        </p>

        {/* The "Receipt" Box */}
        <div className="bg-gray-100 border-2 border-dashed border-gray-400 p-6 mb-8 text-left font-mono text-sm">
          <p className="flex justify-between mb-2"><span>Status:</span> <span className="font-bold text-green-600">PAID</span></p>
          <p className="flex justify-between mb-2"><span>Date:</span> <span>{new Date().toLocaleDateString()}</span></p>
          <p className="flex justify-between"><span>Ref:</span> <span>#BC-{Math.floor(Math.random() * 10000)}</span></p>
        </div>

        <Link 
          to="/" 
          className="inline-block w-full md:w-auto bg-black text-white font-black text-xl px-12 py-4 uppercase border-4 border-transparent hover:bg-yellow-300 hover:text-black hover:border-black hover:neo-shadow transition-all active:translate-y-1"
        >
          Back to Shop
        </Link>
      </div>
    </div>
  );
};

export default Success;