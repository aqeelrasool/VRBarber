import React from 'react';
import { SERVICES } from '../constants';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const Services: React.FC = () => {
  const { theme } = useTheme();
  const isFuturistic = theme === 'futuristic';

  return (
    <div className={`min-h-screen pt-48 pb-20 px-8 transition-all duration-700 ${isFuturistic ? 'bg-[#0F1115]' : 'bg-[#FAF5F0]'}`}>
      <div className="container mx-auto max-w-7xl">
        <header className="max-w-4xl mb-32 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`font-black tracking-[0.6em] text-[10px] uppercase ${isFuturistic ? 'text-[#00D1FF]' : 'text-gray-400'}`}
          >
            {isFuturistic ? 'Operation Catalog' : 'The Art of the Artisan'}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`text-6xl md:text-[10rem] font-black mb-12 uppercase leading-[0.8] tracking-tighter ${isFuturistic ? 'text-white' : 'text-[#2C1810] font-serif'}`}
          >
            {isFuturistic ? (
              <>AVAILABLE <br /> <span className="opacity-10">SERVICES</span></>
            ) : (
              <>CRAFT <br /> <span className="italic font-normal text-[#8B4513]">LEDGER</span></>
            )}
          </motion.h1>
          {!isFuturistic && <div className="classic-hr !m-0 !mb-8"></div>}
          <p className={`text-2xl font-medium max-w-2xl leading-relaxed uppercase tracking-widest ${isFuturistic ? 'text-slate-400' : 'text-[#6D4C41] font-serif lowercase italic'}`}>
            {isFuturistic 
              ? 'Calibrated architectural protocols for your physical signature.' 
              : 'Time-honored grooming rituals delivered with the steady hand of a master.'}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {SERVICES.map((s, idx) => {
            const Icon = (LucideIcons as any)[s.icon] || LucideIcons.Activity;
            return (
              <motion.div 
                key={s.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`group p-12 flex flex-col justify-between min-h-[450px] transition-all duration-500 ${
                  isFuturistic 
                    ? 'pearl-glass rounded-[3rem] hover:shadow-[0_0_50px_rgba(0,240,255,0.15)]' 
                    : 'bg-white border-2 border-[#8B4513] shadow-[20px_20px_0px_#8B451315] hover:shadow-none translate-x-0 hover:translate-x-2'
                }`}
              >
                <div className="space-y-12">
                  <div className="flex justify-between items-start">
                    <div className={`w-20 h-20 flex items-center justify-center transition-all duration-500 ${
                      isFuturistic 
                        ? 'pearl-glass rounded-2xl text-[#00D1FF] group-hover:bg-[#00D1FF] group-hover:text-black shadow-glow' 
                        : 'border border-[#8B4513] text-[#8B4513]'
                    }`}>
                      <Icon className="w-9 h-9" />
                    </div>
                    <span className={`font-black tracking-tighter text-4xl ${isFuturistic ? 'text-white' : 'text-[#2C1810] font-serif italic'}`}>
                      {s.price}
                    </span>
                  </div>
                  
                  <div className="space-y-6">
                    <h3 className={`text-4xl font-black tracking-tighter uppercase leading-none ${isFuturistic ? 'text-white' : 'text-[#8B4513] font-serif'}`}>
                      {isFuturistic ? s.title : s.title.toLowerCase().replace('-', ' ')}
                    </h3>
                    <p className={`font-bold leading-relaxed uppercase tracking-[0.2em] text-[12px] ${isFuturistic ? 'text-slate-500' : 'text-gray-600 font-serif lowercase'}`}>
                      {s.description}
                    </p>
                  </div>
                </div>

                <div className="pt-12 flex items-center justify-between">
                   <button className="btn-protocol">
                    {isFuturistic ? 'Deploy' : 'Request Service'}
                  </button>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.4em] ${isFuturistic ? 'text-white/10' : 'text-gray-300 font-serif italic'}`}>
                    {isFuturistic ? `NODE_${idx+1}` : `EST. 1902`}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;