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
  X,
  Compass
} from 'lucide-react';

interface CustomSignsPageProps {
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}

interface SubcategoryItem {
  name: string;
  desc: string;
  group: 'Bespoke Signs' | 'Trade Show & Promo' | 'Custom Wraps & Window';
  features: string[];
}

export default function CustomSignsPage({ onNavigate, onOpenQuote }: CustomSignsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<'all' | 'Bespoke Signs' | 'Trade Show & Promo' | 'Custom Wraps & Window'>('all');
  const [selectedItem, setSelectedItem] = useState<SubcategoryItem | null>(null);

  // Group of all 29 custom sign categories requested by the user
  const subcategories: SubcategoryItem[] = [
    {
      name: "Acrylic Signs",
      desc: "Architectural frosted or polished plexiglass panels featuring metallic standoff spacers and custom laser-engraved backing logos.",
      group: "Bespoke Signs",
      features: ["Premium Plexiglas base", "Flame-polished edges", "Stainless metal standoffs"]
    },
    {
      name: "Banners",
      desc: "Heavy-duty 13oz to 18oz matte vinyl banners with welded hem ropes and industrial grommets for versatile hanging deployments.",
      group: "Trade Show & Promo",
      features: ["Weatherproof grommets", "Reinforced double seams", "Vivid latex print inks"]
    },
    {
      name: "Canopy Tents",
      desc: "Custom-branded popup shelters (10x10 and 10x20) showcasing full-roof thermal prints for outdoor fairs or expo setups.",
      group: "Trade Show & Promo",
      features: ["Rust-resistant frames", "Waterproof fire-retardant fabric", "Roller carry backbag"]
    },
    {
      name: "Custom Tablecovers",
      desc: "Full dye-sublimation printed table throws and fitted spandex stretching cloths matching corporate brand standards.",
      group: "Trade Show & Promo",
      features: ["Washable polyester knit", "Full bleed dye-subprint", "Fitted or flowing variants"]
    },
    {
      name: "Decals",
      desc: "Contour-cut die-cut promotional stickers and labels customized for products, packaging, and commercial retail.",
      group: "Custom Wraps & Window",
      features: ["Tearproof gloss vinyl", "Zero-residue adhesive", "Vibrant spot color arrays"]
    },
    {
      name: "Dibond Signs",
      desc: "Ultra-rigid aluminum composite panels engineered with a composite core for long-lasting structural site boards.",
      group: "Bespoke Signs",
      features: ["Dual aluminum surface plates", "Highly robust core sheet", "Zero buckling risk"]
    },
    {
      name: "Dimensional Letters",
      desc: "Flat-cut or injection-molded plastic and metal letter patterns that rise from exterior facade backing plates.",
      group: "Bespoke Signs",
      features: ["Precision CNC routed outline", "Painted Pantone colors", "Blind screw stud holes"]
    },
    {
      name: "Hanging Signs",
      desc: "Specialty suspended ceiling banners, rings, and directional panels indicating specific sections in warehouse stores.",
      group: "Bespoke Signs",
      features: ["Lightweight aluminum tube frame", "Suspended hook attachments", "Double sided visibility"]
    },
    {
      name: "Large Banners",
      desc: "Heavy-gauge mesh wind-friendly banners built for scaffold structures and skyscraper-hanging building wraps.",
      group: "Trade Show & Promo",
      features: ["Mesh wind-escape ports", "Integrated high-load ropes", "Tear-resistant borders"]
    },
    {
      name: "Metal Signs",
      desc: "Specialty metal signs crafted from brushed aluminum, brass, or anodized steel for corporate visual authority.",
      group: "Bespoke Signs",
      features: ["Rustless alloy alloys", "Elegant bevel edges", "Protective anti-oxidation cure"]
    },
    {
      name: "POP Signs",
      desc: "Point-of-Purchase display signs and counter placards built to trigger immediate impulse retail sales.",
      group: "Trade Show & Promo",
      features: ["Lightweight foam backing", "Integrated table kickstand", "High contrast pricing text"]
    },
    {
      name: "Printed Backdrops",
      desc: "Professional step-and-repeat backdrops for celebrity red carpets, media press releases, and photo booths.",
      group: "Trade Show & Promo",
      features: ["Glare-free non-reflective fabric", "Heavy slip-fit pipe frames", "Full resolution tiling pattern"]
    },
    {
      name: "Product Displays",
      desc: "Geometric counter units, showcase boxes, and branded merchandising displays to present luxury retail inventory.",
      group: "Bespoke Signs",
      features: ["Custom display partitions", "Integrated showcase lighting", "Durable construction joints"]
    },
    {
      name: "Promotional Signs",
      desc: "High volume temporary yard cards, foam signs, and store posters highlighting seasonal flash promotions.",
      group: "Trade Show & Promo",
      features: ["Vibrant screen printing", "Lightweight core panels", "Extremely economical sets"]
    },
    {
      name: "Restaurant Signs",
      desc: "Bespoke metal panels, rustic wooden frames, and illuminated internal neon signs customized for restaurants.",
      group: "Bespoke Signs",
      features: ["Food safe materials", "Warm vintage glow styling", "Grease and heat resistant paint"]
    },
    {
      name: "Retail Signs",
      desc: "Custom indoor department indicators, clothes rack markers, and visual merchandising boards for stores.",
      group: "Bespoke Signs",
      features: ["Sleek modern geometries", "High touch-frequency coating", "Interchangeable price cards"]
    },
    {
      name: "Retractable Banners",
      desc: "Roll-up trade show banners with spring-loaded aluminum bases that set up and retract in less than ten seconds.",
      group: "Trade Show & Promo",
      features: ["Heavy spring base unit", "Anti-curl poly film banner", "Fitted canvas carry bag"]
    },
    {
      name: "Table Top Displays",
      desc: "Fitted desktop mini banner stands and registration table signs custom-made for corporate check-in centers.",
      group: "Trade Show & Promo",
      features: ["Compact aluminum frame", "High contrast face layouts", "Lightweight package size"]
    },
    {
      name: "Temporary Signs",
      desc: "Short-term coroplast indicators and foam core sheets pointing to weekend events or active remodeling zones.",
      group: "Trade Show & Promo",
      features: ["Economical coroplast backing", "Easy layout replacements", "Fast 24-hour turnaround"]
    },
    {
      name: "Trade Show Displays",
      desc: "Comprehensive trade show booths, custom fabric media frames, and counter setups to make your brand look prominent.",
      group: "Trade Show & Promo",
      features: ["Modular frame assemblies", "Sublimated tension fabric", "Integrated shipping cases"]
    },
    {
      name: "Tradeshow Booths",
      desc: "Total modular booth architectures with customizable layout configurations for convention events.",
      group: "Trade Show & Promo",
      features: ["Structural truss frames", "Fitted LED media panels", "Interchangeable logo pieces"]
    },
    {
      name: "Tradeshow Exhibits",
      desc: "High-end corporate trade show installations containing interactive displays and seating structures.",
      group: "Trade Show & Promo",
      features: ["Architectural build boards", "High weight capability", "Premium spotlit canopies"]
    },
    {
      name: "Vinyl Lettering",
      desc: "Precision contour-cut letters in adhesive black, white, gold, or custom colored vinyl sheets for windows and walls.",
      group: "Custom Wraps & Window",
      features: ["Pre-spaced transfer tape", "UV fade resistant surface", "Flawless weed lines"]
    },
    {
      name: "Vinyl Printing",
      desc: "Ultra resolution large format digital transfers for corporate wall wrapping and complex visual installations.",
      group: "Custom Wraps & Window",
      features: ["Latex high-gamut ink", "Protective coat options", "Arbitrary dimension capacity"]
    },
    {
      name: "Vinyl Wraps",
      desc: "High grade conformable architectural vinyl wraps to restyle desks, accent walls, and interior partitions.",
      group: "Custom Wraps & Window",
      features: ["Textured finishes (Carbon/Wood)", "Air release channels", "Edge sealer treatment"]
    },
    {
      name: "Window Film",
      desc: "Architectural frosted glass film or solar heat-deflecting film applied for corporate workspace privacy.",
      group: "Custom Wraps & Window",
      features: ["Frosted sandblasted look", "UV blocking (up to 99%)", "Precision plotter stencils"]
    },
    {
      name: "Window Graphics",
      desc: "Eye-catching retail graphics stenciled directly onto store front window panels to attract pedestrian traffic.",
      group: "Custom Wraps & Window",
      features: ["Vibrant double sided visibility", "Micro-suction adhesive layers", "Easy seasonal replacement"]
    },
    {
      name: "Window Signs",
      desc: "Fitted acrylic panels or window hanging suction directories highlighting operating hours or open signs.",
      group: "Custom Wraps & Window",
      features: ["High suction steel hardware", "Double side gloss coating", "Integrated neon highlights"]
    },
    {
      name: "Portable Signs",
      desc: "Rolling sidewalk boards, lightweight A-frame templates, and compact swinger signs easy to store inside nightly.",
      group: "Trade Show & Promo",
      features: ["Water weighted safety base", "Top carry grip handles", "Wind resistant spring-base mounts"]
    }
  ];

  // Filters logic
  const filteredItems = subcategories.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGroup = activeGroup === 'all' || item.group === activeGroup;
    return matchesSearch && matchesGroup;
  });

  return (
    <div 
      className="min-h-screen py-24 px-4 md:px-12 lg:px-24 bg-transparent"
      style={{
        '--theme-primary-300': '#93c5fd',
        '--theme-primary-400': '#60a5fa',
        '--theme-primary-500': '#3b82f6',
        '--theme-primary-600': '#2563eb',
        '--theme-primary-950': '#172554',
        '--theme-secondary-600': '#4f46e5',
        '--theme-secondary-500': '#6366f1',
        '--theme-secondary-400': '#818cf8',
        '--theme-secondary-300': '#a5b4fc',
        '--theme-secondary-200': '#c7d2fe',
        '--theme-secondary-950': '#1e1b4b',
        '--glow-rgb': '37, 99, 235',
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
        <span className="text-gray-300">Custom Signs & Displays</span>
      </div>

      {/* Hero Header Section */}
      <div className="max-w-[1550px] mx-auto border-b border-white/10 pb-12 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-purple-400 uppercase block mb-3 font-mono">
              ★ BESPOKE SOLUTIONS & PREMIUM EVENT DESIGNS
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white font-display uppercase leading-tight">
              Custom Signage <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-500 glow-text">
                & Event Displays
              </span>
            </h1>
          </div>
          <div>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-sans max-w-xl">
              From modular trade show booths to precision-cut metal emblems, we engineer bespoke, high-contrast, fully brand-matched products. Discover all requested custom subcategories instantly under the dynamic explorer:
            </p>
          </div>
        </div>
      </div>

      {/* QOL Advanced Filter Group / search */}
      <div className="max-w-[1550px] mx-auto mb-12 bg-[#121217]/60 border border-white/5 p-6 rounded-2xl flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block">SITEMAP AUTO-CLASSIFICATION SYSTEM</span>
          <h3 className="text-lg font-bold text-white">Custom Signs & Specialty Displays ({subcategories.length})</h3>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Quick Group Filters */}
          <div className="flex flex-wrap gap-2 items-center text-xs font-mono">
            <button 
              onClick={() => setActiveGroup('all')}
              className={`px-3 py-2 rounded-xl border transition-all ${activeGroup === 'all' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-black/30 border-white/5 text-gray-400 hover:text-white'}`}
            >
              ALL ITEMS ({subcategories.length})
            </button>
            <button 
              onClick={() => setActiveGroup('Bespoke Signs')}
              className={`px-3 py-2 rounded-xl border transition-all ${activeGroup === 'Bespoke Signs' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-black/30 border-white/5 text-gray-400 hover:text-white'}`}
            >
              BESPOKE ({subcategories.filter(s => s.group === 'Bespoke Signs').length})
            </button>
            <button 
              onClick={() => setActiveGroup('Trade Show & Promo')}
              className={`px-3 py-2 rounded-xl border transition-all ${activeGroup === 'Trade Show & Promo' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-black/30 border-white/5 text-gray-400 hover:text-white'}`}
            >
              EVENT & EXPOS ({subcategories.filter(s => s.group === 'Trade Show & Promo').length})
            </button>
            <button 
              onClick={() => setActiveGroup('Custom Wraps & Window')}
              className={`px-3 py-2 rounded-xl border transition-all ${activeGroup === 'Custom Wraps & Window' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-black/30 border-white/5 text-gray-400 hover:text-white'}`}
            >
              WIN & VINYL ({subcategories.filter(s => s.group === 'Custom Wraps & Window').length})
            </button>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64 search-input shadow-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Filter custom category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-white/10 hover:border-white/20 focus:border-purple-500 text-xs text-white rounded-xl py-2.5 pl-9 pr-4 outline-none font-mono tracking-wider transition-all"
            />
          </div>
        </div>
      </div>

      {/* Subcategories bento grid */}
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
              className="bg-[#111116]/90 border border-white/10 p-5 rounded-2xl flex flex-col justify-between group hover:border-purple-500/40 transition-all shadow-[0_4px_24px_rgba(0,0,0,0.25)] h-full relative overflow-hidden"
              whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(var(--glow-rgb),0.12)" }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="p-1 px-2.5 bg-purple-950/40 border border-purple-500/20 text-purple-400 rounded-lg font-bold font-mono text-[9px] block w-fit">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-[8px] font-mono font-bold text-gray-500 bg-white/5 py-0.5 px-2 rounded border border-white/5 uppercase">
                    {item.group}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-wide font-display">{item.name}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 flex gap-2 w-full pt-4 border-t border-white/5 justify-between">
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="py-2.5 px-3 bg-white/5 hover:bg-neutral-800 text-[10px] text-gray-300 hover:text-white font-mono font-bold tracking-wider rounded-lg transition-all"
                >
                  DETAILS
                </button>
                <a 
                  href="tel:2146236635"
                  className="py-2.5 px-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-mono text-[10px] font-bold tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer decoration-none"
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
                      SPECIALTY FABRICATION SPEC
                    </span>
                    <span className="inline-block text-[9px] font-mono text-gray-400 font-bold uppercase bg-white/5 py-0.5 px-2 rounded border border-white/5">{selectedItem.group}</span>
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
                  <span className="text-[11px] font-mono text-purple-400 uppercase font-bold block">FABRICATION HIGHLIGHTS:</span>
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
                  <span>EST. WORK TIME: <strong>In-house Fast Fabric</strong></span>
                  <span className="text-purple-300">★ 100% Brand-matched</span>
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
          <span>Rest of Our Custom Special Fabrication Sitemap:</span>
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm mb-6 max-w-4xl leading-relaxed">
          Beyond primary trade templates, our mechanical engraving division holds dynamic flatbed printing units capable of transfer onto acrylic plates, brass sheet boards, high density composite boards, and mesh window coatings:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-gray-300">
          <div className="flex gap-3 bg-black/30 border border-white/5 p-4 rounded-xl items-start">
            <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-1">Direct flatbed UV stenciling</strong>
              <span className="text-[11px] text-gray-400">High-fidelity color stencils prints directly onto wood composite or polycarbonate panels.</span>
            </div>
          </div>
          <div className="flex gap-3 bg-black/30 border border-white/5 p-4 rounded-xl items-start">
            <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-1">Dye-sublimation tension frames</strong>
              <span className="text-[11px] text-gray-400">Interchangeable tension fabrics that lock onto lightweight structural expo backdrops.</span>
            </div>
          </div>
          <div className="flex gap-3 bg-black/30 border border-white/5 p-4 rounded-xl items-start">
            <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-1">Bespoke product shelves</strong>
              <span className="text-[11px] text-gray-400">CNC routing and warm internal LED spotlights for custom retail showcase installations.</span>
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
            <span className="text-xs font-mono font-extrabold uppercase text-white block">TEXAS SIGNS INC. STAMP OF ORIGINAL MANUFACTURING</span>
            <p className="text-[11px] text-gray-400 mt-1 max-w-xl font-sans leading-normal">
              Every custom layout and display is built inhouse with elite calibrated CNC milling machines and direct latexs. Fully brand-matched guarantees and Pantone-compliant color transfers keep your signage pristine.
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenQuote}
          className="glow-btn inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md active:scale-95 shrink-0"
        >
          <span>Get Custom Display Estimate</span>
          <ArrowUpRight size={14} />
        </button>
      </div>

    </div>
  );
}
