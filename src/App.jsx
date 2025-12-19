import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartDisplay from './components/CartDisplay';
import ProductDetails from './components/ProductDetails'; // Import it

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        {/* The :id is a variable! */}
        <Route path="/products/:id" element={<ProductDetails />} /> 
        <Route path="/cart" element={<CartDisplay />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;