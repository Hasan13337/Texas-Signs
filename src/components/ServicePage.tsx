import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceData } from '../data/services';
import { 
  CheckCircle, 
  MapPin, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Clock, 
  Award, 
  ArrowLeft, 
  ArrowRight,
  ShieldAlert,
  Building,
  X,
  FileText,
  ShieldCheck
} from 'lucide-react';

interface ServicePageProps {
  data: ServiceData;
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}

export default function ServicePage({ data, onNavigate, onOpenQuote }: ServicePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);

  useEffect(() => {
    // Scroll to top immediately when service changes for realistic multi-page feel
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsSpecsOpen(false);
  }, [data.id]);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const getThemeStyle = () => {
    const id = data.id;
    if (id === 'vehicle-wraps') {
      return {
        '--theme-primary-300': '#fdb974',
        '--theme-primary-400': '#fb923c',
        '--theme-primary-500': '#f97316',
        '--theme-primary-600': '#ea580c',
        '--theme-primary-950': '#431407',
        '--theme-secondary-600': '#dc2626',
        '--theme-secondary-500': '#ef4444',
        '--theme-secondary-400': '#f87171',
        '--theme-secondary-300': '#fca5a5',
        '--theme-secondary-200': '#fecaca',
        '--theme-secondary-950': '#450a0a',
        '--glow-rgb': '234, 88, 12',
      };
    }
    if (id === 'monument-signs' || id === 'channel-letter-signs' || id === 'storefront-signs') {
      return {
        '--theme-primary-300': '#5eead4',
        '--theme-primary-400': '#2dd4bf',
        '--theme-primary-500': '#14b8a6',
        '--theme-primary-600': '#0d9488',
        '--theme-primary-950': '#115e59',
        '--theme-secondary-600': '#4f46e5',
        '--theme-secondary-500': '#6366f1',
        '--theme-secondary-400': '#818cf8',
        '--theme-secondary-300': '#a5b4fc',
        '--theme-secondary-200': '#c7d2fe',
        '--theme-secondary-950': '#1e1b4b',
        '--glow-rgb': '20, 184, 166',
      };
    }
    // Default to Indoor Lobby, Wayfinding, ADA (Purple/Indigo)
    return {
      '--theme-primary-300': '#d8b4fe',
      '--theme-primary-400': '#c084fc',
      '--theme-primary-500': '#a855f7',
      '--theme-primary-600': '#9333ea',
      '--theme-primary-950': '#3b0764',
      '--theme-secondary-600': '#4f46e5',
      '--theme-secondary-500': '#6366f1',
      '--theme-secondary-400': '#818cf8',
      '--theme-secondary-300': '#a5b4fc',
      '--theme-secondary-200': '#c7d2fe',
      '--theme-secondary-950': '#1e1b4b',
      '--glow-rgb': '168, 85, 247',
    };
  };

  return (
    <div 
      id={`page-service-${data.id}`} 
      className="relative min-h-screen text-white pt-24 pb-16 px-4 md:px-12 max-w-7xl mx-auto z-10 font-sans"
      style={getThemeStyle() as React.CSSProperties}
    >
      
      {/* Back button and breadcrumb */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          id="btn-service-back"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase bg-white/5 border border-white/10 hover:border-white/25 rounded-lg text-purple-300 hover:text-white transition-all duration-300"
        >
          <ArrowLeft size={12} />
          <span>Back to Home</span>
        </button>
        <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500">
          Services / {data.title}
        </span>
      </div>

      {/* Main Hero grid panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-mono tracking-widest uppercase rounded-full">
            <Sparkles size={10} className="animate-pulse" />
            <span>Top Rated signs in texas</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight leading-[1.0] text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-purple-400">
            {data.title}
          </h1>

          <p className="text-gray-300 text-lg sm:text-xl font-medium tracking-wide">
            {data.tagline}
          </p>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            {data.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              id={`service-btn-quote-${data.id}`}
              onClick={onOpenQuote}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold font-mono tracking-widest uppercase rounded-xl transition-all shadow-[0_4px_20px_rgba(147,51,234,0.3)] hover:scale-102 active:scale-98"
            >
              Get a Free Estimate
            </button>
            <button
              id="service-btn-contact"
              onClick={() => {
                const element = document.getElementById('contact-footer-hub');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                } else {
                  onNavigate('/#contact');
                }
              }}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white text-xs font-bold font-mono tracking-widest uppercase rounded-xl transition-all"
            >
              Contact Our Office
            </button>
          </div>
        </div>

        {/* Decluttered Design: Trigger for sliding glassmorphic specs panel */}
        <div className="flex justify-center items-center">
          <button
            onClick={() => setIsSpecsOpen(true)}
            className="group relative flex flex-col items-center justify-center p-8 sm:p-10 bg-[#111116]/80 backdrop-blur-md border border-white/10 hover:border-purple-500/30 rounded-2xl transition-all duration-500 overflow-hidden text-center w-full max-w-sm shadow-2xl h-72"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded text-[8px] font-mono tracking-widest text-purple-300">
              <span className="w-1 h-1 bg-purple-400 rounded-full animate-ping" />
              <span>INTERACTIVE SPECS</span>
            </div>
            
            <FileText size={36} className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white mb-2">Technical Specifications</h3>
            <p className="text-[11px] text-gray-400 leading-normal max-w-xs mb-4 font-sans">Click to drill down into modular alloys, wind loads, municipal city permit setbacks, and structural warranties.</p>
            
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-300 group-hover:text-white flex items-center gap-1.5 mt-auto">
              <span>INSPECT SCHEMATICS</span>
              <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      {/* SEO rich text paragraph details */}
      <div className="border-t border-white/5 pt-12 mb-16">
        <div className="max-w-4xl space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-4">
            Complete Architectural Integrity for Texas Businesses
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed whitespace-pre-line">
            {data.extendedContent}
          </p>
        </div>
      </div>

      {/* Features & Benefits details layout */}
      <div className="bg-[#121217]/50 border border-white/5 rounded-2xl p-6 sm:p-10 mb-16">
        <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-6">
          Why Choose Texas Signs Inc for Your Project?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.benefits.map((benefit, bIdx) => (
            <div key={bIdx} className="flex gap-4 p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/10 transition-colors">
              <div className="shrink-0 pt-0.5">
                <div className="p-1 px-1.5 bg-green-500/10 border border-green-500/35 rounded-md text-green-400 text-xs font-mono font-bold">
                  ✓
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-medium text-gray-200 tracking-wide">
                  {benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent portfolio / gallery projects */}
      <div className="mb-16">
        <div className="mb-8">
          <span className="text-[10px] font-bold tracking-[0.3em] text-purple-400 uppercase font-mono block mb-1">
            ✦ WORK HIGHLIGHTS
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">
            Recent {data.title} Projects
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.projects.map((proj, pIdx) => (
            <div key={pIdx} className="bg-[#111115] border border-white/5 p-6 rounded-xl hover:border-purple-500/20 transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[9px] font-mono hover:text-purple-400 text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin size={10} className="text-purple-400" />
                  {proj.location}
                </span>
                <h4 className="text-lg font-bold text-white tracking-wide">{proj.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{proj.desc}</p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-4 flex justify-between items-center text-[10px] text-gray-500 font-mono">
                <span>Client: {proj.client}</span>
                <span className="text-purple-300 flex items-center gap-1">Completed ★</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ toggles */}
      <div className="max-w-4xl border-t border-white/5 pt-12">
        <div className="mb-8">
          <span className="text-[10px] font-bold tracking-[0.3em] text-purple-400 uppercase font-mono block mb-1">
            ☞ FREQUENTLY ASKED QUESTIONS
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">
            Common Inquiries About {data.title}
          </h3>
        </div>

        <div className="space-y-4">
          {data.faqs.map((faq, fIdx) => {
            const isOpen = openFaq === fIdx;
            return (
              <div 
                key={fIdx} 
                className="bg-neutral-950/40 border border-white/5 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  id={`btn-faq-toggle-${fIdx}`}
                  onClick={() => toggleFaq(fIdx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm md:text-base font-bold text-white focus:outline-none"
                >
                  <span className="font-sans pr-4">{faq.q}</span>
                  {isOpen ? <ChevronUp size={16} className="text-purple-400 shrink-0" /> : <ChevronDown size={16} className="text-purple-400 shrink-0" />}
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-xs md:text-sm text-gray-400 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sliding Glassmorphic Drawer for specs */}
      <AnimatePresence>
        {isSpecsOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop with elegant blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSpecsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Sliding Drawer Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative z-10 w-full max-w-lg h-full bg-[#0c0c10]/95 backdrop-blur-2xl border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-[-10px_0_45px_rgba(0,0,0,0.9)] overflow-y-auto"
            >
              <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-purple-400 uppercase">
                      ENGINEERING COMPLIANCE
                    </span>
                    <h3 className="text-xl font-bold font-display text-white uppercase">
                      TECHNICAL SPECIFICATIONS
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsSpecsOpen(false)}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Specs sheets section */}
                <div className="space-y-6">
                  {/* Core Materials */}
                  <div className="space-y-2 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                    <span className="text-[10px] text-purple-400 font-bold font-mono block uppercase tracking-wider">
                      🛠 CORE MATERIALS & COMPOSITION
                    </span>
                    <ul className="space-y-2 list-none">
                      {data.specs.materials.map((m, mIdx) => (
                        <li key={mIdx} className="text-gray-300 text-xs flex items-start gap-2">
                          <CheckCircle size={12} className="text-purple-400 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Delivery & Warranty Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                      <span className="text-[10px] text-purple-400 font-bold font-mono block uppercase tracking-wider">
                        ⏱ DELIVERY TIMEFRAME
                      </span>
                      <p className="text-gray-200 text-xs font-medium">{data.specs.turnaround}</p>
                    </div>

                    <div className="space-y-1 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                      <span className="text-[10px] text-purple-400 font-bold font-mono block uppercase tracking-wider">
                        🛡 STRUCTURAL WARRANTY
                      </span>
                      <p className="text-gray-200 text-xs font-medium">{data.specs.warranty}</p>
                    </div>
                  </div>

                  {/* Municipal Compliance */}
                  <div className="space-y-2 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                    <span className="text-[10px] text-purple-400 font-bold font-mono block uppercase tracking-wider">
                      ⚖ MUNICIPAL CODE COMPLIANCE
                    </span>
                    <p className="text-gray-300 text-xs leading-relaxed flex items-start gap-2.5">
                      <Info size={14} className="text-purple-300 shrink-0 mt-0.5" />
                      <span>{data.specs.compliance}</span>
                    </p>
                  </div>
                </div>

                {/* Additional engineering trust badge */}
                <div className="bg-purple-950/10 border border-purple-500/10 p-4 rounded-xl flex gap-3 items-start">
                  <ShieldCheck size={18} className="text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold font-mono uppercase text-white tracking-wide">TEXAS ENGINEERING REGISTERED</h4>
                    <p className="text-[10px] text-gray-400 leading-normal mt-0.5">
                      Our manufacturing meets strict ASCE wind-load calculations and is compliant with Texas county standards.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom CTAs */}
              <div className="border-t border-white/10 pt-6 mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setIsSpecsOpen(false)}
                  className="w-full sm:w-1/3 py-3 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg border border-white/10 transition-all text-center"
                >
                  DISMISS
                </button>
                <button
                  onClick={() => {
                    setIsSpecsOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full sm:w-2/3 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg text-center flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  <span>REQUEST DRAWINGS</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
