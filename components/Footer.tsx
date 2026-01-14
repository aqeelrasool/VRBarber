import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Twitter, Instagram, Linkedin, Activity, Globe, MapPin, Radio } from 'lucide-react';
// Added missing motion import from framer-motion to resolve the error on line 74
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#080A0C] pt-32 pb-12 px-8 border-t border-white/5 overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-white/20 h-full"></div>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-7xl relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 mb-24">
          
          {/* Identity */}
          <div className="lg:col-span-2 space-y-10">
            <Link to="/" className="flex items-center space-x-4 group w-fit">
              <div className="w-12 h-12 pearl-glass rounded-2xl flex items-center justify-center text-[#00F0FF] group-hover:bg-[#00F0FF] group-hover:text-black transition-all">
                <Shield size={24} />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter uppercase text-white">VR<span className="opacity-20">BARBER</span></span>
            </Link>
            <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-sm uppercase tracking-widest">
              High-congruence biological styling protocols for the modern architecture of self.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 pearl-glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/30 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          {/* Navigation */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.5em] text-[#00F0FF] uppercase">Core Protocols</h4>
            <ul className="space-y-5 text-slate-500 text-[11px] font-black uppercase tracking-widest">
              <li><Link to="/" className="hover:text-white transition-colors">Surface Root</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Genesis Log</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Operational Catalog</Link></li>
              <li><Link to="/advisor" className="hover:text-white transition-colors">Neural Advisor</Link></li>
            </ul>
          </div>

          {/* Contact / Location */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.5em] text-[#00F0FF] uppercase">Network Node</h4>
            <ul className="space-y-5 text-slate-500 text-[11px] font-black uppercase tracking-widest">
              <li className="flex items-center space-x-3"><MapPin size={14} /> <span>NEO-TOKYO / HUB 09</span></li>
              <li className="flex items-center space-x-3"><Radio size={14} /> <span>COMM@VRBARBER.NET</span></li>
              <li className="flex items-center space-x-3"><Globe size={14} /> <span>SECURE.VRBARBER.CYBER</span></li>
            </ul>
          </div>

          {/* System Status (Futuristic detail) */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.5em] text-[#00F0FF] uppercase">System Status</h4>
            <div className="pearl-glass p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black text-white/30 tracking-widest uppercase">UPTIME</span>
                <span className="text-[9px] font-black text-green-400 tracking-widest uppercase">99.998%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black text-white/30 tracking-widest uppercase">NODES</span>
                <span className="text-[9px] font-black text-white tracking-widest uppercase">24 ACTIVE</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} className="h-full w-1/2 bg-[#00F0FF]"></motion.div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sub-footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5">
          <p className="text-white/10 text-[9px] font-black tracking-[0.4em] uppercase">
            © 2050 VR BARBER SOLUTIONS / ALL RIGHTS RESERVED / QUANTUM ENCRYPTED
          </p>
          <div className="flex items-center space-x-8 text-white/10 text-[9px] font-black tracking-[0.4em] uppercase mt-4 md:mt-0">
             <div className="flex items-center space-x-2"><Activity size={10} /> <span>LATENCY: 4MS</span></div>
             <span>VERSION: 5.4.2</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;