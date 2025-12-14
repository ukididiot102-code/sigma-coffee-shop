import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductModal from './ProductModal';

const MenuCard = ({ item }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(item);
    // Consistent use of addToast
    addToast(`${item.name} added to cart!`, 'success');
  };

  return (
    <>
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-orange-100"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="relative h-48 overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
            {item.category}
          </div>
        </div>

        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-sigma-orange transition-colors">
              {item.name}
            </h3>
            <span className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</span>
          </div>
          
          <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
          
          <button 
            onClick={handleQuickAdd}
            className="w-full bg-gray-100 hover:bg-sigma-orange text-gray-800 hover:text-white py-2 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-md"
          >
            <Plus size={18} /> Add to Cart
          </button>
        </div>
      </motion.div>

      <ProductModal 
        product={item} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default MenuCard;