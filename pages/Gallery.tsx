
import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { Camera, Frame, Award } from 'lucide-react';

const Gallery: React.FC = () => {
  const { theme } = useTheme();
  const isFuturistic = theme === 'futuristic';
  const [filter, setFilter] = useState('ALL');
  
  const categories = ['ALL', ...Array.from(new Set(GALLERY_ITEMS.map(i => i.category)))];

  const filtered = filter === 'ALL' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(i => i.category === filter);

  return (
    <div className={`min-h-screen pt-48 pb-20 px-8 transition-all duration-700 ${isFuturistic ? 'bg-[#020202]' : 'bg-[#F4EBE2]'}`}>
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-32 space-y-8">
          <div className={`flex items-center justify-center space-x-3 text-[10px] font-black tracking-[0.5em] uppercase ${isFuturistic ? 'text-[#00F0FF]' : 'text-[#8B4513]'}`}>
            {isFuturistic ? <Camera size={14} /> : <Award size={14} />}
            <span>{isFuturistic ? 'Visual Log Archive' : 'Portfolio of Excellence'}</span>
          </div>
          <h1 className={`text-6xl md:text-[8rem] font-black mb-12 uppercase leading-none tracking-tighter ${!isFuturistic && 'font-serif text-[#2C1810]'}`}>
            {isFuturistic ? <>THE <br /> <span className="text-white/10">ARCHIVE</span></> : <>GALLERY <br /> <span className="italic font-normal text-[#8B4513] opacity-40">OF PORTRAITS</span></>}
          </h1>
          {!isFuturistic && <div className="classic-hr max-w-sm mx-auto"></div>}
        </header>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-12 mb-20">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[10px] font-black tracking-[0.5em] uppercase transition-all relative pb-4 group ${
                isFuturistic 
                  ? filter === cat ? 'text-[#00F0FF]' : 'text-white/20 hover:text-white'
                  : filter === cat ? 'text-[#8B4513]' : 'text-gray-400 hover:text-[#5D4037] !font-serif italic text-sm tracking-normal'
              }`}
            >
              {cat}
              {filter === cat && (
                <motion.div 
                  layoutId="filter-underline"
                  className={`absolute bottom-0 left-0 right-0 h-0.5 ${isFuturistic ? 'bg-[#00F0FF]' : 'bg-[#8B4513]'}`}
                />
              )}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className={`group relative aspect-[4/5] overflow-hidden transition-all duration-700 ${
                  isFuturistic 
                    ? 'pearl-glass p-3 rounded-[2.5rem]' 
                    : 'bg-white border-[12px] border-[#2C1810] shadow-[15px_15px_40px_rgba(0,0,0,0.15)] ring-1 ring-[#8B4513] p-1'
                }`}
              >
                {!isFuturistic && (
                   <div className="absolute top-0 left-0 w-full h-full border-[1px] border-[#8B4513]/30 pointer-events-none z-10"></div>
                )}
                
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className={`w-full h-full object-cover transition-all duration-[1.5s] ${
                    isFuturistic 
                      ? 'rounded-[1.8rem] grayscale group-hover:grayscale-0 group-hover:scale-110' 
                      : 'sepia-[0.3] group-hover:sepia-0 group-hover:scale-105'
                  }`}
                />
                
                <div className={`absolute inset-0 flex flex-col justify-end p-10 transition-opacity duration-700 ${
                  isFuturistic 
                    ? 'bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100' 
                    : 'bg-white/95 opacity-0 group-hover:opacity-100 border-t-2 border-[#8B4513]'
                }`}>
                  <span className={`text-[10px] font-black tracking-[0.4em] mb-4 uppercase ${isFuturistic ? 'text-[#00F0FF]' : 'text-[#8B4513]'}`}>
                    {item.category}
                  </span>
                  <h4 className={`text-2xl font-black uppercase tracking-tighter ${isFuturistic ? 'text-white' : 'text-[#2C1810] font-serif'}`}>
                    {item.title}
                  </h4>
                  {isFuturistic && <div className="h-0.5 w-0 bg-[#00F0FF] mt-6 group-hover:w-full transition-all duration-700"></div>}
                  {!isFuturistic && <p className="mt-4 text-[10px] text-[#6D4C41] font-serif lowercase italic">Captured in our main studio</p>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;
