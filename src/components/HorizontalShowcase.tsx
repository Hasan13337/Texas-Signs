import React, { useRef, useState, useEffect } from 'react';
import { SignProject } from '../types';
import { MapPin, Layers, Sparkles, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

const FRISCO_PROJECTS: SignProject[] = [
  {
    id: 'proj-1',
    title: 'Precision Channel Letter Facade',
    client: 'Tariq’s Premium Bistro',
    location: 'Main Street, Historic Downtown Frisco, TX',
    type: 'Channel Letter',
    description: 'Dynamic halo-lit & front-lit aluminum channels. Tailored to match Historic Frisco District design guidelines, featuring dual neon illuminating color pipelines for premium luxury dining aesthetics.',
    benefits: ['100% Rust-proof structural aluminum', 'Advanced low-voltage waterproof IP67 LEDs', 'High-contrast neon halo backlight overlay'],
    specs: 'H: 3.5ft x W: 18.5ft | 3D Depth: 5 inches | Front: Deep Scarlet, Back: Warm Gold Glow'
  },
  {
    id: 'proj-2',
    title: 'The Star District Monolithic Cabinet',
    client: 'Frisco Sports Hub & Galleria',
    location: 'Warren Parkway, Frisco, TX (Near Ford Center)',
    type: 'Cabinet',
    description: 'An architectural structural box lightbox cabinet with deep routed push-through acrylic elements. Employs uniform luminous dispersion technology to withstand high North Texas summer heat waves.',
    benefits: ['Push-through 3/4” clear acrylic letter-blocks', 'Heavy-duty structural internal steel tube frame', 'Energy-efficient daylight LED ballast tubes'],
    specs: 'H: 6ft x W: 12ft | Aluminum finished in textured slate bronze duranodic powder coat'
  },
  {
    id: 'proj-3',
    title: 'Stonebriar Financial Center Reception Grid',
    client: 'Apex Capital Headquarters',
    location: 'Dallas Parkway, Frisco, TX (Stonebriar Office Corridor)',
    type: 'Interior LED',
    description: 'A luxurious interior reception logo combining pure CNC routed brushed brass panels and custom hand-bent neon LED tubes in the reception lounge. Perfect highlight for executive branding.',
    benefits: ['Direct laser-cut 1/4” solid C360 Brass plates', 'Concealed micro-stud floating wall spacers', 'Low-profile dimmable silicon neon wave tubes'],
    specs: 'H: 4ft x W: 8.5ft | Brushed finish with clear protective anti-fingerprint coating'
  },
  {
    id: 'proj-4',
    title: 'Parkwood Executive Center Monument Sign',
    client: 'Parkwood Medical Plaza',
    location: 'Parkwood Boulevard, Frisco, TX',
    type: 'Monument',
    description: 'Double-sided custom masonry sign with limestone cladding matching Texas local stone guidelines. Complete with integrated light bars and premium metal pan letters.',
    benefits: ['Texas local hand-carved limestone pillar base', 'Internal waterproof dusk-to-dawn photodiode sensors', 'Architectural bronze metal faceplates with dimensional stud mounts'],
    specs: 'H: 7.2ft x W: 10ft | Base width: 2.2ft | Dual 6000K high-intensity ground flood lights'
  },
  {
    id: 'proj-5',
    title: 'PGA Parkway Commercial Corridor Pylon',
    client: 'Fields North Retail Center',
    location: 'PGA Parkway, North Frisco, TX',
    type: 'Pylon',
    description: 'A 32-foot towering multi-tenant pylon sign visible from afar on PGA Parkway. Engineered to withstand 125mph Texas wind-load specifications, featuring interchangeable high-impact acrylic tenant panels.',
    benefits: ['Engineered for Texas Wind-Load safety certification', 'Easily interchangeable slide-in tenant sheets', 'Smart timer controls with digital clock integration'],
    specs: 'Overall Height: 32ft | Head Size: H: 14ft x W: 12ft | Foundation: 8ft deep reinforced concrete pier'
  }
];

export default function HorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeProjIndex, setActiveProjIndex] = useState(0);
  const [expandedSpecs, setExpandedSpecs] = useState<Record<string, boolean>>({});
  const [isLobeHovered, setIsLobeHovered] = useState<string | null>(null);
  const [translationRange, setTranslationRange] = useState('-60%');

  // Hook into vertical scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Handle responsive translation range
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setTranslationRange('-78%'); // Mobile needs to travel more because viewport is narrower
      } else if (window.innerWidth < 1024) {
        setTranslationRange('-66%');
      } else if (window.innerWidth < 1280) {
        setTranslationRange('-54%');
      } else {
        setTranslationRange('-46%'); // Large desktop needs to travel less
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Map scroll progress to horizontal movement
  const x = useTransform(scrollYProgress, [0, 1], ["0%", translationRange]);

  // Update active index based on scroll position
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      const step = 1 / FRISCO_PROJECTS.length;
      const index = Math.min(
        Math.floor((latest + step / 2) / step),
        FRISCO_PROJECTS.length - 1
      );
      setActiveProjIndex(index);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const toggleSpecs = (id: string) => {
    setExpandedSpecs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div 
      ref={containerRef}
      id="seo-horizontal-showcase" 
      className="relative w-full h-[140vh] bg-transparent"
    >
      {/* Sticky viewports container */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden w-full">
        
        {/* Subtle Horizontal Scroll Progress Indicator at the Top of Section */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/5 z-50 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 shadow-[0_0_8px_#a855f7]"
            style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
          />
        </div>

        {/* Section Header */}
        <div className="max-w-[1550px] mx-auto w-full px-4 md:px-12 lg:px-24 xl:px-32 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 mb-10 z-10">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-purple-400 uppercase block mb-1 font-mono">
              ★ LOCAL FABRICATION EXCELLENCE
            </span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display uppercase">
              Custom Signs in Frisco Portfolio
            </h2>
            <p className="text-gray-400 text-xs max-w-xl mt-2 font-sans leading-relaxed">
              Discover a showcase of our custom sign production for corporate storefronts across Texas. Handcrafted elements engineered for premium nighttime visibility and total compliance.
            </p>
          </div>

          {/* Counter Widget */}
          <div className="text-xs font-mono text-gray-400 bg-white/5 py-2 px-4 rounded-full border border-white/5 mt-4 md:mt-0 w-fit shrink-0">
            PROJECTS:{' '}
            <span className="text-purple-400 font-bold">{activeProjIndex + 1}</span>
            <span className="text-gray-600 mx-1">/</span>
            <span>{FRISCO_PROJECTS.length}</span>
          </div>
        </div>

        {/* Horizontal Track container */}
        <div className="w-full relative z-10 flex items-center">
          <motion.div
            style={{ x }}
            className="flex gap-6 md:gap-8 px-6 md:px-12 lg:px-24 xl:px-32 w-max transition-transform duration-100 ease-out"
          >
            {FRISCO_PROJECTS.map((proj, idx) => {
              const isActive = idx === activeProjIndex;
              const isLit = isLobeHovered === proj.id || isActive;

              return (
                <motion.div
                  key={proj.id}
                  id={`project-card-${proj.id}`}
                  className="w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] xl:w-[28vw] min-w-[290px] max-w-[480px] bg-[#111116]/90 backdrop-blur-md rounded-2xl p-5 md:p-6 flex flex-col justify-between relative overflow-hidden shrink-0 border border-white/5"
                  animate={{
                    scale: isActive ? 1.0 : 0.95,
                    borderColor: isActive ? 'rgba(168, 85, 247, 0.4)' : 'rgba(255, 255, 255, 0.05)',
                    boxShadow: isActive ? '0 15px 35px -10px rgba(168, 85, 247, 0.2)' : '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  transition={{
                    duration: 0.4,
                    ease: "easeOut"
                  }}
                  onMouseEnter={() => setIsLobeHovered(proj.id)}
                  onMouseLeave={() => setIsLobeHovered(null)}
                >
                  {/* Location Badge + Type Label */}
                  <div className="flex items-center justify-between font-mono text-[10px] text-gray-400 mb-4">
                    <div className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border transition-colors duration-300 ${
                      isActive ? 'text-purple-400 bg-purple-950/30 border-purple-500/20' : 'text-gray-400 bg-white/5 border-white/5'
                    }`}>
                      <MapPin size={10} className="shrink-0" />
                      <span className="tracking-wide uppercase font-bold text-[8px] sm:text-[9px]">{proj.location.split(',')[0]}</span>
                    </div>
                    <span className="uppercase font-bold text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/5 text-[9px]">
                      {proj.type}
                    </span>
                  </div>

                  {/* Blueprints Visualizer Box */}
                  <div className="h-44 bg-black/60 border border-white/5 rounded-xl flex flex-col items-center justify-center p-4 relative overflow-hidden mb-4 transition-colors">
                    <div className="absolute top-1.5 left-2 text-[8px] font-mono text-gray-500 font-bold tracking-wider uppercase">
                      ⚙ Texas Signs Inc BLUEPRINT v4.12
                    </div>

                    {proj.type === 'Channel Letter' && (
                      <div className="relative text-center">
                        <span
                          className={`text-xl md:text-2xl font-extrabold tracking-widest font-display transition-all duration-500 ${
                            isLit
                              ? 'text-red-500 [text-shadow:0_0_15px_#ef4444,0_0_30px_#f97316]'
                              : 'text-zinc-600 [text-shadow:0_0_2px_#3f3f46]'
                          }`}
                        >
                          BISTRO
                        </span>
                        <div className="text-[9px] font-mono tracking-[0.3em] text-white/40 mt-0.5 uppercase">DOWNTOWN FRISCO</div>
                      </div>
                    )}

                    {proj.type === 'Cabinet' && (
                      <div
                        className={`border-2 rounded px-4 py-2 flex flex-col items-center transition-all duration-500 ${
                          isLit
                            ? 'border-yellow-400 bg-yellow-400/5 shadow-[0_0_12px_rgba(250,204,21,0.15)]'
                            : 'border-zinc-700 bg-zinc-900/10'
                        }`}
                      >
                        <span
                          className={`text-sm md:text-base font-black font-sans tracking-tight transition-colors duration-500 ${
                            isLit ? 'text-yellow-400 [text-shadow:0_0_8px_#facc15]' : 'text-zinc-500'
                          }`}
                        >
                          SPORTS COMPLEX
                        </span>
                        <span className="text-[7px] text-gray-500 tracking-widest uppercase mt-0.5">Tenant Lightbox</span>
                      </div>
                    )}

                    {proj.type === 'Interior LED' && (
                      <div className="relative text-center select-none py-2 px-4 rounded-lg bg-[#0b0b0e] border border-white/5">
                        <span
                          className={`text-sm md:text-base font-bold font-mono uppercase tracking-[0.2em] transition-all duration-500 ${
                            isLit
                              ? 'text-cyan-400 [text-shadow:0_0_8px_#22d3ee,0_0_20px_#06b6d4]'
                              : 'text-zinc-700'
                          }`}
                        >
                          APEX CAPITAL
                        </span>
                        <div className={`h-0.5 w-12 mx-auto mt-1 transition-colors duration-500 ${isLit ? 'bg-yellow-500' : 'bg-zinc-700'}`} />
                      </div>
                    )}

                    {proj.type === 'Monument' && (
                      <div className="flex flex-col items-center scale-90">
                        <div className="w-24 h-1.5 bg-neutral-700 rounded-t-sm" />
                        <div className="w-20 h-14 bg-neutral-800 border-x-2 border-neutral-600 flex flex-col justify-center items-center p-1 shadow-inner">
                          <span
                            className={`text-[7px] font-bold text-center tracking-widest transition-all duration-500 ${
                              isLit ? 'text-green-400' : 'text-zinc-500'
                            }`}
                          >
                            PARKWOOD MEDICAL
                          </span>
                        </div>
                        <div className="w-28 h-3 bg-neutral-600 rounded-b-md border-t border-white/10" />
                      </div>
                    )}

                    {proj.type === 'Pylon' && (
                      <div className="flex flex-col items-center scale-75">
                        <div className="w-16 h-12 bg-neutral-800 border border-neutral-600 flex flex-col justify-around p-1 rounded">
                          <div
                            className={`h-1.5 w-full rounded-sm transition-colors duration-500 ${
                              isLit ? 'bg-cyan-500/50' : 'bg-neutral-700'
                            }`}
                          />
                          <div
                            className={`h-1.5 w-full rounded-sm transition-colors duration-500 ${
                              isLit ? 'bg-purple-500/50' : 'bg-neutral-700'
                            }`}
                          />
                        </div>
                        <div className="w-1 h-12 bg-neutral-500" />
                        <div className="w-10 h-2 bg-neutral-600 rounded-full" />
                      </div>
                    )}

                    <div className="absolute bottom-1.5 right-2 flex items-center gap-1 font-mono text-[8px] text-gray-500">
                      <Sparkles size={8} className={`text-purple-400 ${isActive ? 'animate-spin' : ''}`} />
                      <span>{isActive ? 'Ignited' : 'Hover to Ignite'}</span>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="mb-4">
                    <span className="text-[9px] text-purple-400 font-mono tracking-widest uppercase block mb-0.5 font-semibold">
                      {proj.client}
                    </span>
                    <h3 className="text-base md:text-lg font-bold tracking-tight text-white mb-1.5 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                      {proj.description}
                    </p>
                  </div>

                  {/* Benefits checklist */}
                  <div className="space-y-1 pb-3 mb-3 border-b border-white/5">
                    {proj.benefits.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-1.5 text-[10px] text-gray-300 font-sans">
                        <Layers size={8} className="text-purple-400 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* Specs dropdown reveal */}
                  <div className="mt-auto pt-2">
                    <button
                      id={`btn-toggle-specs-${proj.id}`}
                      onClick={() => toggleSpecs(proj.id)}
                      className="flex items-center justify-between w-full py-1.5 px-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-lg text-[9px] font-mono font-bold tracking-wider text-purple-300 transition-all uppercase cursor-pointer"
                    >
                      <span>{expandedSpecs[proj.id] ? 'Hide Details' : 'View Manufacturing Specs'}</span>
                      <ChevronDown
                        size={10}
                        className={`transform transition-transform duration-300 ${expandedSpecs[proj.id] ? 'rotate-180' : ''}`}
                      />
                    </button>
                    
                    <AnimatePresence>
                      {expandedSpecs[proj.id] && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: 'auto', opacity: 1, marginTop: 6 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.2, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="bg-[#0c0c10]/95 backdrop-blur-md border border-white/10 rounded-lg p-2.5 text-[9px] font-mono text-gray-400 space-y-1 leading-normal shadow-inner">
                            <div className="flex justify-between border-b border-white/5 pb-1">
                              <span className="text-gray-500 uppercase">Dimensions:</span>
                              <span className="text-white font-medium text-right">{proj.specs.split('|')[0]?.trim()}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-1">
                              <span className="text-gray-500 uppercase">Mounting/Shell:</span>
                              <span className="text-white font-medium text-right">{proj.specs.split('|')[1]?.trim() || 'Custom Fit'}</span>
                            </div>
                            {proj.specs.split('|')[2] && (
                              <div className="flex justify-between">
                                <span className="text-gray-500 uppercase">Illumination:</span>
                                <span className="text-white font-medium text-right">{proj.specs.split('|')[2]?.trim()}</span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Glowing vertical side-border lines */}
                  <div className={`absolute top-0 right-0 h-full w-[2px] bg-gradient-to-b from-purple-500/40 via-indigo-500/10 to-transparent transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Info footer */}
        <div className="max-w-7xl mx-auto w-full px-4 md:px-12 lg:px-24 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
          <div className="text-[10px] font-mono text-gray-500 leading-relaxed text-center sm:text-left">
            ☞ <strong className="text-gray-400">Permitting Guarantee:</strong> Complete municipal code reviews for Frisco & all Texas cities in-house.
          </div>
          <div className="text-[10px] font-mono text-purple-400/80 animate-pulse hidden md:block">
            Scroll down to progress through the gallery ⤓
          </div>
        </div>

      </div>
    </div>
  );
}
