import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-48 pb-20 px-8 bg-[#0A0A0B]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-blue-600/10 blur-[100px] -z-10"></div>
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden bento-card p-3">
               <img 
                src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&q=80&w=1000" 
                alt="Architecture Laboratory" 
                className="w-full h-full object-cover rounded-[2.5rem] grayscale"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 p-10 bento-glass frosted-glass rounded-[2rem] border-white/10 hidden md:block">
              <span className="text-4xl font-black tracking-tighter block mb-2">2045</span>
              <span className="text-[10px] uppercase tracking-[0.4em] font-black text-blue-500">Established Node 01</span>
            </div>
          </motion.div>
          
          <div className="space-y-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter"
            >
              GENESIS OF <br />
              <span className="text-blue-500">AESTHETICS</span>
            </motion.h1>
            <div className="space-y-8 text-gray-400 text-lg font-light leading-relaxed uppercase tracking-wider">
              <p>
                VR Barber emerged from the intersection of architectural engineering and biological design in Neo-Tokyo's District 9.
              </p>
              <p className="text-gray-600">
                Traditional grooming reached its limit as cybernetic integration became the standard. We realized that hair is not just biology—it is part of the user interface of the self.
              </p>
              <p>
                Our mission is simple: to calibrate identity through the lens of precision spatial computing.
              </p>
            </div>
            <div className="pt-10">
              <Link to="/contact" className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-blue-600 hover:text-white transition-all">
                Establish Protocol
              </Link>
            </div>
          </div>
        </div>

        {/* System Roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { year: '2045', title: 'SYSTEM INIT', desc: 'First holographic station in Tokyo.' },
            { year: '2047', title: 'NEURAL SYNC', desc: 'Face geometry analysis v1.0.' },
            { year: '2049', title: 'GLOBAL GRID', desc: 'Expansion to orbital colonies.' },
            { year: '2050', title: 'VIRTUAL RITUAL', desc: 'Fully autonomous identity shaping.' }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bento-card space-y-6 group"
            >
              <span className="text-blue-600 font-black text-3xl tracking-tighter group-hover:text-white transition-colors">{item.year}</span>
              <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-white/40">{item.title}</h4>
              <p className="text-gray-500 text-xs font-medium tracking-widest leading-loose uppercase">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;