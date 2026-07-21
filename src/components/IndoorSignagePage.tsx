import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ChevronRight, 
  CheckCircle, 
  ShieldCheck, 
  Layers, 
  ArrowUpRight, 
  Search, 
  Phone, 
  Mail,
  X 
} from 'lucide-react';

interface IndoorSignagePageProps {
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}

interface SubcategoryItem {
  name: string;
  desc: string;
  features: string[];
}

export default function IndoorSignagePage({ onNavigate, onOpenQuote }: IndoorSignagePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<SubcategoryItem | null>(null);

  // Auto-organized group of all 15 requested indoor subcategories
  const subcategories: SubcategoryItem[] = [
    {
      name: "ADA Signs",
      desc: "Guaranteed regulatory compliance with raised characters, Grade 2 Braille dots, and high-contrast color choices custom fabricated for local Texas building audits.",
      features: ["Grade 2 Photopolymer Braille Domes", "Exact 1/32\" raised lettering profiles", "Matt finish prevents high-glare reflections"]
    },
    {
      name: "Coronavirus Signage",
      desc: "High clarity sanitation guidelines, social spacing line markers, and caution panels to keep offices compliant with health rules.",
      features: ["Vibrant alert coloring and decals", "Anti-tear premium vinyl film face", "Easy mounting for plasterboard or glass"]
    },
    {
      name: "Door Signs",
      desc: "Custom corporate conference, private meeting, and executive office door identifiers using slide-out sliders to highlight room state.",
      features: ["Anodized metal housing frames", "Interchangeable acrylic slider plates", "Polished look fits any executive layout"]
    },
    {
      name: "Floor Signs",
      desc: "Anti-slip, heavy duty graphic stencils applied to high-traffic showroom paths or terminal points indicating checkout queues.",
      features: ["Heavy duty textured anti-slick grip", "Ultra-hold polymer adhesive base", "Passes OSHA interior compliance rules"]
    },
    {
      name: "Foamcore Signs",
      desc: "Economical, lightweight display panels mounted on rigid foam backboards. Highly suited for retail easel presentations.",
      features: ["Super light double-sided core sheet", "Dazzling photorealistic ink print", "Fits standard portable floor easels"]
    },
    {
      name: "Informational Signs",
      desc: "General lobby guidelines, elevator rules, facility mapping vectors, and structural advisory boards configured for clear legibility.",
      features: ["Ultra legible thin sans-serif text", "Brushed metal frame borders", "Sleek portrait structural profiles"]
    },
    {
      name: "Lobby Signs",
      desc: "The visual anchor of your corporate lounge. Combines polished metallic emblems, deep acrylic structures, and warm rear LED halo glows.",
      features: ["Thick 10mm routed acrylic overlays", "Genuine brushed metal finish face options", "Hidden rear spacer studs cast solid shadows"]
    },
    {
      name: "Menu Boards",
      desc: "Vibrant custom magnetic or LED backlit menu boards customized for fast-casual food venues, bars, and bistros.",
      features: ["Fitted high-output glowing panels", "Interchangeable letter slots", "Spillproof and wipe-friendly surfaces"]
    },
    {
      name: "Office Signs",
      desc: "Comprehensive suite identification, department overhead suspended signs, and modern partition stencils for campuses.",
      features: ["Consistent corporate branding standard", "Double side overhead suspended wires", "Premium matte textures prevent glare"]
    },
    {
      name: "Room ID Signs",
      desc: "Permanent office identifiers containing Braille numbers, customized names, and sliding personnel name tag slips.",
      features: ["Meets high accessibility guidelines", "Acrylic window for DIY text sheet insert", "Heavy industrial tape for non-invasive mount"]
    },
    {
      name: "Safety Signs",
      desc: "Industrial exit markings, high voltage area labels, hazardous chemical caution codes, and evacuation directions.",
      features: ["Highly reflective warning decals", "Durable under aggressive scrub washing", "Certified OSHA formatting compliance"]
    },
    {
      name: "Wall Graphics",
      desc: "Contour-cut wall quotes, corporate values vinyl letters, and geometric decor decals matching company brand guides.",
      features: ["Sanded wall adherence primers", "Infinite custom layout choices", "Simple peel and replace system"]
    },
    {
      name: "Wall Murals",
      desc: "Exquisite commercial large format wallpaper landscapes printed in seamless patterns for conference backdrops.",
      features: ["Tear-proof smooth canvas fabric texture", "Scentless aqueous inks are safe indoor", "Custom tailored to any surface height"]
    },
    {
      name: "Wall Signs",
      desc: "Rigid interior signage plates mounted flush on drywall beds to display company values or licensing.",
      features: ["Clean framed edges", "Direct-to-metal UV cured prints", "Concealed mounting hook pins"]
    },
    {
      name: "Wayfinding Signs",
      desc: "Elegant tenant directories and elevator column signs mapped to streamline pedestrian tracking in medical and office towers.",
      features: ["Modular name rows are easy to replace", "High contrast modern navigation icons", "Sleek directory pylons"]
    }
  ];

  const filteredItems = subcategories.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="min-h-screen py-24 px-4 md:px-12 lg:px-24 bg-transparent"
      style={{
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
      } as React.CSSProperties}
    >
      
      {/* Back button and breadcrumb */}
      <div className="max-w-[1550px] mx-auto mb-8 flex items-center gap-3 text-xs font-mono tracking-widest text-gray-400">
        <button 
          onClick={() => onNavigate('/')} 
          className="flex items-center gap-2 text-purple-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Home</span>
        </button>
        <ChevronRight size={12} className="text-gray-600" />
        <span className="text-white font-bold">Services</span>
        <ChevronRight size={12} className="text-gray-600" />
        <span className="text-gray-300">Indoor Signage</span>
      </div>

      {/* Hero Header Section */}
      <div className="max-w-[1550px] mx-auto border-b border-white/10 pb-12 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-purple-400 uppercase block mb-3 font-mono">
              ★ PREMIUM INTERIOR SOLUTIONS & BRANDING
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white font-display uppercase leading-tight">
              Indoor Signage <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-indigo-500 glow-text">
                Solutions
              </span>
            </h1>
          </div>
          <div>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-sans max-w-xl">
              Elevate your corporate space, align with strict ADA directives, and convert standard office units into visually striking landmarks. We manufacture custom interior branding under total quality assurance right here in Texas.
            </p>
          </div>
        </div>
      </div>

      {/* QOL Search Filter Column */}
      <div className="max-w-[1550px] mx-auto mb-12 bg-[#121217]/60 border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">SITEMAP AUTO-ORGANIZED DATABASE</span>
          <h3 className="text-lg font-bold text-white mt-1">Indoor Signage Subcategories ({subcategories.length})</h3>
        </div>
        <div className="relative w-full md:w-80 search-input shadow-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search indoor solutions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-white/10 hover:border-white/20 focus:border-purple-500 text-xs text-white rounded-xl py-3 pl-9 pr-4 outline-none font-mono tracking-wider transition-all"
          />
        </div>
      </div>

      {/* Subcategories Grid */}
      <div className="max-w-[1550px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div 
              key={item.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-[#111116]/90 border border-white/10 p-6 rounded-2xl flex flex-col justify-between group hover:border-purple-500/40 transition-all shadow-[0_4px_24px_rgba(0,0,0,0.25)] h-full relative"
              whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(var(--glow-rgb),0.12)" }}
            >
              <div className="space-y-4">
                <span className="p-1 px-2.5 bg-purple-950/40 border border-purple-500/20 text-purple-400 rounded-lg font-bold font-mono text-[10px] block w-fit">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>
                <h2 className="text-lg font-bold tracking-tight text-white font-display">{item.name}</h2>
                <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 flex gap-2 w-full pt-4 border-t border-white/5 justify-between">
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="py-2.5 px-3 bg-white/5 hover:bg-neutral-800 text-[10px] text-gray-300 hover:text-white font-mono font-bold tracking-wider rounded-lg transition-all"
                >
                  SPEC SHEET
                </button>
                <a 
                  href="mailto:rep@example.com"
                  className="py-2.5 px-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-mono text-[10px] font-bold tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer decoration-none"
                >
                  <span>SPEAK TO A REP</span>
                  <Mail size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Subcategory Detail Drawer */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop with elegant blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Sliding Drawer Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative z-10 w-full max-w-md h-full bg-[#0c0c10]/95 backdrop-blur-2xl border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-[-10px_0_45px_rgba(0,0,0,0.9)] overflow-y-auto"
            >
              <div className="space-y-6 text-left">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-purple-400 uppercase">
                      INDOOR SIGNAGE SPEC SHEET
                    </span>
                    <h2 className="text-xl font-bold font-display text-white uppercase">{selectedItem.name}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase font-bold block">DESCRIPTION</span>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                    {selectedItem.desc}
                  </p>
                </div>

                {/* Specs sheets section */}
                <div className="space-y-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                  <span className="text-[11px] font-mono text-purple-400 uppercase font-bold block">COMPLIANT STRENGTH FEATURES:</span>
                  <ul className="space-y-2 text-xs text-gray-300 font-mono">
                    {selectedItem.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-purple-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Additional metadata */}
                <div className="flex items-center justify-between border-t border-white/5 pt-5 text-xs text-gray-400 font-mono">
                  <span>SYSTEM RATED: <strong>Indoor Shield</strong></span>
                  <span className="text-purple-300">★ Code-compliant</span>
                </div>
              </div>

              {/* Bottom buttons */}
              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6 mt-8">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="col-span-1 py-3.5 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg border border-white/10 transition-all text-center"
                >
                  CLOSE
                </button>
                <a
                  href="mailto:rep@example.com"
                  className="col-span-2 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg text-center flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer decoration-none"
                >
                  <span>SPEAK TO A REP</span>
                  <Mail size={11} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Trust standards */}
      <div className="max-w-[1550px] mx-auto flex flex-col md:flex-row gap-8 items-center justify-between border-t border-white/10 pt-12">
        <div className="flex gap-4">
          <div className="p-3 bg-purple-950/20 border border-purple-500/15 text-purple-400 rounded-2xl h-fit shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div>
            <span className="text-xs font-mono font-extrabold uppercase text-white block">TEXAS SIGNS INC. IN-HOUSE STANDARD</span>
            <p className="text-[11px] text-gray-400 mt-1 max-w-xl font-sans leading-normal">
              Every interior signage component we deploy is crafted right here in Texas with architectural precision. Includes dedicated material finishes to repel high touch grease, dust collection, and structural fading.
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenQuote}
          className="glow-btn inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md active:scale-95 shrink-0"
        >
          <span>Get Interior Quote Estimate</span>
          <ArrowUpRight size={14} />
        </button>
      </div>

    </div>
  );
}
