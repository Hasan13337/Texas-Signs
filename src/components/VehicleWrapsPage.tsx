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
  SlidersHorizontal,
  Mail,
  X
} from 'lucide-react';

interface VehicleWrapsPageProps {
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}

interface SubcategoryItem {
  name: string;
  desc: string;
  features: string[];
  duration: string;
}

export default function VehicleWrapsPage({ onNavigate, onOpenQuote }: VehicleWrapsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<SubcategoryItem | null>(null);

  // Group of all 12 requested vehicle wrap subcategories with highly useful content
  const subcategories: SubcategoryItem[] = [
    {
      name: "Car Wraps",
      desc: "Premium full-cover or partial wraps on passenger sedans and coupes using high-gloss 3M 2080 films for seamless branding.",
      features: ["3M Certified Installation", "Zero paint-damage guarantee", "UV-defending laminate"],
      duration: "2-3 Days"
    },
    {
      name: "Van Wraps",
      desc: "Tailored transit, cargo, and panel van wraps maximizing side and rear panel branding real estate for mobile services.",
      features: ["Template alignment accuracy", "Contour-cut door outlines", "Rear window perforated vinyl"],
      duration: "3 Days"
    },
    {
      name: "Truck Wraps",
      desc: "Heavy-duty commercial food trucks, utility service beds, and pickup trucks featuring rugged edge seals for Texas highway wind loads.",
      features: ["Abrasion-resistant coatings", "Reflective safety outline option", "Tailgate graphic integration"],
      duration: "3-4 Days"
    },
    {
      name: "Fleet Wraps",
      desc: "Consistent, scalable graphic deployment across hundreds of regional vehicles to boost corporate visibility in DFW.",
      features: ["Bulk fleet pricing sets", "Unified color matching", "Fast scheduling rotation"],
      duration: "Variable (Fast Turnaround)"
    },
    {
      name: "Bus Wraps",
      desc: "Full-scale transit bus layouts with maximum visual reach across city loops, requiring high-strength cast-vinyl sheets.",
      features: ["Large-format seamless wraps", "Perforated window wraps (60/40)", "Strict transit code alignment"],
      duration: "4-5 Days"
    },
    {
      name: "Trailer Wraps",
      desc: "Turn blank cargo containers and hauling rigs into outstanding billboards parked near major thoroughfares or active job sites.",
      features: ["Rivet-matching casting vinyl", "Dual-side logo plates", "Rear roll-up door overlay"],
      duration: "3-4 Days"
    },
    {
      name: "Boat Wraps",
      desc: "Saltwater and sunproof marine grade wraps specifically sealed for hulls, jet skis, and recreational yachts.",
      features: ["Hydrophobic edge-sealer", "High-exposure UV varnish", "Scratch-resistant shield"],
      duration: "3-4 Days"
    },
    {
      name: "Vehicle Decals",
      desc: "Individual contour-cut company logos, social handles, and high-impact custom emblems positioned for maximum balance.",
      features: ["Vibrant die-cut colors", "Weather-tight adhesive tracks", "Budget-friendly option"],
      duration: "1 Day"
    },
    {
      name: "Vehicle Graphics",
      desc: "Custom stripes, abstract corporate patterns, and partial decal configurations that coordinate with original vehicle paint.",
      features: ["Sleek accent stripes", "Spot advertising graphics", "Easy to update or substitute"],
      duration: "1-2 Days"
    },
    {
      name: "Vehicle Lettering",
      desc: "Mandatory DOT regulation codes, telephone listings, and service lines in high legibility cut vinyl fonts.",
      features: ["Reflective night-view options", "Pre-spaced application sheet", "Meets highway compliance rules"],
      duration: "1 Day"
    },
    {
      name: "Vehicle Magnets",
      desc: "Non-permanent, high-hold magnetic signs for personal vehicles used part-time for commercial business.",
      features: ["Heavy-duty 30mil thickness", "Anti-scratch backing layers", "Easily removable in seconds"],
      duration: "1 Day"
    },
    {
      name: "Vehicle Window Film",
      desc: "Perforated one-way vision film designed for driver safety, heat reduction, and continuous commercial display.",
      features: ["60/40 vinyl perforation ratios", "Interior visibility preservation", "Shatter-reduction properties"],
      duration: "1-2 Days"
    }
  ];

  // Filtering subcategories
  const filteredItems = subcategories.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="min-h-screen py-24 px-4 md:px-12 lg:px-24 bg-transparent"
      style={{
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
        <span className="text-gray-300">Vehicle Wraps</span>
      </div>

      {/* Hero Header Section */}
      <div className="max-w-[1550px] mx-auto border-b border-white/10 pb-12 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-purple-400 uppercase block mb-3 font-mono">
              ★ MOBILE BILLBOARDS & FLEET GRAPHICS
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white font-display uppercase leading-tight">
              Vehicle Wraps <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-orange-300 to-red-500 glow-text">
                & Fleet Systems
              </span>
            </h1>
          </div>
          <div>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-sans max-w-xl">
              Turn your company fleet into heavy-yield marketing generators. We design, print, and rig premium cast vinyl wraps under strict dust-free environments for lasting Texas durability.
            </p>
          </div>
        </div>
      </div>

      {/* QOL Search and Interactive Explorer */}
      <div className="max-w-[1550px] mx-auto mb-12 bg-[#121217]/60 border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">INTERACTIVE CATEGORY DISCOVERY</span>
          <h3 className="text-lg font-bold text-white mt-1">Vehicle Wrap Subcategories ({subcategories.length})</h3>
        </div>
        <div className="relative w-full md:w-80 search-input shadow-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search wrapping solutions..."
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
              className="bg-[#111116]/90 border border-white/10 p-6 rounded-2xl flex flex-col justify-between group hover:border-purple-500/40 transition-all shadow-[0_4px_24px_rgba(0,0,0,0.25)] h-full relative overflow-hidden"
              whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(var(--glow-rgb),0.12)" }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="p-1 px-2.5 bg-purple-950/40 border border-purple-500/20 text-purple-400 rounded-lg font-bold font-mono text-[10px] block w-fit">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-mono text-gray-500 font-bold uppercase">{item.duration} installation</span>
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide font-display">{item.name}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 flex gap-2 w-full pt-4 border-t border-white/5 justify-between">
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="py-2.5 px-3 bg-white/5 hover:bg-neutral-800 text-[10px] text-gray-300 hover:text-white font-mono font-bold tracking-wider rounded-lg transition-all"
                >
                  DETAILS
                </button>
                <a 
                  href="tel:2146236635"
                  className="py-2.5 px-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-[10px] font-bold tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer decoration-none"
                >
                  <span>CALL TO BOOK</span>
                  <ArrowUpRight size={10} />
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
                      VEHICLE WRAP SPEC SHEET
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
                  <span className="text-[11px] font-mono text-purple-400 uppercase font-bold block">ENGINEERING ADVANTAGES:</span>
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
                  <span>EST. WORK TIME: <strong>{selectedItem.duration}</strong></span>
                  <span className="text-purple-300">★ Commercial Rated</span>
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

      {/* Additional Subproducts details */}
      <div className="max-w-[1550px] mx-auto mb-16 bg-[#111116]/50 border border-white/5 p-8 sm:p-10 rounded-2xl">
        <h3 className="text-base font-mono font-bold uppercase tracking-wider text-purple-400 mb-6 flex items-center gap-2">
          <Layers size={16} />
          <span>Rest of Our Custom Mobile Signage & Wrap Sitemap:</span>
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm mb-6 max-w-4xl leading-relaxed">
          Beyond general vehicle panels, our fleet installation division builds auxiliary promotional components designed for continuous roadside exposure. Engineered using prime cast stocks and sealed weatherproof adhesives:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-gray-300">
          <div className="flex gap-3 bg-black/30 border border-white/5 p-4 rounded-xl items-start">
            <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-1">Heavy Cargo Fleet Priming</strong>
              <span className="text-[11px] text-gray-400">Complete fleet formatting containing logo alignments, custom side banners, and DOT numbers.</span>
            </div>
          </div>
          <div className="flex gap-3 bg-black/30 border border-white/5 p-4 rounded-xl items-start">
            <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-1">Tailgate Branding Plates</strong>
              <span className="text-[11px] text-gray-400">High-intensity rear graphics configured specifically for drivers stuck in DFW highway traffic.</span>
            </div>
          </div>
          <div className="flex gap-3 bg-black/30 border border-white/5 p-4 rounded-xl items-start">
            <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-1">UV-Blocking Clear Bra Protections</strong>
              <span className="text-[11px] text-gray-400">Invisible shields applied over printed areas to protect from gravel, flying dust, and bugs.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust standards */}
      <div className="max-w-[1550px] mx-auto flex flex-col md:flex-row gap-8 items-center justify-between border-t border-white/10 pt-12">
        <div className="flex gap-4">
          <div className="p-3 bg-purple-950/20 border border-purple-500/15 text-purple-400 rounded-2xl h-fit shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div>
            <span className="text-xs font-mono font-extrabold uppercase text-white block">TEXAS SIGNS INC. IN-HOUSE GARAGE CERTIFICATE</span>
            <p className="text-[11px] text-gray-400 mt-1 max-w-xl font-sans leading-normal">
              Every vehicle wrap we deploy is printed on 3M Cast vinyl and laminated with deep UV-blocking shields. Spliced and styled in climate-controlled garages to prevent lifting edges or bubbling years down the line.
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenQuote}
          className="glow-btn inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md active:scale-95 shrink-0"
        >
          <span>Get Mobile Wrap Estimate</span>
          <ArrowUpRight size={14} />
        </button>
      </div>

    </div>
  );
}
