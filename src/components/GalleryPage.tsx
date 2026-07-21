import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Sparkles, 
  MapPin, 
  Eye, 
  Grid, 
  TrendingUp, 
  ArrowLeft,
  ChevronRight,
  Maximize2
} from 'lucide-react';

interface GalleryProject {
  id: string;
  category: 'indoor' | 'outdoor' | 'vehicle' | 'monument' | 'channel' | 'before_after';
  categoryLabel: string;
  title: string;
  client: string;
  location: string;
  desc: string;
  specs: string;
  beforeImg?: string;
  afterImg?: string;
}

const GALLERY_DATA: GalleryProject[] = [
  // 1. Channel Letter Projects
  {
    id: 'g-chan-1',
    category: 'channel',
    categoryLabel: 'Channel Letter Projects',
    title: 'Luxury Halo-Lit Dimensional Facade',
    client: 'Fields West Artisan Bistro',
    location: 'Fields Pkwy, Frisco, TX',
    desc: 'Custom reverse-lit (halo) aluminum letters with warm gold LED lighting. Hand-welded alloy backings casting an elegant glow onto premium cedar cladding.',
    specs: 'H: 4.2ft x W: 16.5ft | .063 aluminum returns | Dual 12V solid power supplies'
  },
  {
    id: 'g-chan-2',
    category: 'channel',
    categoryLabel: 'Channel Letter Projects',
    title: 'Front-Lit LED Storefront Letters',
    client: 'Glow Fit Gym & Yoga Studio',
    location: 'Preston Rd, Frisco, TX',
    desc: 'High-visibility front-lit letters featuring translucent pink acrylic faces with glossy black trim caps. Employs waterproof IP67 LED modules.',
    specs: 'H: 3.5ft x W: 14ft | Front translucent PMMA faces | Smart integrated dusk-dawn photodiode'
  },

  // 2. Monument Sign Projects
  {
    id: 'g-mon-1',
    category: 'monument',
    categoryLabel: 'Monument Sign Projects',
    title: 'Texas Limestone Masonry Monument',
    client: 'Parkway Executive Plaza Offices',
    location: 'Dallas Parkway, Frisco, TX',
    desc: 'Double-sided ground-level monument crafted from authentic cream-toned Texas limestone. Integrated routed metal faceplates with halo-lit acrylic corporate lettering.',
    specs: 'H: 7.5ft x W: 12ft | Hand-carved limestone pillar base | 120 Mph wind safety certified'
  },
  {
    id: 'g-mon-2',
    category: 'monument',
    categoryLabel: 'Monument Sign Projects',
    title: 'Architectural Brick & Alloy Monument',
    client: 'Fields North Residential Gateway',
    location: 'PGA Parkway, Frisco, TX',
    desc: 'Elegant brick base matching local HOA standards, featuring laser-cut satin brass client plaques with recessed double-sided ground wash lighting towers.',
    specs: 'H: 6ft x W: 11.2ft | Base width: 2ft | Rustproof C360 brushed brass plate finishes'
  },

  // 3. Indoor Projects
  {
    id: 'g-ind-1',
    category: 'indoor',
    categoryLabel: 'Indoor Projects',
    title: 'Executive Reception Brass Floating Logo',
    client: 'Apex Capital Legal Partners',
    location: 'Warren Parkway, Frisco, TX',
    desc: 'Prestige lobby reception wall branding incorporating raw solid brass CNC-cut lettering hovering on 1.5-inch micro-stave wall standoffs.',
    specs: 'H: 3ft x W: 7.2ft | CNC premium brushed finish | Concealed rear-mounting studs'
  },
  {
    id: 'g-ind-2',
    category: 'indoor',
    categoryLabel: 'Indoor Projects',
    title: 'Neon Acrylic Accent Grid',
    client: 'Synthetix Tech Lounge',
    location: 'Legacy West, Plano, TX',
    desc: 'Custom interior installation featuring dimmable colored silicone neon glow tubes mounted onto flame-polished clear acrylic backplates.',
    specs: 'H: 4.5ft x W: 9ft | Dimmable low-profile LED neon | Inline wireless dimmer controller'
  },

  // 4. Outdoor Projects
  {
    id: 'g-out-1',
    category: 'outdoor',
    categoryLabel: 'Outdoor Projects',
    title: 'Double-Sided Illuminated Cloud Cabinet',
    client: 'Stonebriar Parkway Pharmacy',
    location: 'Eldorado Pkwy, Frisco, TX',
    desc: 'Projecting sign cabinet with double-sided routed faces and push-through glowing acrylic elements. Placed high on building cantilever pins.',
    specs: 'H: 5ft x W: 5ft | Extruded structural box cabinet | UV-cured emerald paint coat'
  },
  {
    id: 'g-out-2',
    category: 'outdoor',
    categoryLabel: 'Outdoor Projects',
    title: 'Corporate Campus Wayfinding Post',
    client: 'North Texas Life Sciences Center',
    location: 'Preston Crossing Rd, Plano, TX',
    desc: 'Sleek modular directories and suspended directional signs built with high-impact matte finishes to ease staff and customer navigation.',
    specs: 'Set of 12 signs | Modular slide-out aluminum slots | Weather-defending finishes'
  },

  // 5. Vehicle Wrap Projects
  {
    id: 'g-veh-1',
    category: 'vehicle',
    categoryLabel: 'Vehicle Wrap Projects',
    title: 'HVAC Service Transit Van Full Wrap',
    client: 'Air Pro Comfort Technicians',
    location: 'Arlington, TX',
    desc: 'Complete commercial coverage wrap on a Ford Transit cargo van. High-fidelity color transitions utilizing 3M Cast vinyl with gloss UV overlays.',
    specs: 'Van Full Wrap | 3M 2080 Film series | 5-year sun resistance guarantee'
  },
  {
    id: 'g-veh-2',
    category: 'vehicle',
    categoryLabel: 'Vehicle Wrap Projects',
    title: 'Commercial Fleet Wrap Fleet',
    client: 'Precision Dallas Electricians',
    location: 'Dallas Parkway, Dallas, TX',
    desc: 'Custom graphics wrapping to coordinate brand unity across seven Chevrolet Express fleet vans. Prominent high-contrast logo placement.',
    specs: 'Fleet Wrap | Avery Dennison Supreme Casting | Anti-scratch laminate coat'
  },

  // 6. Before & After Projects
  {
    id: 'g-ba-1',
    category: 'before_after',
    categoryLabel: 'Before & After Projects',
    title: 'High-Impact Strip Mall Storefront Redevelopment',
    client: 'The Daily Brew Coffee House',
    location: 'Downtown Main Street, Frisco, TX',
    desc: 'A complete facade transformation. Replaced standard weathered flat banner signs with modern custom halo-lit channel letters on architectural dark wood panels, boosting sales by 35%.',
    specs: 'Before: Faded flat vinyl banner | After: Halo Channel Letters on Cedar Backing',
    beforeImg: 'Weathered Flat Vinyl Banner (Faded in Texas Sun, No Lights)',
    afterImg: 'Modern 3D Halo-Lit Brass Channel Letters on Brushed Cedar Backing (LED-Lit)'
  },
  {
    id: 'g-ba-2',
    category: 'before_after',
    categoryLabel: 'Before & After Projects',
    title: 'Corporate Gateway Landmark Renovation',
    client: 'Parkwood Executive Complex',
    location: 'Lebanon Rd, Frisco, TX',
    desc: 'Transformed an outdated rusted steel pylon pole sign into a clean, prestigious, local Texas limestone monument sign with dual illuminated corporate message panels.',
    specs: 'Before: Plain rusted iron pole sign | After: Premium Texas limestone and routed brass monument',
    beforeImg: 'Corroded Rusted Metal Pole Sign (Faded Logos, Dangerous Pole)',
    afterImg: 'Durable Hand-Chiseled Texas Limestone Monument & LED Under-glow Plates'
  }
];

interface GalleryPageProps {
  onNavigate: (path: string) => void;
  onOpenQuote: () => void;
}

export default function GalleryPage({ onNavigate, onOpenQuote }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeBeforeAfter, setActiveBeforeAfter] = useState<Record<string, 'before' | 'after'>>({
    'g-ba-1': 'after',
    'g-ba-2': 'after'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const CATEGORIES = [
    { id: 'all', label: 'All Projects' },
    { id: 'indoor', label: 'Indoor Signs' },
    { id: 'outdoor', label: 'Outdoor Signs' },
    { id: 'vehicle', label: 'Vehicle Wraps' },
    { id: 'monument', label: 'Monuments' },
    { id: 'channel', label: 'Channel Letters' },
    { id: 'before_after', label: 'Before & Afters' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? GALLERY_DATA 
    : GALLERY_DATA.filter(p => p.category === selectedCategory);

  const toggleBeforeAfter = (projId: string) => {
    setActiveBeforeAfter(prev => ({
      ...prev,
      [projId]: prev[projId] === 'before' ? 'after' : 'before'
    }));
  };

  return (
    <div className="relative min-h-screen text-white pt-24 pb-16 px-4 md:px-12 lg:px-16 xl:px-24 max-w-[1550px] mx-auto z-10 font-sans">
      
      {/* Top Breadcrumb row */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          id="btn-gallery-back"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-purple-300 hover:text-white transition-all duration-300"
        >
          <ArrowLeft size={12} />
          <span>Back to Home</span>
        </button>
        <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500">
          Portfolio Gallery / Signs in Texas
        </span>
      </div>

      {/* Hero Header Section */}
      <div className="mb-12 text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-purple-300 uppercase">
          <Sparkles size={11} className="text-purple-400 animate-pulse" />
          <span>REAL WORK FOR LOCAL TEXAS OWNERS</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight uppercase leading-[1.0] text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-purple-400">
          Our Signs in Frisco Gallery
        </h1>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          Explore our real installations across North Texas, including corporate lobbies, high-exposure storefront letters, Texas limestone monuments, and premium transit vehicle wraps.
        </p>
      </div>

      {/* Dynamic Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            id={`btn-cat-filter-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2.5 rounded-full border text-xs font-mono font-bold tracking-wider uppercase transition-all ${
              selectedCategory === cat.id
                ? 'bg-purple-600/20 border-purple-500/80 text-white shadow-lg shadow-purple-900/10'
                : 'bg-white/[0.01] border-white/5 text-gray-400 hover:bg-white/[0.03] hover:border-white/15'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-11 xl:gap-14">
        {filteredProjects.map(proj => {
          const isBeforeAfter = proj.category === 'before_after';
          const baState = activeBeforeAfter[proj.id] || 'after';

          return (
            <div 
              key={proj.id} 
              className={`bg-[#111116]/90 backdrop-blur-md border rounded-2xl p-6 hover:border-purple-500/25 transition-all flex flex-col justify-between overflow-hidden relative group ${
                isBeforeAfter ? 'md:col-span-2 lg:col-span-3 border-purple-500/10' : 'border-white/5'
              }`}
            >
              {/* Dynamic tag indicator */}
              <div className="absolute top-2 right-4 text-[9px] font-mono text-purple-400 bg-purple-950/20 px-2 py-0.5 border border-purple-500/15 rounded-md uppercase tracking-wider">
                {proj.categoryLabel}
              </div>

              {/* Layout for standard items */}
              {!isBeforeAfter ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-500 font-mono tracking-widest flex items-center gap-1">
                      <MapPin size={10} className="text-purple-400" />
                      {proj.location}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-wide pr-14">{proj.title}</h3>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed h-[72px] overflow-hidden">
                    {proj.desc}
                  </p>

                  <div className="pt-3 border-t border-white/5 space-y-1">
                    <span className="text-[9px] text-purple-300 font-bold font-mono block uppercase">📋 Dimensions & Hardware</span>
                    <p className="text-[11px] text-gray-300 font-mono truncate" title={proj.specs}>{proj.specs}</p>
                  </div>
                </div>
              ) : (
                // Layout for Before & After elements with Interactive slider
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 font-mono tracking-widest flex items-center gap-1">
                        <MapPin size={10} className="text-purple-400" />
                        {proj.location}
                      </span>
                      <h3 className="text-2xl font-black font-display text-white">{proj.title}</h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {proj.desc}
                    </p>

                    <div className="pt-2 border-t border-white/5 space-y-1">
                      <span className="text-[10px] text-purple-300 font-mono uppercase font-bold block">Transformation Specs:</span>
                      <p className="text-xs text-gray-300 font-mono">{proj.specs}</p>
                    </div>

                    {/* interactive Toggle CTA */}
                    <div className="pt-3">
                      <button
                        id={`btn-toggle-ba-${proj.id}`}
                        onClick={() => toggleBeforeAfter(proj.id)}
                        className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-widest uppercase bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center gap-2 shadow-[0_4px_12px_rgba(147,51,234,0.2)]"
                      >
                        <span>Toggle Visual: {baState === 'after' ? 'BEFORE REDEVELOPMENT' : 'AFTER INSTALLATION'}</span>
                        <ChevronRight size={14} className="animate-pulse" />
                      </button>
                    </div>
                  </div>

                  {/* Visual Frame Slider */}
                  <div className="lg:col-span-7 h-[220px] sm:h-[300px] bg-black/60 rounded-xl relative border border-white/10 flex items-center justify-center p-6 text-center select-none overflow-hidden">
                    {/* Before Face */}
                    {baState === 'before' ? (
                      <div className="absolute inset-0 bg-[#160b0b] flex flex-col justify-center items-center p-8 space-y-3 animate-fade-in">
                        <div className="mx-auto p-2 bg-red-950/20 border border-red-500/25 rounded-full text-red-400 text-xs font-mono font-bold">
                          ✖ OUTDATED & UNSAFE VISIBILITY
                        </div>
                        <p className="text-sm md:text-lg font-bold text-red-300 font-mono">{proj.beforeImg}</p>
                        <p className="text-[11px] text-gray-500 max-w-sm">
                          Texas sun weathering, broken electrical housings, fading paint surfaces causing lower foot traffic in Frisco plaza suites.
                        </p>
                      </div>
                    ) : (
                      // After Face
                      <div className="absolute inset-0 bg-[#071310] flex flex-col justify-center items-center p-8 space-y-3 animate-fade-in">
                        <div className="mx-auto p-2 bg-green-950/20 border border-green-500/25 rounded-full text-green-400 text-xs font-mono font-bold">
                          ✓ UL-LISTED FULLY COMPLIANT LED
                        </div>
                        <p className="text-sm md:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-indigo-100 to-purple-400 font-display select-none">{proj.afterImg}</p>
                        <p className="text-[11px] text-gray-400 max-w-sm">
                          Solid code-compliant installation featuring smart timers, structural engineer certified brackets, and stunning day/night branding glow.
                        </p>
                      </div>
                    )}

                    {/* Indicator ribbon watermark */}
                    <div className="absolute bottom-3 left-3 bg-black/80 px-3 py-1 text-[9px] font-mono border border-white/5 uppercase rounded-md">
                      VIEWING: <span className={baState === 'after' ? 'text-green-400 font-black' : 'text-red-400 font-black'}>{baState}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer item block matching standard */}
              {!isBeforeAfter && (
                <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between text-[10px] text-gray-500 font-mono">
                  <span>Client: {proj.client}</span>
                  <span className="text-purple-300 flex items-center gap-0.5">COMPLETED ★</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Free quote box callout banner */}
      <div className="bg-gradient-to-r from-purple-950/20 via-black to-indigo-950/20 border border-purple-500/20 rounded-2xl p-8 md:p-12 text-center mt-16 max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white uppercase">
          Ready to Elevate Your Storefront Presence?
        </h2>
        <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
          Let our North Texas sign engineers review your dimensional constraints, coordinate municipal city permit filings, and produce code-compliant, luxury custom signs in Texas.
        </p>
        <button
          id="gallery-banner-btn-quote"
          onClick={onOpenQuote}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-[0_4px_12px_rgba(147,51,234,0.3)] active:scale-95"
        >
          CALCULATE ESTIMATE & CONTACT us
        </button>
      </div>
    </div>
  );
}
