import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, Scan, Calendar, ShieldCheck, Zap, Layers, Scissors, Anchor } from 'lucide-react';
import { useTheme } from '../ThemeContext';

const Home: React.FC = () => {
  const { theme } = useTheme();
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  const heroScale = useTransform(smoothProgress, [0, 0.2], [1, 1.05]);
  const heroY = useTransform(smoothProgress, [0, 0.2], [0, -50]);

  const isFuturistic = theme === 'futuristic';

  return (
    <div ref={targetRef} className={`relative overflow-hidden min-h-screen ${isFuturistic ? 'bg-[#0F1115]' : 'bg-[#FDFBF7]'}`}>
      
      {/* Dynamic Backgrounds */}
      {isFuturistic ? (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[10%] left-[-10%] w-[70%] h-[70%] bg-[#00D1FF]/10 blur-[180px] rounded-full"></div>
          <div className="absolute bottom-[0%] right-[-10%] w-[60%] h-[60%] bg-white/5 blur-[150px] rounded-full"></div>
        </div>
      ) : (
        <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>
          <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-[#8B4513]/5 blur-[200px] rounded-full"></div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 z-10">
        <motion.div 
          style={{ scale: heroScale, y: heroY }}
          className="text-center max-w-7xl"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`inline-flex items-center space-x-3 px-6 py-2.5 rounded-full text-[10px] font-black tracking-[0.5em] uppercase mb-12 ${
              isFuturistic ? 'pearl-glass text-[#00D1FF]' : 'border-2 border-[#8B4513]/20 text-[#8B4513]'
            }`}
          >
            {isFuturistic ? <Zap size={14} className="animate-pulse" /> : <Scissors size={14} />}
            <span>{isFuturistic ? 'Identity Synthesis Engine 5.0' : 'Master Barbers Since 1902'}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`text-6xl md:text-[10rem] font-black leading-[0.8] tracking-tighter mb-16 ${
              isFuturistic ? 'text-white' : 'text-[#2D2926] font-serif'
            }`}
          >
            {isFuturistic ? (
              <>DESIGNING <br /> <span className="opacity-10">THE FUTURE</span></>
            ) : (
              <>CLASSIC <br /> <span className="italic font-normal opacity-40">TRADITION</span></>
            )}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col lg:flex-row items-center justify-center gap-10"
          >
            <p className={`text-xl font-medium max-w-lg text-center lg:text-left leading-relaxed uppercase tracking-wider ${
              isFuturistic ? 'text-slate-400' : 'text-[#5D544D] font-serif'
            }`}>
              {isFuturistic 
                ? 'We translate biological data into architectural aesthetics. Elevate your physical interface today.' 
                : 'Experience the refined art of grooming in our mahogany-clad sanctuary of timeless style.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/advisor" className="btn-protocol px-12 py-6 flex items-center group">
                {isFuturistic ? 'Neural Scan' : 'Personal Consultation'}
                <ArrowUpRight className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <Link 
                to="/services" 
                className={`px-12 py-6 uppercase tracking-[0.4em] text-xs rounded-2xl border transition-all ${
                  isFuturistic 
                  ? 'border-white/10 text-white hover:bg-white/5' 
                  : 'border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white'
                }`}
                style={{ borderRadius: 'var(--radius)' }}
              >
                {isFuturistic ? 'View Protocol' : 'Explore Ledger'}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Feature Showcase */}
      <section className="relative py-40 px-6 z-10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Main Card */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              className={`lg:col-span-7 pearl-glass p-12 md:p-20 relative overflow-hidden group min-h-[600px] flex flex-col justify-end`}
            >
              <img 
                src={isFuturistic 
                  ? "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1200"
                  : "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200"
                } 
                alt="Studio" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale transition-all duration-1000 group-hover:opacity-40 group-hover:scale-105"
              />
              <div className="relative z-10 space-y-6">
                <div className={`w-16 h-1 mb-10 ${isFuturistic ? 'bg-[#00D1FF]' : 'bg-[#8B4513]'}`}></div>
                <h3 className={`text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none ${isFuturistic ? 'text-white' : 'text-[#2D2926] font-serif'}`}>
                  {isFuturistic ? <>Subatomic <br/>Precision</> : <>Master <br/>Craftsmanship</>}
                </h3>
                <p className={`max-w-md font-bold uppercase tracking-widest text-sm leading-loose ${isFuturistic ? 'text-slate-400' : 'text-[#5D544D]'}`}>
                  {isFuturistic 
                    ? 'Our laser-guidance systems calibrate grooming at a nanoscale, ensuring a finish that traditional blades cannot achieve.'
                    : 'Time-honored techniques passed through generations, utilizing only the finest steel and artisanal grooming tinctures.'}
                </p>
              </div>
            </motion.div>

            {/* Right Side Cards */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                className="pearl-glass p-12 space-y-8"
              >
                <div className={`w-16 h-16 pearl-glass rounded-2xl flex items-center justify-center ${isFuturistic ? 'text-[#00D1FF]' : 'text-[#8B4513]'}`}>
                  {isFuturistic ? <Layers size={32} /> : <Anchor size={32} />}
                </div>
                <div>
                  <h4 className={`text-2xl font-black uppercase tracking-tighter mb-4 ${!isFuturistic && 'font-serif'}`}>
                    {isFuturistic ? 'Volumetric Mapping' : 'Signature Shave'}
                  </h4>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-loose">
                    {isFuturistic 
                      ? 'Every follicle is tracked in 3D space for an architecture that moves with you.'
                      : 'Hot towels, straight razors, and our signature badger-hair application process.'}
                  </p>
                </div>
              </motion.div>

              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                className="pearl-glass p-12 space-y-8 flex-1"
              >
                <div className={`w-16 h-16 pearl-glass rounded-2xl flex items-center justify-center ${isFuturistic ? 'text-[#00D1FF]' : 'text-[#8B4513]'}`}>
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <h4 className={`text-2xl font-black uppercase tracking-tighter mb-4 ${!isFuturistic && 'font-serif'}`}>
                    {isFuturistic ? 'Bio-Safe Network' : 'Gentleman’s Trust'}
                  </h4>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-loose">
                    {isFuturistic 
                      ? '100% sterile environment with integrated air-purification and bio-feedback sensors.'
                      : 'A sanctuary where discretion and quality meet to provide the ultimate grooming ritual.'}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="relative py-40 px-6 z-10">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="pearl-glass p-12 md:p-24 shadow-2xl relative overflow-hidden group">
            <h2 className={`text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-10 ${!isFuturistic && 'font-serif'}`}>
              {isFuturistic ? <>Ready to <br/> <span className="text-[#00D1FF]">Synch?</span></> : <>Claim Your <br/> <span className="text-[#8B4513]">Legacy</span></>}
            </h2>
            <Link to="/contact" className="btn-protocol inline-flex items-center space-x-4">
              <Calendar size={20} />
              <span className="text-xs font-black uppercase tracking-[0.4em]">
                {isFuturistic ? 'Initialize Slot' : 'Secure Appointment'}
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className={`py-40 text-center opacity-[0.03] select-none ${!isFuturistic && 'text-[#8B4513] font-serif'}`}>
        <h2 className="text-[20rem] font-black leading-none">{isFuturistic ? 'V-R-B' : '1902'}</h2>
      </div>
    </div>
  );
};

export default Home;