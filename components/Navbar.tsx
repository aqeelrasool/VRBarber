import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Cpu, Scissors, Anchor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';
import { useTheme } from '../ThemeContext';

const Navbar: React.FC = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isFuturistic = theme === 'futuristic';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
      scrolled 
        ? isFuturistic ? 'p-4' : 'p-0 bg-white/90 border-b-2 border-[#8B4513]/20 shadow-xl' 
        : 'p-6'
    }`}>
      <div className={`container mx-auto max-w-7xl flex justify-between items-center ${isFuturistic && scrolled ? 'scale-95' : 'scale-100'}`}>
        
        {/* Brand Identity - Drastic Shift */}
        <Link 
          to="/" 
          className={`flex items-center space-x-4 group ${isFuturistic ? 'pearl-glass p-3 rounded-2xl' : 'p-2'}`}
        >
          {isFuturistic ? (
            <div className="w-10 h-10 bg-[#00F0FF] rounded-xl flex items-center justify-center text-black shadow-[0_0_15px_#00F0FF]">
              <Cpu size={20} />
            </div>
          ) : (
            <div className="w-12 h-12 flex items-center justify-center text-[#8B4513]">
              <Anchor size={32} strokeWidth={1.5} />
            </div>
          )}
          <span className={`text-2xl font-display font-black tracking-tighter ${isFuturistic ? 'text-white' : 'text-[#2C1810] !font-serif uppercase'}`}>
            {isFuturistic ? (
              <>VR<span className="text-[#00F0FF]/40">BARBER</span></>
            ) : (
              <>The <span className="text-[#8B4513] italic">Legacy</span> Shop</>
            )}
          </span>
        </Link>

        {/* Navigation - Ornate for Classic, Docked for Futuristic */}
        <div className={`hidden lg:flex items-center space-x-2 ${
          isFuturistic 
            ? 'pearl-glass p-2 rounded-3xl' 
            : 'border-x-2 border-[#8B4513]/10 px-8 py-2'
        }`}>
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-6 py-3 text-[10px] uppercase tracking-[0.3em] font-black transition-all ${
                  isFuturistic 
                    ? isActive 
                      ? 'bg-white text-black rounded-2xl shadow-xl' 
                      : 'text-white/50 hover:text-white hover:bg-white/5 rounded-2xl'
                    : isActive
                      ? 'text-[#8B4513] border-b-2 border-[#8B4513]'
                      : 'text-gray-500 hover:text-[#8B4513] !font-serif lowercase italic !text-sm'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <Link 
            to="/contact" 
            className={`hidden md:flex items-center space-x-3 btn-protocol ${!isFuturistic && 'text-sm'}`}
          >
            {isFuturistic ? <Calendar size={14} /> : <Scissors size={18} />}
            <span>{isFuturistic ? 'Book Protocol' : 'Request Seat'}</span>
          </Link>
          <button 
            className={`lg:hidden p-4 ${isFuturistic ? 'pearl-glass text-[#00F0FF]' : 'text-[#8B4513]'}`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className={`fixed inset-0 z-[101] flex flex-col items-center justify-center space-y-12 ${
              isFuturistic ? 'pearl-glass backdrop-blur-3xl' : 'bg-[#FAF5F0]'
            }`}
          >
            <button className="absolute top-10 right-10 p-4" onClick={() => setIsOpen(false)}>
              <X size={48} className={isFuturistic ? 'text-white' : 'text-[#8B4513]'} />
            </button>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-4xl font-display font-black tracking-tighter ${
                  isFuturistic 
                    ? location.pathname === item.path ? 'text-[#00F0FF]' : 'text-white/40'
                    : location.pathname === item.path ? 'text-[#8B4513] underline' : 'text-gray-400 !font-serif italic'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;