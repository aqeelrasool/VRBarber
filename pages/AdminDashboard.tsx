
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Calendar, Users, Activity, Trash2, CheckCircle, Clock, 
  LogOut, Terminal, Lock, Monitor, Layers, RefreshCw, AlertCircle,
  Key, Book, PenTool, Award
} from 'lucide-react';
import { Booking } from '../types';
import { useTheme } from '../ThemeContext';

const AdminDashboard: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const isFuturistic = theme === 'futuristic';

  const loadBookings = useCallback(() => {
    setLoading(true);
    try {
      const data = localStorage.getItem('vr_bookings');
      if (data) {
        const parsed: Booking[] = JSON.parse(data);
        if (Array.isArray(parsed)) {
          setBookings(parsed);
        }
      } else {
        setBookings([]);
      }
    } catch (e) {
      console.error("Admin: Data corruption.", e);
      setBookings([]);
    } finally {
      setTimeout(() => setLoading(false), 800);
    }
  }, []);

  useEffect(() => {
    loadBookings();
    const interval = setInterval(() => {
      if (isAuthenticated) loadBookings();
    }, 30000);
    return () => clearInterval(interval);
  }, [isAuthenticated, loadBookings]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin2050') {
      setIsAuthenticated(true);
    } else {
      alert("UNAUTHORIZED ACCESS. INTRUSION ALERT LOGGED.");
    }
  };

  const purgeBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('vr_bookings', JSON.stringify(updated));
  };

  const confirmBooking = (id: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: 'CONFIRMED' as const } : b);
    setBookings(updated);
    localStorage.setItem('vr_bookings', JSON.stringify(updated));
  };

  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${isFuturistic ? 'bg-[#050505]' : 'bg-[#F4EBE2]'}`}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className={`w-full max-w-md p-12 text-center transition-all duration-700 ${
            isFuturistic 
              ? 'pearl-glass rounded-[3rem] border-white/10 shadow-[0_0_80px_rgba(0,240,255,0.05)]' 
              : 'bg-white border-[3px] border-[#5D4037] shadow-[20px_20px_0px_#5D403715] relative'
          }`}
        >
          {!isFuturistic && <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-[#8B4513]"></div>}
          {!isFuturistic && <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-[#8B4513]"></div>}
          
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 ${
            isFuturistic ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'bg-[#5D4037]/5 text-[#5D4037] border-2 border-[#5D4037]'
          }`}>
            {isFuturistic ? <Lock size={32} /> : <Key size={32} />}
          </div>

          <h2 className={`text-3xl font-display font-black mb-2 ${isFuturistic ? 'text-white' : 'text-[#2C1810]'}`}>
            {isFuturistic ? 'TERMINAL LOCK' : 'Proprietor Ledger'}
          </h2>
          <p className={`text-[10px] font-black tracking-widest uppercase mb-10 ${isFuturistic ? 'text-white/20' : 'text-[#8B4513]/40'}`}>
            {isFuturistic ? 'Neural Auth Required' : 'Authorization Credentials Required'}
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              placeholder={isFuturistic ? "ENCRYPTION_KEY" : "Ledger Access Code"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={`w-full p-6 rounded-2xl text-center font-black tracking-[0.5em] outline-none transition-all ${
                isFuturistic 
                  ? 'bg-white/5 border border-white/10 text-white focus:border-[#00F0FF]' 
                  : 'bg-[#FDFBF7] border-2 border-[#D2B48C] text-[#2C1810] focus:border-[#5D4037] rounded-none font-serif'
              }`}
            />
            <button className="btn-protocol w-full py-6 rounded-2xl text-[10px]">
              {isFuturistic ? 'INITIALIZE AUTH' : 'UNLOCK LEDGER'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-40 pb-20 px-8 transition-all duration-700 ${isFuturistic ? 'bg-[#0D0F12]' : 'bg-[#F4EBE2]'}`}>
      <div className="container mx-auto max-w-7xl">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-20">
          <div>
            <div className={`flex items-center space-x-3 font-black text-[10px] tracking-[0.4em] uppercase mb-4 ${isFuturistic ? 'text-[#00F0FF]' : 'text-[#8B4513]'}`}>
              {isFuturistic ? <Terminal size={14} /> : <PenTool size={14} />}
              <span>{isFuturistic ? 'Operational Node Control' : 'The Master’s Record'}</span>
            </div>
            <h1 className={`text-5xl font-display font-black uppercase tracking-tighter ${!isFuturistic && 'font-serif text-[#2C1810]'}`}>
              {isFuturistic ? <>ADMIN <br/><span className="opacity-10">CONTROL</span></> : <>ADMIN <br/><span className="text-[#8B4513] italic opacity-50">ARCHIVE</span></>}
            </h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-6">
            <div className={`pearl-glass p-4 flex items-center space-x-4 border-2 ${isFuturistic ? 'rounded-3xl border-[#00F0FF]/20' : 'rounded-none border-[#8B4513]'}`}>
              <div className="flex flex-col">
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Active Era</span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${!isFuturistic && 'text-[#8B4513]'}`}>{theme.toUpperCase()}</span>
              </div>
              <button 
                onClick={toggleTheme}
                title="Shift Brand Identity"
                className={`w-12 h-12 flex items-center justify-center transition-all shadow-lg ${isFuturistic ? 'bg-white text-black rounded-2xl' : 'bg-[#2C1810] text-white rounded-none'}`}
              >
                <Monitor size={20} />
              </button>
            </div>
            
            <button onClick={() => setIsAuthenticated(false)} className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors uppercase font-black text-[10px] tracking-widest">
              <LogOut size={16} />
              <span>{isFuturistic ? 'Terminate Session' : 'Close Ledger'}</span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {[
            { label: isFuturistic ? "Protocol Entries" : "Ledger Records", val: bookings.length, icon: Book, color: isFuturistic ? "text-white" : "text-[#2C1810]" },
            { label: isFuturistic ? "Pending Data" : "Pending Appointments", val: bookings.filter(b => b.status === 'PENDING').length, icon: Clock, color: isFuturistic ? "text-[#00F0FF]" : "text-[#8B4513]" },
            { label: isFuturistic ? "Confirmed Syncs" : "Secured Seats", val: bookings.filter(b => b.status === 'CONFIRMED').length, icon: Award, color: "text-green-500" },
            { label: isFuturistic ? "Node Health" : "Establishment Uptime", val: "LIVE", icon: Activity, color: "text-blue-500" }
          ].map((stat, i) => (
            <div key={i} className={`p-8 space-y-4 ${isFuturistic ? 'pearl-glass' : 'bg-white border-2 border-[#8B4513]'}`}>
              <stat.icon className="opacity-20" size={24} />
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500">{stat.label}</h4>
              <p className={`text-4xl font-black uppercase tracking-tighter ${stat.color} ${!isFuturistic && 'font-serif italic'}`}>{stat.val}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className={`text-[12px] font-black tracking-[0.6em] text-gray-500 uppercase ${!isFuturistic && 'font-serif italic tracking-widest'}`}>
              {isFuturistic ? 'Active Buffer Transmission' : 'Current Registry Entries'}
            </h3>
            <button 
              onClick={loadBookings} 
              className={`p-3 pearl-glass transition-all ${loading ? 'opacity-50' : ''}`}
              disabled={loading}
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
          
          <AnimatePresence mode="popLayout">
            {bookings.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className={`p-24 text-center border-dashed border-gray-400/20 ${isFuturistic ? 'pearl-glass rounded-[4rem]' : 'bg-[#FAF5F0] border-2 border-[#D2B48C]'}`}
              >
                <AlertCircle size={48} className="mx-auto mb-6 text-gray-400/30" />
                <p className="text-gray-500 font-black uppercase tracking-widest text-sm">The ledger is currently blank.</p>
              </motion.div>
            ) : (
              bookings.slice().reverse().map((b) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={b.id} 
                  className={`p-10 flex flex-col lg:flex-row justify-between items-start lg:items-center group transition-all gap-10 ${
                    isFuturistic 
                      ? 'pearl-glass rounded-[2.5rem] border-white/5' 
                      : 'bg-white border-2 border-[#8B4513] shadow-[10px_10px_0px_rgba(139,69,19,0.05)]'
                  }`}
                >
                  <div className="flex items-center space-x-8 w-full max-w-4xl">
                    <div className={`w-16 h-16 flex items-center justify-center shrink-0 ${
                      isFuturistic ? 'bg-[#00F0FF]/10 text-[#00F0FF] rounded-2xl' : 'border border-[#8B4513] text-[#8B4513]'
                    }`}>
                      <Users size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-2">
                        <h4 className={`text-2xl font-black ${!isFuturistic && 'font-serif text-[#2C1810]'}`}>{b.name}</h4>
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${b.status === 'CONFIRMED' ? 'bg-green-500 text-black' : 'bg-blue-500 text-white'}`}>
                          {b.status}
                        </span>
                      </div>
                      <p className={`text-[11px] font-black uppercase tracking-widest ${isFuturistic ? 'text-gray-500' : 'text-[#8B4513] font-serif italic lowercase'}`}>
                        {b.protocol} • {b.email} • {b.timestamp}
                      </p>
                      {b.message && (
                        <div className={`mt-4 p-4 ${isFuturistic ? 'bg-white/5 rounded-xl' : 'bg-[#FDFBF7] border-l-4 border-[#8B4513] italic'}`}>
                          <p className={`text-xs leading-relaxed ${isFuturistic ? 'text-gray-400' : 'text-[#6D4C41] font-serif'}`}>
                            "{b.message}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 w-full lg:w-auto shrink-0">
                    {b.status === 'PENDING' && (
                      <button 
                        onClick={() => confirmBooking(b.id)}
                        className={`flex-1 lg:flex-none p-5 text-green-500 transition-all ${isFuturistic ? 'bg-green-500/10 rounded-2xl hover:bg-green-500 hover:text-black' : 'border-2 border-green-500 hover:bg-green-500 hover:text-white'}`}
                      >
                        <CheckCircle size={24} className="mx-auto" />
                      </button>
                    )}
                    <button 
                      onClick={() => purgeBooking(b.id)}
                      className={`flex-1 lg:flex-none p-5 text-red-500 transition-all ${isFuturistic ? 'bg-red-500/10 rounded-2xl hover:bg-red-500 hover:text-white' : 'border-2 border-red-500 hover:bg-red-500 hover:text-white'}`}
                    >
                      <Trash2 size={24} className="mx-auto" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
