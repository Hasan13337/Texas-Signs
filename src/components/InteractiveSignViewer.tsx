import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Type, 
  Sparkles, 
  Check, 
  HelpCircle, 
  Calculator, 
  ChevronDown, 
  User, 
  Phone, 
  Mail, 
  Building, 
  MapPin, 
  Layers, 
  ShieldCheck 
} from 'lucide-react';

interface ColorPipe {
  id: string;
  name: string;
  glowClass: string;
  innerColor: string;
  outerGlow: string;
}

const COLOR_PIPES: ColorPipe[] = [
  { id: 'ruby-pink', name: 'Ruby Pink (635nm)', glowClass: '[text-shadow:0_0_5px_#fff,0_0_10px_#fff,0_0_20px_#ec4899,0_0_30px_#ec4899,0_0_40px_#db2777]', innerColor: '#ffffff', outerGlow: '#ec4899' },
  { id: 'emerald-green', name: 'Emerald Green (525nm)', glowClass: '[text-shadow:0_0_5px_#fff,0_0_10px_#fff,0_0_20px_#10b981,0_0_30px_#10b981,0_0_40px_#059669]', innerColor: '#ffffff', outerGlow: '#10b981' },
  { id: 'sapphire-blue', name: 'Cobalt Sapphire (450nm)', glowClass: '[text-shadow:0_0_5px_#fff,0_0_10px_#fff,0_0_20px_#3b82f6,0_0_30px_#3b82f6,0_0_40px_#2563eb]', innerColor: '#ffffff', outerGlow: '#3b82f6' },
  { id: 'golden-sun', name: 'Golden Sun Amber (590nm)', glowClass: '[text-shadow:0_0_5px_#fff,0_0_10px_#fff,0_0_20px_#f59e0b,0_0_30px_#f59e0b,0_0_40px_#d97706]', innerColor: '#ffffff', outerGlow: '#f59e0b' }
];

const BACKDROPS = [
  { id: 'concrete', name: 'Industrial Charcoal Concrete', bStyle: 'bg-[#18181c] bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:24px_24px]' },
  { id: 'wood', name: 'Nordic Dark Reception Wood', bStyle: 'bg-gradient-to-r from-neutral-800 via-neutral-900 to-neutral-800 border-y border-neutral-700/40 relative before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(0,0,0,0.15)_1px,transparent_1px)] before:[background-size:40px_100%]' },
  { id: 'brick', name: 'Exposed Dark Alley Brick', bStyle: 'bg-[#141417] relative before:absolute before:inset-0 before:opacity-10 before:bg-[repeating-linear-gradient(transparent,transparent_20px,rgba(255,255,255,0.25)_20px,rgba(255,255,255,0.25)_40px),repeating-linear-gradient(90deg,transparent,transparent_40px,rgba(255,255,255,0.25)_40px,rgba(255,255,255,0.25)_80px)]' }
];

interface SignTypeFactor {
  id: string;
  name: string;
  baseCost: number;
  perSqFootCost: number;
  complexity: number;
  desc: string;
}

const SIGN_TYPES: SignTypeFactor[] = [
  { id: 'neon-acrylic', name: 'Custom Interior Neon Signs', baseCost: 800, perSqFootCost: 125, complexity: 1.2, desc: 'Beautiful dimmable silicone neon signs mounted inside your office or lobby.' },
  { id: 'halo-channel', name: 'Back-Lit Halo Letters', baseCost: 1800, perSqFootCost: 110, complexity: 1.25, desc: 'Dimensional letters with beautiful glowing backlighting.' },
  { id: 'front-channel', name: 'Front-Lit Storefront Letters', baseCost: 1400, perSqFootCost: 95, complexity: 1.1, desc: 'Durable storefront letters with bright, colorful faces.' },
  { id: 'monument-stone', name: 'Texas Limestone Monument Signs', baseCost: 4500, perSqFootCost: 175, complexity: 1.4, desc: 'Durable ground-level business signs built with local Texas stone.' },
  { id: 'lightbox-cabinet', name: 'Illuminated Sign Cabinets', baseCost: 1200, perSqFootCost: 70, complexity: 1.0, desc: 'Durable aluminum cabinets featuring highly visible glowing letters.' }
];

const MATERIALS = [
  { id: 'aluminum', name: 'Durable Aluminum Casing', multiplier: 1.0, desc: 'Rust-proof and long-lasting standard' },
  { id: 'brass', name: 'Brushed Brass Finish', multiplier: 1.5, desc: 'Premium luxury look' },
  { id: 'stainless', name: 'Polished Stainless Steel', multiplier: 1.3, desc: 'Ultimate weatherproofing and shine' },
  { id: 'acrylic', name: 'High-Impact Weather Acrylic', multiplier: 0.9, desc: 'Lightweight translucent glows' }
];

const LIGHTING_MODES = [
  { id: 'standard-led', name: 'Standard LED Lights', pricePerSqFt: 15 },
  { id: 'rgb-chasing', name: 'Color-Chasing LED Lights', pricePerSqFt: 35 },
  { id: 'neon-glass', name: 'Traditional Glass Neon Tubing', pricePerSqFt: 50 },
  { id: 'none', name: 'Non-Illuminated (Dimensional Letters)', pricePerSqFt: 0 }
];

interface InteractiveSignViewerProps {
  defaultTab?: 'visual' | 'estimator';
}

export default function InteractiveSignViewer({ defaultTab = 'visual' }: InteractiveSignViewerProps) {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<'visual' | 'estimator'>(defaultTab);
  const [showHumanScale, setShowHumanScale] = useState(false);
  const [showProposalForm, setShowProposalForm] = useState(false);

  // Visual Customizer states
  const [inputText, setInputText] = useState('TEXAS');
  const [selectedColor, setSelectedColor] = useState('ruby-pink');
  const [selectedBackdrop, setSelectedBackdrop] = useState('concrete');
  const [isPowerOn, setIsPowerOn] = useState(true);
  const [glowIntensity, setGlowIntensity] = useState(0.8);
  const [isBreathing, setIsBreathing] = useState(false);
  const [isFlickering, setIsFlickering] = useState(false);

  // Cost Estimator states
  const [selectedType, setSelectedType] = useState('neon-acrylic');
  const [selectedMaterial, setSelectedMaterial] = useState('aluminum');
  const [selectedLighting, setSelectedLighting] = useState('standard-led');
  const [widthFeet, setWidthFeet] = useState(10);
  const [heightFeet, setHeightFeet] = useState(3.5);

  // Compliance Toggles
  const [permitFiling, setPermitFiling] = useState(true);
  const [photocellTimer, setPhotocellTimer] = useState(true);
  const [siteSurvey, setSiteSurvey] = useState(true);

  // Contact proposal form data
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', email: '', zip: '75034', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Resolve Active Visual references
  const activeColor = COLOR_PIPES.find(c => c.id === selectedColor) || COLOR_PIPES[0];
  const activeBackdrop = BACKDROPS.find(b => b.id === selectedBackdrop) || BACKDROPS[0];

  // Neon startup flicker simulation
  const handlePowerToggle = () => {
    if (!isPowerOn) {
      setIsFlickering(true);
      setIsPowerOn(true);
      
      setTimeout(() => {
        setIsPowerOn(false);
        setTimeout(() => {
          setIsPowerOn(true);
          setTimeout(() => {
            setIsPowerOn(false);
            setTimeout(() => {
              setIsPowerOn(true);
              setIsFlickering(false);
            }, 70);
          }, 50);
        }, 100);
      }, 90);
    } else {
      setIsPowerOn(false);
      setIsFlickering(false);
    }
  };

  // Glow Styling calculation
  const glowStyle = isPowerOn && inputText.trim().length > 0 ? {
    color: '#ffffff',
    textShadow: `0 0 ${4 * glowIntensity}px #fff, 0 0 ${10 * glowIntensity}px #fff, 0 0 ${20 * glowIntensity}px ${activeColor.outerGlow}, 0 0 ${30 * glowIntensity}px ${activeColor.outerGlow}, 0 0 ${40 * glowIntensity}px ${activeColor.outerGlow}`,
    WebkitTextStroke: '1px rgba(255,255,255,0.7)'
  } : {
    color: 'rgba(39, 39, 42, 0.8)',
    textShadow: '0 1px 1px rgba(0,0,0,0.8)',
    WebkitTextStroke: '1px rgba(0,0,0,0.4)'
  };

  // Real-time Pricing Calculations
  const priceBreakdown = useMemo(() => {
    const sType = SIGN_TYPES.find(t => t.id === selectedType) || SIGN_TYPES[0];
    const sMat = MATERIALS.find(m => m.id === selectedMaterial) || MATERIALS[0];
    const sLight = LIGHTING_MODES.find(l => l.id === selectedLighting) || LIGHTING_MODES[0];

    const sqFeet = widthFeet * heightFeet;
    
    // Fabrication cost
    const baseFab = sType.baseCost;
    const areaCost = sqFeet * sType.perSqFootCost * sMat.multiplier;
    const fabricationCost = Math.round(baseFab + areaCost);

    // Lighting Modules
    const lightingCost = Math.round(sqFeet * sLight.pricePerSqFt * sType.complexity);

    // Compliance & Permit Services
    const permitCost = permitFiling ? 350 : 0;
    const surveyCost = siteSurvey ? 120 : 0;
    const automationCost = photocellTimer ? 180 : 0;

    // Delivery & Professional Rigging / Installation
    const installBase = sType.id === 'monument-stone' ? 950 : 450;
    const installAreaMod = Math.round(sqFeet * 12 * sType.complexity);
    const installationCost = installBase + installAreaMod;

    const estimatedTotal = fabricationCost + lightingCost + permitCost + surveyCost + automationCost + installationCost;

    return {
      sqFeet,
      fabricationCost,
      lightingCost,
      complianceCost: permitCost + surveyCost + automationCost,
      installationCost,
      estimatedTotal
    };
  }, [selectedType, selectedMaterial, selectedLighting, widthFeet, heightFeet, permitFiling, photocellTimer, siteSurvey]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div id="interactive-led-viewer-component" className="max-w-[1550px] mx-auto w-full px-4 py-8 relative z-10 font-sans">
      
      {/* Intro Heading Row */}
      <div className="text-center mb-8">
        <span className="text-[10px] tracking-[0.4em] font-bold text-purple-400 uppercase font-mono block mb-2">
          ★ TWO-IN-ONE EXPERT SUITE
        </span>
        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase font-display">
          Custom Sign Design & Estimator Tool
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2 leading-relaxed">
          Design your custom storefront or interior sign in real-time, get an immediate, itemized commercial price estimate, and view standard architectural scale specifications instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side Tabbed Control Deck (5 Cols) */}
        <div className="lg:col-span-5 bg-[#0e0e12]/95 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div>
            
            {/* Tab Swappers */}
            <div className="flex border-b border-white/5 mb-5">
              <button
                id="tab-visuals-btn"
                onClick={() => setActiveTab('visual')}
                className={`flex-1 pb-3 text-[11px] font-bold tracking-wider uppercase border-b-2 text-center transition-all ${
                  activeTab === 'visual'
                    ? 'border-purple-500 text-purple-400 font-bold'
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}
              >
                🎨 Visual Design
              </button>
              <button
                id="tab-estimator-btn"
                onClick={() => setActiveTab('estimator')}
                className={`flex-1 pb-3 text-[11px] font-bold tracking-wider uppercase border-b-2 text-center transition-all ${
                  activeTab === 'estimator'
                    ? 'border-purple-500 text-purple-400 font-bold'
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}
              >
                💰 Cost Estimator
              </button>
            </div>

            {/* TAB 1: VISUAL DESIGN CONTROLS */}
            {activeTab === 'visual' && (
              <div className="space-y-4 animate-fade-in">
                {/* Custom input box */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block font-mono">
                    1. Type Your Business Name
                  </label>
                  <div className="relative">
                    <input
                      id="sim-custom-text-input"
                      type="text"
                      maxLength={14}
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value.toUpperCase())}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-xs text-white tracking-widest font-extrabold uppercase focus:outline-none focus:border-purple-500 font-display"
                      placeholder="GLOW"
                    />
                    <Type size={14} className="absolute right-4 top-3.5 text-purple-400 pointer-events-none" />
                  </div>
                  <span className="text-[9px] text-gray-500 font-mono leading-tight block">
                    *Maximum 14 characters recommended for realistic visual layouts.
                  </span>
                </div>

                {/* Color choosing tubes */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block font-mono">
                    2. Choose Your Neon Wavelength
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {COLOR_PIPES.map(color => (
                      <button
                        key={color.id}
                        id={`btn-color-${color.id}`}
                        onClick={() => setSelectedColor(color.id)}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                          selectedColor === color.id
                            ? 'border-purple-500/50 bg-purple-950/15 text-white'
                            : 'border-white/5 bg-white/[0.01] text-gray-400 hover:border-white/10'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color.outerGlow }} />
                        <span className="text-[10px] font-bold font-mono tracking-wide truncate">{color.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wall Backdrops */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block font-mono">
                    3. Choose a Wall Backdrop
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {BACKDROPS.map(back => (
                      <button
                        key={back.id}
                        id={`btn-backdrop-${back.id}`}
                        onClick={() => setSelectedBackdrop(back.id)}
                        className={`py-2 px-1 text-[9px] tracking-wider uppercase font-bold rounded-lg border text-center truncate transition-all ${
                          selectedBackdrop === back.id
                            ? 'bg-purple-950/20 border-purple-500/50 text-white font-extrabold'
                            : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {back.id}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lighting Fine tuning parameters */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                      <span>Neon Glow Intensity</span>
                      <span className="text-purple-400 font-bold">{Math.round(glowIntensity * 100)}%</span>
                    </div>
                    <input
                      id="glow-slider-combined"
                      type="range"
                      min="0.3"
                      max="1.0"
                      step="0.1"
                      value={glowIntensity}
                      onChange={(e) => setGlowIntensity(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="leading-none">
                      <span className="text-[10px] text-gray-400 font-mono block">Breathing Pulse Mode</span>
                    </div>
                    <button
                      id="btn-breathing-pulse-toggle"
                      type="button"
                      onClick={() => setIsBreathing(!isBreathing)}
                      className={`px-2 py-1 text-[9px] font-mono font-bold tracking-wider rounded-md border uppercase transition-all ${
                        isBreathing
                          ? 'border-purple-500 bg-purple-500/20 text-white'
                          : 'border-white/10 bg-white/5 text-gray-500'
                      }`}
                    >
                      {isBreathing ? 'Breathing ON' : 'Breathing OFF'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="leading-none">
                      <span className="text-[10px] text-gray-400 font-mono block">Human Scale Silhouette</span>
                    </div>
                    <button
                      id="btn-scale-toggle-combined"
                      type="button"
                      onClick={() => setShowHumanScale(!showHumanScale)}
                      className={`px-2 py-1 text-[9px] font-mono font-bold tracking-wider rounded-md border uppercase transition-all ${
                        showHumanScale
                          ? 'border-purple-500 bg-purple-500/20 text-white font-extrabold'
                          : 'border-white/10 bg-white/5 text-gray-500'
                      }`}
                    >
                      {showHumanScale ? 'Scale Active' : 'Show Scale'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: COST ESTIMATOR CONTROLS */}
            {activeTab === 'estimator' && (
              <div className="space-y-4 animate-fade-in">
                
                {/* 1. Sign Type selection dropdown */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block font-mono">
                    1. Select Sign Category
                  </label>
                  <select
                    id="estimator-sign-type-dropdown"
                    value={selectedType}
                    onChange={(e) => {
                      setSelectedType(e.target.value);
                      // Sync lighting / settings if needed
                      if (e.target.value === 'monument-stone') {
                        setSelectedLighting('none');
                        setWidthFeet(10);
                        setHeightFeet(6);
                      } else {
                        setSelectedLighting('standard-led');
                      }
                    }}
                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer font-mono"
                  >
                    {SIGN_TYPES.map(type => (
                      <option key={type.id} value={type.id}>
                        {type.name.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Dimensions Sliders */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                      <span>Width</span>
                      <span className="text-purple-400 font-bold">{widthFeet} Ft</span>
                    </div>
                    <input
                      id="estimator-width-slider"
                      type="range"
                      min="4"
                      max="32"
                      step="1"
                      value={widthFeet}
                      onChange={(e) => setWidthFeet(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                      <span>Height</span>
                      <span className="text-purple-400 font-bold">{heightFeet} Ft</span>
                    </div>
                    <input
                      id="estimator-height-slider"
                      type="range"
                      min="1.5"
                      max="8"
                      step="0.5"
                      value={heightFeet}
                      onChange={(e) => setHeightFeet(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                  </div>
                </div>

                {/* 3. Materials Finish Selector */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block font-mono">
                    2. Select Structural Finish
                  </label>
                  <select
                    id="estimator-material-dropdown"
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer font-mono"
                  >
                    {MATERIALS.map(m => (
                      <option key={m.id} value={m.id}>
                        {m.name.toUpperCase()} {m.multiplier !== 1.0 ? `(x${m.multiplier} Cost)` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Lighting mode Selector */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block font-mono">
                    3. Select Lighting Type
                  </label>
                  <select
                    id="estimator-lighting-dropdown"
                    value={selectedLighting}
                    onChange={(e) => setSelectedLighting(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer font-mono"
                  >
                    {LIGHTING_MODES.map(l => (
                      <option key={l.id} value={l.id}>
                        {l.name.toUpperCase()} {l.pricePerSqFt > 0 ? `(+$${l.pricePerSqFt}/sqft)` : '(Non-Illuminated)'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 5. Services & compliance toggle check boxes */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono block">
                    4. Professional Add-Ons
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      id="chk-permit-combined"
                      type="button"
                      onClick={() => setPermitFiling(!permitFiling)}
                      className={`py-1.5 px-2 rounded border text-[9px] font-mono font-bold transition-all ${
                        permitFiling ? 'border-purple-500 bg-purple-500/15 text-white' : 'border-white/5 bg-white/[0.01] text-gray-500'
                      }`}
                    >
                      Permit filing
                    </button>
                    <button
                      id="chk-timer-combined"
                      type="button"
                      onClick={() => setPhotocellTimer(!photocellTimer)}
                      className={`py-1.5 px-2 rounded border text-[9px] font-mono font-bold transition-all ${
                        photocellTimer ? 'border-purple-500 bg-purple-500/15 text-white' : 'border-white/5 bg-white/[0.01] text-gray-500'
                      }`}
                    >
                      Auto Sensor
                    </button>
                    <button
                      id="chk-survey-combined"
                      type="button"
                      onClick={() => setSiteSurvey(!siteSurvey)}
                      className={`py-1.5 px-2 rounded border text-[9px] font-mono font-bold transition-all ${
                        siteSurvey ? 'border-purple-500 bg-purple-500/15 text-white' : 'border-white/5 bg-white/[0.01] text-gray-500'
                      }`}
                    >
                      Site Survey
                    </button>
                  </div>
                </div>

                {/* Local planning code warning panel */}
                <div className="p-2 bg-purple-950/20 border border-purple-500/10 rounded-lg text-[9px] font-mono text-gray-400">
                  {selectedType === 'monument-stone' && heightFeet > 7.2 ? (
                    <span className="text-amber-400">⚠️ zoning limit: Frisco code limits monument heights to 7.2ft. Variance review required.</span>
                  ) : (
                    <span>✅ zoning aligned: Fits standard commercial zoning outlines for North Texas municipalities.</span>
                  )}
                </div>

              </div>
            )}
          </div>

          {/* Ballast Switch */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-between">
            <div className="leading-tight">
              <span className="text-[11px] text-white uppercase font-bold block">Low-Voltage controller</span>
              <span className="text-[9px] text-gray-500 font-mono">
                {isFlickering ? 'Starting ballast...' : isPowerOn ? 'Circuit Active' : 'Circuit Idle'}
              </span>
            </div>
            <motion.button
              id="ballast-switch-btn"
              onClick={handlePowerToggle}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase rounded-full border transition-all ${
                isPowerOn
                  ? 'bg-green-500/20 border-green-500/40 text-green-300 shadow-[0_0_12px_rgba(34,197,94,0.15)]'
                  : 'bg-red-500/20 border-red-500/30 text-red-300'
              }`}
            >
              {isFlickering ? '⚡ FLICKERING...' : isPowerOn ? '● LIGHTS ON' : '○ LIGHTS OFF'}
            </motion.button>
          </div>
        </div>

        {/* Right Preview Pane & Dynamic Quote Receipt Ledger (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          
          {/* Visual Sign Simulator display box */}
          <div className="flex-1 min-h-[350px] relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-between">
            
            {/* Backdrop backgrounds */}
            <div className={`absolute inset-0 transition-all duration-500 ${activeBackdrop.bStyle} z-0`} />

            {/* Bounded Sign Mounting Framework */}
            <div className="absolute inset-0 bg-transparent flex items-center justify-center p-6 z-10">
              
              {/* Backing metal alignment frame - scaled dynamically with widthFeet & heightFeet */}
              <div 
                className={`absolute transition-all duration-300 flex items-center justify-center ${
                  selectedType === 'monument-stone'
                    ? 'bottom-0 bg-[#25252d]/90 border-t-2 border-x border-neutral-600 rounded-t-lg shadow-xl'
                    : selectedType === 'lightbox-cabinet'
                      ? 'bg-black/90 border border-yellow-500/20 rounded-xl shadow-lg shadow-yellow-500/5'
                      : 'border-b border-zinc-800/80'
                }`}
                style={
                  selectedType === 'monument-stone'
                    ? {
                        width: `${Math.min(480, Math.max(160, widthFeet * 16))}px`,
                        height: `${Math.min(180, Math.max(80, heightFeet * 18))}px`,
                      }
                    : selectedType === 'lightbox-cabinet'
                      ? {
                          width: `${Math.min(480, Math.max(160, widthFeet * 14))}px`,
                          height: `${Math.min(180, Math.max(60, heightFeet * 16))}px`,
                        }
                      : {
                          width: '90%',
                          height: '2px',
                        }
                }
              >
                {/* Visual accents for stone monument texture */}
                {selectedType === 'monument-stone' && (
                  <div className="absolute inset-0 bg-stone-masonry opacity-20 pointer-events-none" />
                )}
                
                {/* Structural studs for neon brackets */}
                {selectedType !== 'monument-stone' && selectedType !== 'lightbox-cabinet' && (
                  <>
                    <div className="absolute left-4 w-1 h-5 bg-zinc-700 border border-zinc-900" />
                    <div className="absolute right-4 w-1 h-5 bg-zinc-700 border border-zinc-900" />
                    <div className="absolute left-1/3 w-1 h-5 bg-zinc-700 border border-zinc-900" />
                    <div className="absolute right-1/3 w-1 h-5 bg-zinc-700 border border-zinc-900" />
                  </>
                )}
              </div>

              {/* Glowing Custom Sign text label */}
              <div className="text-center select-none z-20 py-8 relative">
                <motion.span
                  key={`${isPowerOn}-${selectedColor}-${inputText}-${selectedType}`}
                  initial={{ scale: 0.96, opacity: isPowerOn ? 0.3 : 1 }}
                  animate={{
                    scale: isPowerOn && isBreathing ? [0.99, 1.01, 0.99] : 1,
                    opacity: isPowerOn && isBreathing ? [0.85, 1.0, 0.85] : 1,
                  }}
                  transition={
                    isPowerOn && isBreathing
                      ? { repeat: Infinity, duration: 3, ease: 'easeInOut' }
                      : { type: 'spring', stiffness: 400, damping: 20 }
                  }
                  className="inline-block text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-[0.3em] pl-[0.3em] select-none uppercase transition-all duration-300"
                  style={glowStyle}
                >
                  {inputText.trim() || 'GLOW'}
                </motion.span>

                {/* Subtext tags inside illuminated cabinets */}
                {selectedType === 'lightbox-cabinet' && (
                  <div className="text-[8px] font-mono text-yellow-400/80 tracking-[0.2em] uppercase mt-2">
                    LUMINOUS OUTLET
                  </div>
                )}

                {/* Neon Glass loop clips */}
                {isPowerOn && inputText.trim().length > 0 && selectedType === 'neon-acrylic' && (
                  <div className="absolute -bottom-4 inset-x-0 mx-auto flex justify-center gap-8 text-[7px] text-purple-400 font-mono opacity-85 animate-pulse">
                    <span>⚡ HAND-BENT SILICONE NEON WAVE</span>
                    <span>12V LOW VOLTAGE BALLAST</span>
                  </div>
                )}
              </div>

              {/* Human Silhouette Scale overlaid at bottom left */}
              {showHumanScale && (
                <div 
                  className="absolute bottom-0 left-[8%] flex flex-col items-center z-30 animate-fade-in"
                  style={{ height: '96px', width: '20px' }}
                >
                  {/* Styled human node indicator */}
                  <div className="w-3 h-3 rounded-full bg-purple-500/40 border border-purple-400/60 mb-0.5 shadow-[0_0_8px_rgba(168,85,247,0.3)]" />
                  <div className="w-1 h-12 bg-gradient-to-b from-purple-500/30 to-purple-500/10 border-x border-t border-purple-400/40 rounded-t" />
                  <div className="flex gap-1.5 mt-auto">
                    <div className="w-0.5 h-8 bg-purple-500/10 border-x border-purple-400/10" />
                    <div className="w-0.5 h-8 bg-purple-500/10 border-x border-purple-400/10" />
                  </div>
                  <div className="absolute top-2.5 text-[6px] font-mono text-purple-300 uppercase tracking-wider leading-none text-center font-extrabold bg-black/50 px-1 py-0.5 rounded border border-white/5 whitespace-nowrap">
                    Human (6ft)
                  </div>
                </div>
              )}
            </div>

            {/* Bottom metadata tags inside visual display */}
            <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 text-[8px] text-gray-400 font-mono bg-black/80 backdrop-blur-md border border-white/5 py-1 px-2.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping" />
              <span>DIMENSIONS: {widthFeet}ft W x {heightFeet}ft H ({priceBreakdown.sqFeet} SQ.FT)</span>
            </div>

            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 font-mono text-[8px] text-gray-400 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/5">
              <span>Category: {SIGN_TYPES.find(t => t.id === selectedType)?.name}</span>
            </div>

            {/* Contact Request Proposal Overlay Drawer */}
            <AnimatePresence>
              {showProposalForm && (
                <motion.div 
                  initial={{ opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                  className="absolute inset-0 bg-[#0e0e12]/95 backdrop-blur-md z-40 p-6 flex flex-col justify-between overflow-y-auto"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="text-purple-400 animate-spin" size={14} />
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                        Free Engineering Blueprint & Proposal
                      </span>
                    </div>
                    <button 
                      id="close-proposal-drawer"
                      onClick={() => setShowProposalForm(false)}
                      className="text-gray-500 hover:text-white text-xs font-mono px-2 py-0.5 rounded border border-white/5 bg-white/5"
                    >
                      Close [X]
                    </button>
                  </div>

                  {!formSubmitted ? (
                    <form id="drawer-proposal-form" onSubmit={handleSubmitQuote} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-400 uppercase">Contact Name</label>
                          <input 
                            type="text" 
                            name="name" 
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-black border border-white/10 rounded-lg p-2 text-xs text-white" 
                            placeholder="Alex Thorne" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-400 uppercase">Company Name</label>
                          <input 
                            type="text" 
                            name="company" 
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full bg-black border border-white/10 rounded-lg p-2 text-xs text-white" 
                            placeholder="Frisco Retail Partners" 
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-400 uppercase">Phone Number</label>
                          <input 
                            type="tel" 
                            name="phone" 
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full bg-black border border-white/10 rounded-lg p-2 text-xs text-white" 
                            placeholder="(469) 555-0199" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-400 uppercase">Email Address</label>
                          <input 
                            type="email" 
                            name="email" 
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-black border border-white/10 rounded-lg p-2 text-xs text-white" 
                            placeholder="alex@frisco.com" 
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-gray-400 uppercase">Delivery / Install Zip Code</label>
                        <input 
                          type="text" 
                          name="zip" 
                          required
                          value={formData.zip}
                          onChange={handleInputChange}
                          className="w-full bg-black border border-white/10 rounded-lg p-2 text-xs text-white" 
                          placeholder="75034" 
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-gray-400 uppercase">Additional Structural / Design Requests</label>
                        <textarea 
                          name="message" 
                          rows={2}
                          value={formData.message}
                          onChange={handleInputChange}
                          className="w-full bg-black border border-white/10 rounded-lg p-2 text-xs text-white" 
                          placeholder="Include custom vector SVG logo path, double steel poles..." 
                        />
                      </div>

                      <div className="pt-2">
                        <span className="text-[9px] text-gray-500 font-mono block mb-2 leading-snug">
                          *Includes: Itemized budget, free site-survey dispatch, and municipal code analysis for Frisco and surrounding regions.
                        </span>
                        <button
                          id="btn-submit-proposal-form"
                          type="submit"
                          className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold font-mono uppercase tracking-wider rounded-xl border border-purple-400/20 shadow-lg"
                        >
                          Submit Design Configuration
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-8">
                      <div className="p-4 bg-purple-950/40 border border-purple-500/20 text-purple-400 rounded-full animate-bounce">
                        <ShieldCheck size={36} />
                      </div>
                      <div>
                        <h4 className="text-white font-extrabold text-lg uppercase tracking-wide">Design Configuration Sent!</h4>
                        <p className="text-gray-400 text-xs mt-1 max-w-md mx-auto leading-relaxed font-sans">
                          Thank you, <strong className="text-white">{formData.name}</strong>. Your custom specifications (<strong className="text-white">{inputText}</strong> - {widthFeet}ft x {heightFeet}ft {SIGN_TYPES.find(t => t.id === selectedType)?.name}) have been submitted directly to our Frisco-local engineering showroom.
                        </p>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-[10px] font-mono text-gray-500 leading-normal">
                        Our master signwrights will reach out to you within 2 business hours with a formal proposal and initial vector layouts.
                      </div>
                      <button
                        id="btn-proposal-reset"
                        onClick={() => {
                          setFormSubmitted(false);
                          setShowProposalForm(false);
                        }}
                        className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-mono text-purple-300 hover:text-white transition-all uppercase"
                      >
                        Design Another Sign
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Combined Dynamic Quote Ledger Receipt Panel */}
          <div className="bg-[#121217]/95 border border-white/10 rounded-2xl p-5 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Left Ledger: micro items */}
            <div className="flex-1 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <Calculator size={12} className="text-purple-400" />
                <span className="text-[10px] font-mono tracking-wider font-bold text-gray-400 uppercase">
                  Itemized Cost Ledger
                </span>
              </div>

              <div className="grid grid-cols-2 gap-y-1 text-[9px] font-mono text-gray-500">
                <div className="flex items-center gap-1">
                  <span>• Fabrication:</span>
                  <span className="text-white font-bold">${priceBreakdown.fabricationCost.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>• LEDs / Lighting:</span>
                  <span className="text-white font-bold">${priceBreakdown.lightingCost.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>• Permits & Compliance:</span>
                  <span className="text-white font-bold">${priceBreakdown.complianceCost.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>• Rigging / Install:</span>
                  <span className="text-white font-bold">${priceBreakdown.installationCost.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Right Ledger: Total Investment & Action Button */}
            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4 shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
              
              <div className="text-right">
                <span className="text-[8px] tracking-wider text-purple-400 font-mono block uppercase">Estimated Investment</span>
                <span className="text-2xl font-black text-white font-mono tracking-tight glow-text leading-none">
                  ${priceBreakdown.estimatedTotal.toLocaleString()}
                </span>
                <span className="block text-[8px] text-gray-500 font-mono mt-0.5">
                  Includes full 5yr warranty
                </span>
              </div>

              <button
                id="btn-drawer-trigger-proposal"
                onClick={() => setShowProposalForm(true)}
                className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[10px] font-bold font-mono tracking-widest uppercase rounded-xl border border-purple-400/20 shadow-lg shadow-purple-600/10 flex items-center gap-2 transition-all duration-300 transform hover:scale-[1.02]"
              >
                <Sparkles size={11} className="text-purple-300" />
                <span>Request Quote</span>
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
