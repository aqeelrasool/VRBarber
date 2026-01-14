
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Calendar, ShieldCheck, CheckCircle2, PenTool, Globe, Anchor } from 'lucide-react';
import { Booking } from '../types';
import { useTheme } from '../ThemeContext';

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const isFuturistic = theme === 'futuristic';
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    protocol: 'Standard Trim',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      protocol: formData.protocol,
      message: formData.message,
      timestamp: new Date().toLocaleString(),
      status: 'PENDING'
    };
    const existing = JSON.parse(localStorage.getItem('vr_bookings') || '[]');
    localStorage.setItem('vr_bookings', JSON.stringify([...existing, newBooking]));
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: '', email: '', protocol: 'Standard Trim', message: '' });
  };

  return (
    <div className={`min-h-screen pt-48 pb-20 px-6 transition-all duration-700 ${isFuturistic ? 'bg-[#050505]' : 'bg-[#F4EBE2]'}`}>
      <div className="container mx-auto max-w-7xl relative">
        {isFuturistic && <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00F0FF]/5 blur-[150px] -z-10 rounded-full"></div>}
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-5 space-y-16">
            <header className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`inline-flex items-center space-x-3 px-6 py-2 rounded-full text-[10px] font-black tracking-0.4em uppercase ${isFuturistic ? 'pearl-glass text-[#00F0FF]' : 'border-2 border-[#8B4513] text-[#8B4513]'}`}
              >
                {isFuturistic ? <Calendar size={14} /> : <PenTool size={14} />}
                <span>{isFuturistic ? 'Protocol Enrollment' : 'Request for Consultation'}</span>
              </motion.div>
              <h1 className={`text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] ${!isFuturistic && 'font-serif text-[#2C1810]'}`}>
                {isFuturistic ? <>SCHEDULE <br /> <span className="text-white/10">SESSION</span></> : <>SECURE <br /> <span className="italic font-normal text-[#8B4513] opacity-40">YOUR SEAT</span></>}
              </h1>
              {!isFuturistic && <div className="classic-hr !m-0"></div>}
              <p className={`text-xl font-medium leading-relaxed max-w-lg uppercase tracking-wider ${isFuturistic ? 'text-gray-400' : 'text-[#6D4C41] font-serif lowercase italic'}`}>
                {isFuturistic 
                  ? 'Initiate your transformation protocol. Secure your slot in the Neo-Tokyo grid.'
                  : 'We invite you to join our heritage through a private appointment at our historic node.'}
              </p>
            </header>

            <div className="space-y-10">
              {[
                { icon: MapPin, label: isFuturistic ? "Neural Node" : "Physical Node", val: "DISTRICT 9, NEO-TOKYO HUB" },
                { icon: Phone, label: "Comm Channel", val: "+81 (050) 999 42XX" },
                { icon: Mail, label: "Data Feed", val: "ESTABLISHMENT@LEGACY.CYBER" }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-8 group">
                  <div className={`w-16 h-16 flex items-center justify-center transition-all duration-500 ${
                    isFuturistic 
                      ? 'pearl-glass rounded-2xl text-[#00F0FF] group-hover:bg-[#00F0FF] group-hover:text-black group-hover:scale-110' 
                      : 'border-2 border-[#8B4513] text-[#8B4513] group-hover:bg-[#8B4513] group-hover:text-white'
                  }`}>
                    <item.icon size={24} />
                  </div>
                  <div className="space-y-1">
                    <p className={`text-[10px] font-black tracking-[0.4em] uppercase ${isFuturistic ? 'text-white/30' : 'text-gray-400 font-serif'}`}>{item.label}</p>
                    <p className={`text-lg font-black uppercase tracking-tighter ${isFuturistic ? 'text-white' : 'text-[#2C1810] font-serif tracking-normal'}`}>{item.val}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={`p-8 flex items-center space-x-6 ${isFuturistic ? 'pearl-glass rounded-[2rem] border-white/10' : 'border-2 border-[#8B4513] bg-white'}`}>
              {isFuturistic ? <ShieldCheck className="text-[#00F0FF]" size={32} /> : <Anchor className="text-[#8B4513]" size={32} />}
              <p className={`text-[10px] font-bold uppercase tracking-widest leading-relaxed ${isFuturistic ? 'text-gray-500' : 'text-[#6D4C41] font-serif italic'}`}>
                {isFuturistic ? <>All transmissions encrypted via <br/> <span className="text-white">QUANTUM-LEDGER v4.2</span></> : <>All correspondence handled with <br/> <span className="text-[#2C1810]">MASTER DISCRETION</span></>}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-12 md:p-16 relative overflow-hidden transition-all duration-700 ${
                isFuturistic 
                  ? 'pearl-glass rounded-[3rem] border-white/10 shadow-2xl' 
                  : 'bg-white border-[3px] border-[#2C1810] shadow-[20px_20px_0px_#5D403710]'
              }`}
            >
              {!isFuturistic && <div className="absolute top-0 right-0 p-8 opacity-10"><PenTool size={100} /></div>}
              
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col items-center justify-center py-20 text-center space-y-8"
                  >
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center text-black ${isFuturistic ? 'bg-[#00F0FF] shadow-[0_0_50px_#00F0FF40]' : 'bg-[#8B4513] text-white'}`}>
                      <CheckCircle2 size={48} />
                    </div>
                    <div>
                      <h3 className={`text-3xl font-display font-black mb-2 ${isFuturistic ? 'text-white' : 'text-[#2C1810]'}`}>
                        {isFuturistic ? 'TRANSMISSION RECEIVED' : 'Correspondence Noted'}
                      </h3>
                      <p className={`text-sm font-bold uppercase tracking-widest ${isFuturistic ? 'text-slate-400' : 'text-[#6D4C41] font-serif italic'}`}>
                        {isFuturistic ? 'Synchronizing with Node 01...' : 'Awaiting manual ledger entry.'}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form className="space-y-10 relative z-10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className={`text-[10px] font-black tracking-[0.5em] uppercase ml-2 ${isFuturistic ? 'text-white/30' : 'text-[#8B4513]'}`}>
                          {isFuturistic ? 'Identity Signature' : 'Full Name & Title'}
                        </label>
                        <input 
                          type="text" required value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          placeholder={isFuturistic ? "Enter Full Identity" : "Mr. John Doe"}
                          className={`w-full p-6 outline-none transition-all ${
                            isFuturistic 
                              ? 'bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-white/10 focus:border-[#00F0FF]' 
                              : 'bg-[#FAF5F0] border-2 border-[#D2B48C] text-[#2C1810] rounded-none font-serif placeholder-[#8B4513]/30'
                          }`}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className={`text-[10px] font-black tracking-[0.5em] uppercase ml-2 ${isFuturistic ? 'text-white/30' : 'text-[#8B4513]'}`}>
                          {isFuturistic ? 'Neural Link' : 'Return Address / Email'}
                        </label>
                        <input 
                          type="email" required value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          placeholder="MAIL@DOMAIN.CYBER"
                          className={`w-full p-6 outline-none transition-all ${
                            isFuturistic 
                              ? 'bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-white/10 focus:border-[#00F0FF]' 
                              : 'bg-[#FAF5F0] border-2 border-[#D2B48C] text-[#2C1810] rounded-none font-serif placeholder-[#8B4513]/30'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className={`text-[10px] font-black tracking-[0.5em] uppercase ml-2 ${isFuturistic ? 'text-white/30' : 'text-[#8B4513]'}`}>
                        {isFuturistic ? 'Protocol Selection' : 'Requested Ritual'}
                      </label>
                      <select 
                        value={formData.protocol}
                        onChange={e => setFormData({...formData, protocol: e.target.value})}
                        className={`w-full p-6 outline-none transition-all appearance-none cursor-pointer ${
                          isFuturistic 
                            ? 'bg-white/[0.03] border border-white/10 rounded-2xl text-white focus:border-[#00F0FF]' 
                            : 'bg-[#FAF5F0] border-2 border-[#D2B48C] text-[#2C1810] rounded-none font-serif'
                        }`}
                      >
                        <option className={isFuturistic ? "bg-black" : ""}>Holographic Mapping</option>
                        <option className={isFuturistic ? "bg-black" : ""}>Nanotech Treatment</option>
                        <option className={isFuturistic ? "bg-black" : ""}>The Royal Legacy Shave</option>
                        <option className={isFuturistic ? "bg-black" : ""}>Classic Scissor Work</option>
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label className={`text-[10px] font-black tracking-[0.5em] uppercase ml-2 ${isFuturistic ? 'text-white/30' : 'text-[#8B4513]'}`}>
                        {isFuturistic ? 'Transmission Message' : 'Special Requirements'}
                      </label>
                      <textarea 
                        rows={5} value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                        placeholder={isFuturistic ? "Specify requirements..." : "Regarding hair texture and preferred tools..."}
                        className={`w-full p-6 outline-none transition-all resize-none ${
                          isFuturistic 
                            ? 'bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-white/10 focus:border-[#00F0FF]' 
                            : 'bg-[#FAF5F0] border-2 border-[#D2B48C] text-[#2C1810] rounded-none font-serif'
                        }`}
                      />
                    </div>

                    <button className="btn-protocol w-full py-8 flex items-center justify-center space-x-4">
                      <span>{isFuturistic ? 'Send Transmission' : 'Send Inquiry'}</span>
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
