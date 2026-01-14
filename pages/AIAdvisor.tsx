import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, Scan, Loader2, RefreshCw, ArrowLeft, Download, 
  Maximize2, X, Activity, Box, RotateCw, Eye, Scissors
} from 'lucide-react';
import { analyzeFaceAndSuggestStyles, editImageWithStyle, CameraAngle } from '../services/geminiService';
import { AIAnalysisResult } from '../types';
import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

interface AngleImages {
  FRONT: string;
  SIDE: string;
  BACK: string;
}

interface StyleResult extends AIAnalysisResult {
  visualizedImages: AngleImages[];
}

const AIAdvisor: React.FC = () => {
  const { theme } = useTheme();
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStage, setProcessStage] = useState<string>('');
  const [result, setResult] = useState<StyleResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeStyle, setActiveStyle] = useState<number>(0);
  const [activeAngle, setActiveAngle] = useState<CameraAngle>('FRONT');
  const [showTheater, setShowTheater] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isFuturistic = theme === 'futuristic';

  const handleAnalyze = async () => {
    if (!image) return;
    setIsProcessing(true);
    setProcessStage('Calibrating Neural Net...');
    setError(null);

    try {
      const analysis = await analyzeFaceAndSuggestStyles(image);
      
      const visualizedResults = await Promise.all(
        analysis.suggestions.map(async (s) => {
          setProcessStage(`Generating 3D Visualization: ${s.name}...`);
          const [front, side, back] = await Promise.all([
            editImageWithStyle(image, s.name, s.description, 'FRONT'),
            editImageWithStyle(image, s.name, s.description, 'SIDE'),
            editImageWithStyle(image, s.name, s.description, 'BACK')
          ]);
          return { FRONT: front, SIDE: side, BACK: back };
        })
      );

      setResult({ ...analysis, visualizedImages: visualizedResults });
    } catch (err: any) {
      setError("Biometric scan interrupted. Please stabilize your image feed.");
    } finally {
      setIsProcessing(false);
      setProcessStage('');
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
    setActiveStyle(0);
    setActiveAngle('FRONT');
  };

  return (
    <div className={`min-h-screen pt-40 pb-20 px-6 transition-colors duration-700 ${isFuturistic ? 'bg-[#0D0F12]' : 'bg-[#FDFBF7]'}`}>
      <div className="container mx-auto max-w-7xl relative z-10">
        <header className="mb-24 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className={`inline-flex items-center space-x-3 px-6 py-2.5 pearl-glass rounded-full text-[10px] font-black tracking-[0.5em] uppercase mb-8`}
            style={{ color: 'var(--accent)' }}
          >
            {isFuturistic ? <Activity size={14} className="animate-pulse" /> : <Scissors size={14} />}
            <span>{isFuturistic ? 'NEURAL IDENTITY v5.2' : 'TRADITIONAL STYLE ADVISOR'}</span>
          </motion.div>
          <h1 className={`text-6xl md:text-[8rem] font-display font-black leading-[0.8] tracking-tighter mb-6 ${!isFuturistic && 'font-serif text-[#2D2926]'}`}>
            {isFuturistic ? <>STYLE <br /> <span className="opacity-10">ENGINE</span></> : <>VIRTUAL <br /> <span className="opacity-40 italic">CONSULTANT</span></>}
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              layout
              className={`relative aspect-[3/4] pearl-glass rounded-[3rem] overflow-hidden group flex flex-col items-center justify-center border-2 transition-all duration-500 ${
                image ? 'border-white/10' : 'border-dashed border-gray-400 cursor-pointer'
              }`}
              onClick={() => !image && fileInputRef.current?.click()}
            >
              {image ? (
                <div className="relative w-full h-full">
                  <img src={image} alt="Original" className="w-full h-full object-cover grayscale opacity-40" />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-3xl flex flex-col items-center justify-center p-12 text-center">
                      <Loader2 className="w-12 h-12 animate-spin mb-8" style={{ color: 'var(--accent)' }} />
                      <p className="text-white font-black tracking-widest uppercase text-[10px]">{processStage}</p>
                    </div>
                  )}
                  {!isProcessing && !result && (
                    <button onClick={reset} className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                      <RefreshCw size={32} className="text-white" />
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-center p-12 space-y-6">
                  <div className="w-20 h-20 pearl-glass rounded-3xl flex items-center justify-center mx-auto text-gray-400">
                    <Upload size={32} />
                  </div>
                  <p className="text-[10px] font-black tracking-widest uppercase text-gray-500">Provide Biological Sample</p>
                </div>
              )}
              <input type="file" hidden ref={fileInputRef} onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const r = new FileReader();
                  r.onloadend = () => setImage(r.result as string);
                  r.readAsDataURL(f);
                }
              }} />
            </motion.div>

            {image && !isProcessing && !result && (
              <button onClick={handleAnalyze} className="btn-protocol w-full py-8 text-xs">Execute Transformation</button>
            )}
            
            {result && (
              <button onClick={reset} className="w-full py-4 text-[10px] font-black tracking-widest uppercase flex items-center justify-center space-x-2 opacity-50 hover:opacity-100 transition-opacity">
                <RefreshCw size={14} />
                <span>Reset Consultation</span>
              </button>
            )}
          </div>

          {/* Results Column */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div key="res" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-12">
                  
                  {/* Main Preview Container */}
                  <div className="relative pearl-glass rounded-[3rem] overflow-hidden group shadow-2xl bg-black">
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={`${activeStyle}-${activeAngle}`}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        src={result.visualizedImages[activeStyle][activeAngle]} 
                        className="w-full h-full object-cover min-h-[600px] grayscale-0" 
                        alt="Style Result" 
                      />
                    </AnimatePresence>

                    {/* 3D Angle Toggles */}
                    <div className="absolute top-8 left-8 flex flex-col space-y-4">
                      {(['FRONT', 'SIDE', 'BACK'] as CameraAngle[]).map((angle) => (
                        <button 
                          key={angle}
                          onClick={() => setActiveAngle(angle)}
                          className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-[8px] font-black tracking-widest transition-all ${
                            activeAngle === angle 
                            ? 'bg-white text-black shadow-xl scale-110 border-2' 
                            : 'pearl-glass text-gray-400 hover:text-white bg-black/40 backdrop-blur-md'
                          }`}
                          style={{ borderColor: activeAngle === angle ? 'var(--accent)' : 'transparent' }}
                        >
                          {angle === 'FRONT' ? <Eye size={16} /> : <RotateCw size={14} />}
                          <span className="mt-1">{angle}</span>
                        </button>
                      ))}
                    </div>
                    
                    {/* Information Panel (Now styled to be professional) */}
                    <div className="absolute bottom-8 right-8 left-8 md:left-auto md:w-96">
                      <motion.div className="pearl-glass p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden bg-black/70 backdrop-blur-2xl border-white/10">
                        <div className="absolute top-0 left-0 w-1.5 h-full" style={{ backgroundColor: 'var(--accent)' }}></div>
                        <div className="flex items-center justify-between mb-4">
                           <span className="text-[9px] font-black tracking-widest uppercase flex items-center" style={{ color: 'var(--accent)' }}>
                            <Box size={10} className="mr-2" /> DATA OUTPUT
                           </span>
                           <span className="text-[10px] font-black text-white/30 uppercase">ID: OPTION_0{activeStyle + 1}</span>
                        </div>
                        <h3 className={`text-3xl font-black text-white mb-2 ${!isFuturistic && 'font-serif'}`}>
                          {result.suggestions[activeStyle].name}
                        </h3>
                        <p className="text-slate-300 text-[11px] font-medium leading-relaxed uppercase tracking-widest mb-6">
                          {result.suggestions[activeStyle].description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-black text-white">{result.suggestions[activeStyle].matchScore}% CONGRUENCE</span>
                          <Link to="/contact" className="px-6 py-3 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-cyan-400 transition-colors">Book</Link>
                        </div>
                      </motion.div>
                    </div>

                    <button onClick={() => setShowTheater(true)} className="absolute top-8 right-8 p-5 pearl-glass rounded-2xl text-white hover:bg-white hover:text-black transition-all bg-black/20">
                      <Maximize2 size={24} />
                    </button>
                  </div>

                  {/* Horizontal Style Selector */}
                  <div className="grid grid-cols-3 gap-8">
                    {result.suggestions.map((s, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => { setActiveStyle(idx); setActiveAngle('FRONT'); }}
                        className={`relative p-8 pearl-glass rounded-[2rem] text-left transition-all group ${
                          activeStyle === idx ? 'border-2 scale-105' : 'opacity-40 hover:opacity-80'
                        }`}
                        style={{ borderColor: activeStyle === idx ? 'var(--accent)' : 'transparent' }}
                      >
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">DESIGN 0{idx+1}</p>
                        <h4 className={`text-lg font-black uppercase tracking-tighter mb-4 ${!isFuturistic && 'font-serif'}`}>{s.name}</h4>
                        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                           <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${s.matchScore}%` }}
                              className="h-full bg-white" 
                            />
                        </div>
                      </button>
                    ))}
                  </div>

                </motion.div>
              ) : (
                <div className="h-full min-h-[600px] pearl-glass rounded-[4rem] flex flex-col items-center justify-center text-center p-20 border-dashed border-gray-400/20">
                  <Scan size={80} className="text-gray-400/30 mb-10" />
                  <p className="text-gray-400 font-display text-sm tracking-widest uppercase">Awaiting Biological Signal Input</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;