import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../features/cart/cartSlice';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// Import the small pieces
import CheckoutForm from './CheckoutForm';
import OrderSummary from './OrderSummary';
// Schema stays in the Logic file (or move to a 'schemas' folder)
const checkoutSchema = z.object({
  name: z.string().min(1, "NAME IS REQUIRED"),
  email: z.string().email("INVALID EMAIL ADDRESS"),
  address: z.string().min(10, "ADDRESS IS TOO SHORT (MIN 10 CHARS)"),
});

const Checkout = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Logic: Calculate Total
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Logic: Initialize Form
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(checkoutSchema),
  });

  // Logic: Handle Submit
  const onSubmit = (data) => {
    console.log("Clean Data:", data);
    dispatch(clearCart());
    navigate('/success');
  };

  // Logic: Redirect if empty
  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-4xl font-black mb-4">YOUR STASH IS EMPTY.</h2>
        <button onClick={() => navigate('/')} className="underline font-bold text-xl">GO BUY STUFF</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-12 flex justify-center items-start">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Child 1: The Form */}
        <CheckoutForm 
          register={register} 
          errors={errors} 
          onSubmit={handleSubmit(onSubmit)} 
        />

        {/* Child 2: The Summary */}
        <OrderSummary 
          cartItems={cartItems} 
          totalPrice={totalPrice} 
        />

      </div>
    </div>
  );
};

export default Checkout;