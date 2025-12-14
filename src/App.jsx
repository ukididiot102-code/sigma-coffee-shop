import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import Location from './components/Location';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import ToastContainer from './components/ToastContainer';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <div className="relative min-h-screen font-sans bg-gray-50 text-gray-900 overflow-x-hidden">
          {/* Navbar no longer needs props */}
          <Navbar />
          
          <main>
            <Hero />
            <MenuSection />
            <Location />
          </main>
          
          <Footer />
          <CartSidebar />
          <ToastContainer />
        </div>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;