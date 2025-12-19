import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Components
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import CartDisplay from './components/CartDisplay';
import Checkout from './components/Checkout'; // <--- The Container we built
import Success from './components/Success';   // <--- The new page
import Toast from './components/Toast';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar stays on top of everything */}
      <Navbar />
      <Toast/>
      
      {/* Routes switch out the main content */}
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartDisplay />} />
        
        {/* NEW ROUTES */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;