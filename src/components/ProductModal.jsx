import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductModal = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  // Fix: Use addToast instead of showToast
  const { addToast } = useToast();

  if (!isOpen || !product) return null;

  const handleIncrement = () => setQuantity(q => q + 1);
  const handleDecrement = () => setQuantity(q => Math.max(1, q - 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`Added ${quantity} ${product.name} to cart!`, 'success');
    setQuantity(1);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-3xl flex flex-col md:flex-row max-h-[90vh]"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white text-gray-800 transition-colors"
          >
            <X size={24} />
          </button>

          <div className="md:w-1/2 h-64 md:h-auto relative">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-sigma-orange text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                {product.category}
              </span>
            </div>
          </div>

          <div className="md:w-1/2 p-8 flex flex-col">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">{product.name}</h2>
            <p className="text-2xl font-bold text-sigma-orange mb-4">${product.price.toFixed(2)}</p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description}
              <br/><br/>
              Hand-crafted with the finest ingredients to give you that Sigma grind mindset.
            </p>

            <div className="mt-auto">
              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-gray-700">Quantity</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button onClick={handleDecrement} className="p-3 hover:bg-gray-100 transition-colors text-gray-600">
                    <Minus size={18} />
                  </button>
                  <span className="w-10 text-center font-bold">{quantity}</span>
                  <button onClick={handleIncrement} className="p-3 hover:bg-gray-100 transition-colors text-gray-600">
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <button 
                onClick={handleAddToCart}
                className="w-full bg-sigma-orange text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
              >
                <ShoppingBag size={20} />
                Add to Order - ${(product.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProductModal;