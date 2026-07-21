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

interface OutdoorSignagePageProps {
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}

interface SubcategoryItem {
  name: string;
  desc: string;
  features: string[];
}

export default function OutdoorSignagePage({ onNavigate, onOpenQuote }: OutdoorSignagePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<SubcategoryItem | null>(null);

  // Group of all 21 requested outdoor signage subcategories automatically categorized under Outdoor hub
  const subcategories: SubcategoryItem[] = [
    {
      name: "Channel Letters",
      desc: "Vibrant individual metal returns backed with front-glowing acrylic files or halo-lighting backwashes. Weatherproof IP67 LED assemblies configured for deep night exposure.",
      features: ["Rust-safe folded alloyreturns", "UL-Listed dimmable transformers", "Direct-pin flush stud mounting"]
    },
    {
      name: "Monument Signs",
      desc: "Robust architectural block entries carved from native Texas white limestone, solid masonry structures with integrated landscape floodlights.",
      features: ["Solid 3000 PSI concrete pad foundation", "Genuine stone architectural blocks", "Wind-stamped engineering layouts"]
    },
    {
      name: "Storefront Signs",
      desc: "Premium facade boards and illuminated shop indicators utilizing rustproof aluminum sheets and non-glare lexan overlays.",
      features: ["Textured rustless aluminum framing", "Heavy structural rear toggle pins", "Highly-noticeable retail branding"]
    },
    {
      name: "A-frame Signs",
      desc: "Double-sided high durability sidewalk boards and steel swinger placards highlighting daily promotions to local walkways.",
      features: ["Weighted water or sand frame tanks", "Integrated dynamic display tracking", "Simple folding mechanism for closing"]
    },
    {
      name: "Address Signs",
      desc: "Cast aluminum building numerals, engraved acrylic plaques, and high reflective street codes displaying your location clearly.",
      features: ["Weather-tight anodized plating", "High contrast day/night sizes", "Meets local city emergency codes"]
    },
    {
      name: "Awning Signs",
      desc: "Heavy-duty canvas and metal frame covers projecting over retail walkways, stenciled with corporate storefront logos.",
      features: ["Mildew-repelling Sunbrella fabric panels", "Solid structural steel skeleton ribs", "Backlit internal glowing arrays"]
    },
    {
      name: "Blade Signs",
      desc: "Charming perpendicular projecting sign tags extending from retail facades to trap sidewalk foot traffic.",
      features: ["Heavy iron scroll cantilever rigs", "Direct double side high resolve plates", "Vintage or ultra-modern frame shapes"]
    },
    {
      name: "Building Signs",
      desc: "Fascia banners, high scale metallic dimensional layouts, and heavy background plate signs secure to concrete blocks.",
      features: ["High leverage anchor bolt sets", "UV protective fade-block coats", "Coordinated inhouse rigging trucks"]
    },
    {
      name: "Cabinet Signs",
      desc: "Deep sign box cabinets holding high output LED rows. Ideal for strip plazas, vehicle shops, and mechanical workshops.",
      features: ["Extruded cabinet frame guides", "Impact safe non-cracking polycarbonate faces", "Easy maintenance slide doors"]
    },
    {
      name: "Church Signs",
      desc: "Durable community monument assemblies alongside changeable message boards or dynamic electronic LED panels.",
      features: ["Masonry pedestal styles", "Double locks prevent vandalism", "High resolve text tracking boards"]
    },
    {
      name: "Construction Signs",
      desc: "Temporary property boundary alerts, project contractor graphics, and OSHA safe site instructions.",
      features: ["Thick 0.80 heavy alloy boards", "Industrial retroreflective vinyl sheets", "Quick setup stakes or wall mounts"]
    },
    {
      name: "Corrugated Signs",
      desc: "Lightweight yard and pathway coroplast signs fitted to steel wire H-stakes for regional marketing campaigns.",
      features: ["Rigid vertical flute sheets", "Full bleed weather-safe inks", "Incredible pack discounts available"]
    },
    {
      name: "Flag Signs",
      desc: "Fluttering feather flags and custom fabric banners capturing regional wind flows to command driver attention.",
      features: ["Ball-bearing rotating base mounts", "Fiberglass high-flex tension rods", "Heavy ground spike attachments"]
    },
    {
      name: "Pole Signs",
      desc: "Elevated roadside display shields projecting signs 20 to 50 feet in the air above traffic sightlines.",
      features: ["Seamless thick-walled tubular columns", "Heavy civil excavation bases", "Unobstructed distance visibility"]
    },
    {
      name: "Post & Panel Signs",
      desc: "Slick double post directional directories placed in real estate subdivisions or medical clusters.",
      features: ["Rotproof composite post frames", "Interchangeable directional panels", "Matte clear longlife layers"]
    },
    {
      name: "Pylon Signs",
      desc: "Double column multi-tenant signs towering over fast highway routes matching complex zoning codes.",
      features: ["Heavy internal structural steel trusses", "Separate tenant face slots", "High-exposure brand indicators"]
    },
    {
      name: "Real Estate Signs",
      desc: "Metal yard frames, dangling rider placards, and commercial zoning boards printed for local brokers.",
      features: ["Powder-coated frame hooks", "Quick slip rider clips", "Vibrant matching corporate layouts"]
    },
    {
      name: "Sandblasted Signs",
      desc: "Artisanal hand-carved redwood, cedar, or synthetic high density foam signs providing vintage rustic ambiance.",
      features: ["Treated anti-rot natural grains", "Individually hand painted accents", "Dimensional wood shadow borders"]
    },
    {
      name: "Sidewalk Signs",
      desc: "Interactive dry-erase chalk panels, heavy sidewalk signs, and wind flexing spring card displays.",
      features: ["Dual heavy tension wind springs", "Smooth roll-away wheels", "Weatherproof message protection"]
    },
    {
      name: "Tenant Signs",
      desc: "Multi-tenant directory boards updating plaza occupant designations in highly neat configurations.",
      features: ["Standard slide-in modular trays", "High transparency backlit covers", "Clear corporate font directories"]
    },
    {
      name: "Yard Signs",
      desc: "Weekend event alerts, home service provider lawn advertisements, and local political campaign placards.",
      features: ["Zinc-plated H-wires fit soils easily", "Dual sided high speed prints", "Fast 100% recyclability"]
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
        <span className="text-gray-300">Outdoor Signage</span>
      </div>

      {/* Hero Header Section */}
      <div className="max-w-[1550px] mx-auto border-b border-white/10 pb-12 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-teal-400 uppercase block mb-3 font-mono">
              ★ HEAVY COMMERCIAL OUTDOOR SOLUTIONS & RIGGING
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white font-display uppercase leading-tight">
              Outdoor Signage <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-indigo-300 to-indigo-500 glow-text">
                Architectures
              </span>
            </h1>
          </div>
          <div>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-sans max-w-xl">
              Maximize your exterior commercial presence with engineered storefront solutions. From UL-listed glowing channel letters to limestone monuments and fleet logistics graphics stenciled to stand out along heavy Texas highway speeds.
            </p>
          </div>
        </div>
      </div>

      {/* QOL Search and Interactive database filter */}
      <div className="max-w-[1550px] mx-auto mb-12 bg-[#121217]/60 border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest">SITEMAP AUTO-ORGANIZED DATABASE</span>
          <h3 className="text-lg font-bold text-white mt-1">Outdoor Signage Subcategories ({subcategories.length})</h3>
        </div>
        <div className="relative w-full md:w-80 search-input shadow-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search outdoor solutions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-white/10 hover:border-white/20 focus:border-teal-500 text-xs text-white rounded-xl py-3 pl-9 pr-4 outline-none font-mono tracking-wider transition-all"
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
              className="bg-[#111116]/90 border border-white/10 p-6 rounded-2xl flex flex-col justify-between group hover:border-teal-500/40 transition-all shadow-[0_4px_24px_rgba(0,0,0,0.25)] h-full relative"
              whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(var(--glow-rgb),0.12)" }}
            >
              <div className="space-y-4">
                <span className="p-1 px-2.5 bg-teal-950/40 border border-teal-500/20 text-teal-400 rounded-lg font-bold font-mono text-[10px] block w-fit">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>
                <h2 className="text-lg font-bold tracking-tight text-white font-display text-left">{item.name}</h2>
                <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3 text-left">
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
                  className="py-2.5 px-3 bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-mono text-[10px] font-bold tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer decoration-none"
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
                    <span className="text-[10px] font-mono font-bold tracking-widest text-teal-400 uppercase">
                      OUTDOOR SIGNAGE SPEC SHEET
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
                  <span className="text-[11px] font-mono text-teal-400 uppercase font-bold block">STRUCTURAL CAPABILITY SPEC:</span>
                  <ul className="space-y-2 text-xs text-gray-300 font-mono">
                    {selectedItem.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-teal-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Additional metadata */}
                <div className="flex items-center justify-between border-t border-white/5 pt-5 text-xs text-gray-400 font-mono">
                  <span>WIND CLASSIFIED: <strong>115Mph safe</strong></span>
                  <span className="text-teal-300">★ Heavy Rigged</span>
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
                  className="col-span-2 py-3.5 bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg text-center flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer decoration-none"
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
          <div className="p-3 bg-teal-950/20 border border-teal-500/15 text-teal-400 rounded-2xl h-fit shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div>
            <span className="text-xs font-mono font-extrabold uppercase text-white block">TEXAS SIGNS INC. HEAVY RIGGING UNIT</span>
            <p className="text-[11px] text-gray-400 mt-1 max-w-xl font-sans leading-normal">
              Every outdoor sign platform we install undergoes a rigorous structural permit review process. Stamped and certified close inspections are handled by licensed Texas structural engineers to shield against high wind risks.
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenQuote}
          className="glow-btn inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md active:scale-95 shrink-0"
        >
          <span>Get Exterior Quote Estimate</span>
          <ArrowUpRight size={14} />
        </button>
      </div>

    </div>
  );
}
