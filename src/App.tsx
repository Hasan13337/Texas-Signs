import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle,
  Clock,
  ExternalLink,
  ChevronDown,
  Building,
  Sparkles,
  Award,
  Layers,
  ArrowUpRight,
  Mail,
  ShieldAlert,
  Menu,
  X
} from 'lucide-react';

import ParticleCanvas from './components/ParticleCanvas';
import FloatingControlDeck from './components/FloatingControlDeck';
import HorizontalShowcase from './components/HorizontalShowcase';
import InteractiveSignViewer from './components/InteractiveSignViewer';
import QuoteCalculator from './components/QuoteCalculator';

import ServicePage from './components/ServicePage';
import GalleryPage from './components/GalleryPage';
import ContactPage from './components/ContactPage';
import IndoorSignagePage from './components/IndoorSignagePage';
import OutdoorSignagePage from './components/OutdoorSignagePage';
import VehicleWrapsPage from './components/VehicleWrapsPage';
import CustomSignsPage from './components/CustomSignsPage';

import { LANDING_SERVICES } from './data/services';
import { DesignConfig } from './types';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  effectType?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'blur-fade';
}

function Reveal({ 
  children, 
  delay = 0, 
  y, 
  x = 0, 
  scale = 1, 
  effectType = 'fade-up' 
}: RevealProps) {
  let initialY = y !== undefined ? y : 20;
  let initialX = x;
  let initialScale = scale;
  let initialFilter = 'blur(6px)';

  if (effectType === 'fade-down') {
    initialY = y !== undefined ? y : -25;
    initialX = 0;
  } else if (effectType === 'fade-left') {
    initialY = 0;
    initialX = 35;
  } else if (effectType === 'fade-right') {
    initialY = 0;
    initialX = -35;
  } else if (effectType === 'zoom-in') {
    initialY = 15;
    initialX = 0;
    initialScale = 0.94;
    initialFilter = 'blur(4px)';
  } else if (effectType === 'blur-fade') {
    initialY = 0;
    initialX = 0;
    initialScale = 0.99;
    initialFilter = 'blur(12px)';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: initialY, x: initialX, scale: initialScale, filter: initialFilter }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-70px 0px -70px 0px" }}
      transition={{
        type: 'spring',
        damping: 26,
        stiffness: 100,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const getNormalizedRoute = (rawRoute: string): string => {
    const cleanRoute = rawRoute.replace(/\/$/, ""); // remove trailing slash
    if (cleanRoute === "" || cleanRoute === "/" || cleanRoute === "/index.html") {
      return "/";
    }
    const serviceKey = cleanRoute.replace(/^\//, "");
    if (
      cleanRoute === "/gallery" || 
      cleanRoute === "/contact" || 
      cleanRoute === "/indoor-signage" || 
      cleanRoute === "/outdoor-signage" ||
      cleanRoute === "/vehicle-wraps" ||
      cleanRoute === "/custom-signs"
    ) {
      return cleanRoute;
    }
    if (Object.keys(LANDING_SERVICES).includes(serviceKey)) {
      return cleanRoute;
    }
    return "/";
  };

  const [currentRoute, setCurrentRoute] = useState<string>('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeHomeSection, setActiveHomeSection] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  
  // Custom cursor states
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorHovered, setCursorHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!cursorVisible) setCursorVisible(true);
    };
    
    const handleMouseLeave = () => {
      setCursorVisible(false);
    };
    
    const handleMouseEnter = () => {
      setCursorVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const handleInteractionHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, input, select, textarea, [role="button"], .interactive-cursor');
      setCursorHovered(!!isInteractive);
    };

    window.addEventListener('mouseover', handleInteractionHover);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleInteractionHover);
    };
  }, [cursorVisible]);

  // Navigation drop downs states
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Core open template design state (inherited from initial theme)
  const [config, setConfig] = useState<DesignConfig>({
    preset: 'neon-rainbow',
    particleCount: 1400,
    rotationSpeed: 0.9,
    glowingEnabled: true,
    letterSpacing: 'tracking-widest',
    fontFamily: 'font-display',
    flowSpeed: 1.2,
    helixRadius: 280,
    depthScale: 1.0,
    noiseIntensity: 0.5,
  });

  // Synchronize CSS custom theme variables with selected Particle Swirl Preset
  useEffect(() => {
    const root = document.documentElement;
    const presetsData: Record<string, Record<string, string>> = {
      'neon-rainbow': {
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
      },
      'sunset-fire': {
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
      },
      'emerald-wave': {
        '--theme-primary-300': '#6ee7b7',
        '--theme-primary-400': '#34d399',
        '--theme-primary-500': '#10b981',
        '--theme-primary-600': '#059669',
        '--theme-primary-950': '#022c22',
        '--theme-secondary-600': '#0d9488',
        '--theme-secondary-500': '#14b8a6',
        '--theme-secondary-400': '#2dd4bf',
        '--theme-secondary-300': '#5eead4',
        '--theme-secondary-200': '#99f6e4',
        '--theme-secondary-950': '#115e59',
        '--glow-rgb': '16, 185, 129',
      },
      'cosmic-sapphire': {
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
      },
    };

    const activePreset = presetsData[config.preset] || presetsData['neon-rainbow'];
    Object.entries(activePreset).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  }, [config.preset]);

  // Client Router popstate listener
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentRoute(getNormalizedRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    // Set initial route
    setCurrentRoute(getNormalizedRoute(window.location.pathname));

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Safe navigation helper
  const navigate = (path: string) => {
    window.history.pushState(null, '', path);
    setCurrentRoute(getNormalizedRoute(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveDropdown(null);
  };

  // Scroll position monitor on homepage only
  useEffect(() => {
    if (currentRoute !== '/') return;

    const handleScroll = () => {
      const { scrollY, innerHeight } = window;
      const totalHeight = document.documentElement.scrollHeight - innerHeight;
      const progress = totalHeight > 0 ? scrollY / totalHeight : 0;
      setScrollProgress(progress);

      // Determine active home section visually
      const sections = ['hero', 'featured', 'why-us', 'service-areas', 'get-quote'];
      const currentScrollMiddle = scrollY + innerHeight / 2;

      for (let i = 0; i < sections.length; i++) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (currentScrollMiddle >= offsetTop && currentScrollMiddle < offsetTop + offsetHeight) {
            setActiveHomeSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute]);

  // Handle smooth section scroll on Home page
  const scrollToHomeSection = (sectionId: string) => {
    if (sectionId === 'indoor') {
      navigate('/indoor-signage');
      return;
    }
    if (sectionId === 'outdoor') {
      navigate('/outdoor-signage');
      return;
    }
    if (currentRoute !== '/') {
      window.history.pushState(null, '', '/');
      setCurrentRoute('/');
      // Timeout to wait for home component render before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setActiveDropdown(null);
  };

  // 3D Particle morph index solver based on route
  const getBackgroundSectionIndex = (): number => {
    if (currentRoute === '/') {
      // Map 0-6 home sections directly to 3D particle morph slots (0-4)
      const sectionMorphMap: Record<number, number> = {
        0: 0, // Hero Section -> Double Helix Ribbon
        1: 3, // Indoor Signage Solution -> Spinning Dome / DFW orbital grid
        2: 1, // Outdoor Signage Solutions -> Horizontal dense sweeping grid
        3: 2, // Featured Projects -> Swirling twisted torus ring
        4: 2, // Why Choose Us -> Swirling twisted torus ring
        5: 3, // Service Areas -> Spinning Dome / DFW orbital grid
        6: 4, // Contact / Get Quote -> Elegant edge frame columns
      };
      return sectionMorphMap[activeHomeSection] ?? 0;
    }
    if (currentRoute === '/gallery') return 2; // Swirling torus morph
    if (currentRoute === '/contact') return 4; // Parallel twisting limits
    if (currentRoute === '/indoor-signage') return 3; // Spinning Dome
    if (currentRoute === '/outdoor-signage') return 1; // Sweeping grid
    if (currentRoute === '/vehicle-wraps') return 2; // Swirling torus morph
    if (currentRoute === '/custom-signs') return 1; // Sweeping grid
    // Service landing pages
    if (currentRoute.includes('monument')) return 1;
    if (currentRoute.includes('channel')) return 0;
    if (currentRoute.includes('storefront')) return 1;
    if (currentRoute.includes('vehicle')) return 2;
    return 3; // Bubble dome configuration default
  };

  return (
    <div className={`relative min-h-screen ${config.fontFamily} bg-[#0a0a0c] text-white selection:bg-purple-600 selection:text-white overflow-x-hidden custom-cursor-enabled`}>
      
      {/* 3D Particle Ribbon Background Canvas (Always loaded in back) */}
      <ParticleCanvas 
        config={config} 
        activeSection={getBackgroundSectionIndex()} 
        scrollProgress={currentRoute === '/' ? scrollProgress : 0.5} 
      />

      {/* GLOBAL SITEMAP HEADER */}
      <header
        id="app-global-header"
        className="fixed top-0 inset-x-0 h-20 bg-black/85 backdrop-blur-md z-50 px-4 md:px-12 flex items-center justify-between border-b border-white/5"
      >
        {/* Left Side: Brand Logo */}
        <div 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 cursor-pointer select-none"
          id="logo-brand-container"
        >
          <div className="flex flex-col">
            <span className="text-sm md:text-base font-black tracking-[0.2em] font-display text-white transition-all hover:text-purple-300">
              TEXAS SIGNS INC.
            </span>
            <span className="text-[9px] text-purple-400 font-mono tracking-widest font-bold uppercase block">
              ★ Custom Signs & Storefront Displays
            </span>
          </div>
        </div>

        {/* Middle: Custom Navigation Menu Dropdowns */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono font-bold tracking-widest uppercase">
          {/* Home option */}
          <button
            id="nav-btn-home"
            onClick={() => navigate('/')}
            className={`transition-colors hover:text-purple-300 ${currentRoute === '/' ? 'text-purple-400' : 'text-gray-300'}`}
          >
            Home
          </button>

          {/* Services option with detailed dropdown submenu */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              id="nav-btn-services-dropdown"
              className={`flex items-center gap-1 transition-colors hover:text-purple-300 focus:outline-none py-4 ${
                currentRoute !== '/' && currentRoute !== '/gallery' && currentRoute !== '/contact' ? 'text-purple-400' : 'text-gray-300'
              }`}
            >
              <span>Services</span>
              <ChevronDown size={11} className={`transform transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>

            {/* Services Floating Dropdown Block */}
            <AnimatePresence>
              {activeDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 -translate-x-1/2 top-14 w-[980px] bg-[#07070a]/98 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] grid grid-cols-4 gap-6 z-50 text-left normal-case tracking-normal"
                >
                  {/* Column 1: Indoor Signage */}
                  <div className="space-y-3">
                    <div 
                      onClick={() => navigate('/indoor-signage')}
                      className="text-xs font-mono font-black tracking-wider uppercase text-purple-400 border-b border-white/5 pb-1.5 cursor-pointer hover:text-purple-300 flex items-center gap-1.5"
                    >
                      <span>🚪 Indoors</span>
                      <span className="text-[9px] text-zinc-500 font-normal">Sitemap</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-400 font-sans">
                      <li>
                        <button onClick={() => navigate('/lobby-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🚪 Lobby & Office Signs
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/wayfinding-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🧭 Wayfinding & Directories
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/ada-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          ♿ ADA Compliant Braille
                        </button>
                      </li>
                      <li className="text-[10px] text-zinc-650 pl-1 font-mono font-medium leading-normal">
                        + Wall Murals, Room ID, Safety Signs, Floor Graphics
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: Outdoor Signage */}
                  <div className="space-y-3">
                    <div 
                      onClick={() => navigate('/outdoor-signage')}
                      className="text-xs font-mono font-black tracking-wider uppercase text-teal-400 border-b border-white/5 pb-1.5 cursor-pointer hover:text-teal-300 flex items-center gap-1.5"
                    >
                      <span>🏛 Outside</span>
                      <span className="text-[9px] text-zinc-500 font-normal">Sitemap</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-400 font-sans">
                      <li>
                        <button onClick={() => navigate('/channel-letter-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🅰 Channel Letter Signs
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/monument-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🏛 Limestone Monuments
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/storefront-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🏬 Storefront & Facades
                        </button>
                      </li>
                      <li className="text-[10px] text-zinc-650 pl-1 font-mono font-medium leading-normal">
                        + Pylons, Cabinets, A-Frames, Flags, Awning Signs
                      </li>
                    </ul>
                  </div>

                  {/* Column 3: Vehicle Wraps */}
                  <div className="space-y-3">
                    <div 
                      onClick={() => navigate('/vehicle-wraps')}
                      className="text-xs font-mono font-black tracking-wider uppercase text-orange-400 border-b border-white/5 pb-1.5 cursor-pointer hover:text-orange-300 flex items-center gap-1.5"
                    >
                      <span>🚚 Vehicle Wraps</span>
                      <span className="text-[9px] text-zinc-500 font-normal">Sitemap</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-400 font-sans">
                      <li>
                        <button onClick={() => navigate('/vehicle-wraps')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🚗 Custom Car & Van Wraps
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/vehicle-wraps')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🚚 Commercial Fleet Systems
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/vehicle-wraps')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🛥 Marine & Boat Wraps
                        </button>
                      </li>
                      <li className="text-[10px] text-zinc-650 pl-1 font-mono font-medium leading-normal">
                        + Window Films, Magnets, Graphics, Lettering
                      </li>
                    </ul>
                  </div>

                  {/* Column 4: Custom Signs */}
                  <div className="space-y-3">
                    <div 
                      onClick={() => navigate('/custom-signs')}
                      className="text-xs font-mono font-black tracking-wider uppercase text-sky-400 border-b border-white/5 pb-1.5 cursor-pointer hover:text-sky-300 flex items-center gap-1.5"
                    >
                      <span>✨ Custom Signs</span>
                      <span className="text-[9px] text-zinc-500 font-normal">Sitemap</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-400 font-sans">
                      <li>
                        <button onClick={() => navigate('/custom-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          💎 Acrylic & Wood Signs
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/custom-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          🎪 Trade Show Displays
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigate('/custom-signs')} className="hover:text-white transition-colors block py-0.5 text-left w-full">
                          ⛺ Custom Canopy Tents
                        </button>
                      </li>
                      <li className="text-[10px] text-zinc-650 pl-1 font-mono font-medium leading-normal">
                        + Banners, Decals, Backdrops, Tablecovers, Displays
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Projects and Gallery with dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('projects')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              id="nav-btn-projects-dropdown"
              className={`flex items-center gap-1 transition-colors hover:text-purple-300 focus:outline-none py-4 ${
                currentRoute === '/gallery' ? 'text-purple-400' : 'text-gray-300'
              }`}
            >
              <span>Projects</span>
              <ChevronDown size={11} className={`transform transition-transform ${activeDropdown === 'projects' ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {activeDropdown === 'projects' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-14 w-44 bg-[#0c0c10] border border-white/10 rounded-xl p-3 shadow-2xl z-50 text-left normal-case tracking-normal"
                >
                  <button
                    onClick={() => navigate('/gallery')}
                    className="w-full text-xs font-mono font-black text-gray-300 hover:text-white p-2.5 rounded-lg text-left block hover:bg-white/5"
                  >
                    🖼 Portfolio Gallery
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact option */}
          <button
            id="nav-btn-contact"
            onClick={() => navigate('/contact')}
            className={`transition-colors hover:text-purple-300 ${currentRoute === '/contact' ? 'text-purple-400' : 'text-gray-300'}`}
          >
            Contact
          </button>
        </nav>

        {/* Right CTA Actions and contact */}
        <div className="flex items-center gap-4">
          <a
            href="tel:2146236635"
            className="hidden lg:flex items-center gap-1.5 text-xs text-gray-300 font-mono hover:text-white transition-colors"
          >
            <Phone size={12} className="text-purple-400" />
            <span>(214) 623-6635</span>
          </a>
          <a
            id="header-btn-get-quote"
            href="mailto:rep@example.com"
            className="glow-btn flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 rounded-lg text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all duration-300 active:scale-95 cursor-pointer decoration-none"
          >
            <span>Speak to a Rep</span>
          </a>
        </div>
      </header>

      {/* CONDITIONAL SUBPAGE ROUTING SYSTEM */}
      <main className="relative w-full z-10 min-h-screen">
        <AnimatePresence mode="wait">
          {/* HOMEPAGE VIEW FRAME */}
          {currentRoute === '/' && (
            <motion.div
              key="route-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              
              {/* HOMEPAGE STORY INTERNAL STRUCTURING */}

              {/* 1. Hero Section */}
              <section
                id="hero"
                className="min-h-screen w-full flex items-center justify-center relative px-6 md:px-16 lg:px-24 py-28 lg:py-36 xl:py-44"
              >
                <div className="max-w-[1550px] mx-auto text-center space-y-12 lg:space-y-16 relative z-10 pt-10">
                  <Reveal delay={0.15} effectType="zoom-in">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-purple-300 uppercase">
                      <Zap size={10} className="text-purple-400 animate-pulse" />
                      <span>PROFESSIONAL SIGNS IN TEXAS</span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.25} effectType="blur-fade">
                    <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[0.9] text-white uppercase font-display select-none">
                      CUSTOM <br className="hidden sm:block" />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-200 to-indigo-500 glow-text">
                        SIGNS
                      </span>{' '}
                      IN FRISCO
                    </h1>
                  </Reveal>

                  <Reveal delay={0.35} effectType="zoom-in">
                    <p className="text-gray-300 text-sm md:text-xl max-w-4xl mx-auto leading-relaxed font-sans">
                      Code-compliant, architectural signage engineered for North Texas brands.
                    </p>
                  </Reveal>

                  <Reveal delay={0.45} effectType="fade-up" y={20}>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                      <button
                        id="home-hero-btn-quote"
                        onClick={() => scrollToHomeSection('get-quote')}
                        className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs tracking-widest rounded-xl transition-all uppercase shadow-[0_4px_20px_rgba(147,51,234,0.3)] hover:scale-102 active:scale-98"
                      >
                        Get a Price Estimate
                      </button>
                      <button
                        id="home-hero-btn-portfolio"
                        onClick={() => navigate('/gallery')}
                        className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold text-xs tracking-widest rounded-xl transition-all uppercase flex items-center justify-center gap-2"
                      >
                        <span>Explore Gallery Portfolio</span>
                        <ArrowRight size={14} className="text-purple-400" />
                      </button>
                    </div>
                  </Reveal>

                  <div className="flex justify-center pt-16 animate-bounce">
                    <button
                      onClick={() => scrollToHomeSection('featured')}
                      className="p-3.5 bg-neutral-900/60 border border-white/5 hover:border-white/10 rounded-full"
                    >
                      <ChevronDown size={20} className="text-purple-300" />
                    </button>
                  </div>
                </div>
              </section>

              {/* 4. Featured Projects Section */}
              <section
                id="featured"
                className="pt-16 md:pt-24 pb-4 bg-black/10 border-t border-white/5 relative"
              >
                <div className="max-w-[1550px] mx-auto px-4 md:px-12 lg:px-24 xl:px-32">
                  {/* Slide Carousel Showcase */}
                  <HorizontalShowcase />
                  
                  <div className="text-center pt-4">
                    <button
                      id="btn-goto-full-gallery"
                      onClick={() => navigate('/gallery')}
                      className="inline-flex items-center gap-2 px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/25 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all"
                    >
                      <span>Explore Our Full Portfolio Gallery</span>
                      <ArrowRight size={14} className="text-purple-400" />
                    </button>
                  </div>
                </div>
              </section>

              {/* 5. Why Texas Signs Section */}
              <section
                id="why-us"
                className="pt-12 pb-24 lg:pb-32 xl:pb-40 px-4 md:px-12 lg:px-24 xl:px-32 bg-black/50 border-t border-white/5 relative"
              >
                <div className="max-w-[1550px] mx-auto">
                  <Reveal delay={0.1}>
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                      <span className="text-[10px] tracking-[0.4em] font-semibold text-purple-400 uppercase font-mono block">
                        ✦ IN-HOUSE FABRICATION CAPABILITIES
                      </span>
                      <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white uppercase">
                        The Texas Signs Standard
                      </h2>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                        We don't outsource. Every step of your sign fabrication is handled at our local facilities under strict quality controls:
                      </p>
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-left mb-16">
                    <Reveal delay={0.15} y={20}>
                      <div className="flex gap-4 h-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 p-5 rounded-2xl transition-all duration-300 hover:border-purple-500/20 hover:translate-y-[-2px] group">
                        <div className="p-2 bg-purple-950/20 border border-purple-500/20 text-purple-400 group-hover:text-white group-hover:bg-purple-600/20 rounded-xl shrink-0 h-fit transition-colors">
                          <ShieldCheck size={18} />
                        </div>
                        <div>
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wide text-white">Full City Permitting Aligned</h4>
                          <p className="text-[11px] text-gray-400 leading-normal mt-1">
                            We handle all city permits and inspections directly with Frisco, Plano, and DFW code offices.
                          </p>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={0.25} y={20}>
                      <div className="flex gap-4 h-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 p-5 rounded-2xl transition-all duration-300 hover:border-purple-500/20 hover:translate-y-[-2px] group">
                        <div className="p-2 bg-purple-950/20 border border-purple-500/20 text-purple-400 group-hover:text-white group-hover:bg-purple-600/20 rounded-xl shrink-0 h-fit transition-colors">
                          <Award size={18} />
                        </div>
                        <div>
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wide text-white">5-Year Structural Warranties</h4>
                          <p className="text-[11px] text-gray-400 leading-normal mt-1">
                            We provide comprehensive warranties for all outdoor power supplies and LED modules.
                          </p>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={0.35} y={20}>
                      <div className="flex gap-4 h-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 p-5 rounded-2xl transition-all duration-300 hover:border-purple-500/20 hover:translate-y-[-2px] group">
                        <div className="p-2 bg-purple-950/20 border border-purple-500/20 text-purple-400 group-hover:text-white group-hover:bg-purple-600/20 rounded-xl shrink-0 h-fit transition-colors">
                          <Layers size={18} />
                        </div>
                        <div>
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wide text-white">Interactive Custom Simulator</h4>
                          <p className="text-[11px] text-gray-400 leading-normal mt-1">
                            Visualize your branding instantly inside our in-house virtual neon sign design simulator below!
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* Fun Interactive Tube simulator (Built-in directly inside Why Us section) */}
                  <Reveal delay={0.2} y={30}>
                    <div className="bg-[#111116] border border-white/5 rounded-2xl p-4 sm:p-8 shadow-2xl relative">
                      <InteractiveSignViewer />
                    </div>
                  </Reveal>
                </div>
              </section>

              {/* 6. Service Areas Section */}
              <section
                id="service-areas"
                className="py-24 lg:py-32 xl:py-40 px-4 md:px-12 lg:px-24 xl:px-32 bg-neutral-950/40 border-t border-white/5 relative"
              >
                <div className="max-w-[1550px] mx-auto">
                  <Reveal delay={0.1}>
                    <div className="mb-12 text-center max-w-2xl mx-auto">
                      <span className="text-[10px] tracking-[0.3em] font-semibold text-purple-400 uppercase block mb-1 font-mono">
                        ✦ WHERE WE WORK
                      </span>
                      <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white uppercase font-display">
                        Our Dallas-Fort Worth Service Areas
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                        We operate a wide rigging and dispatch network, installing custom signs in Frisco, Dallas, and northern Texas counties.
                      </p>
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    <Reveal delay={0.2} y={15}>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-5 hover:border-purple-500/10 transition-all font-mono h-full">
                        <span className="text-[9px] text-purple-400 block mb-1">CITY TAG #01</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Dallas Sign Company</h4>
                        <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">Fulfilling heavy steel pylon rigs along Stemmons Highway, DFW Center, and municipal roadways.</p>
                      </div>
                    </Reveal>

                    <Reveal delay={0.25} y={15}>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-5 hover:border-purple-500/10 transition-all font-mono h-full">
                        <span className="text-[9px] text-purple-400 block mb-1">CITY TAG #02</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Frisco Sign Company</h4>
                        <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">Our design headquarters showroom serving Fields Parkway, Warren corridor, and Eldorado suite offices.</p>
                      </div>
                    </Reveal>

                    <Reveal delay={0.3} y={15}>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-5 hover:border-purple-500/10 transition-all font-mono h-full">
                        <span className="text-[9px] text-purple-400 block mb-1">CITY TAG #03</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Plano Sign Company</h4>
                        <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">Engineered dimensional metal signs and glowing interior reception lounge stencils near Windhaven Parkway.</p>
                      </div>
                    </Reveal>

                    <Reveal delay={0.35} y={15}>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-5 hover:border-purple-500/10 transition-all font-mono h-full">
                        <span className="text-[9px] text-purple-400 block mb-1">CITY TAG #04</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Arlington Sign Company</h4>
                        <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">High volume transit vehicle graphics wraps, partial wraps, and commercial signage near I-30 Parkway.</p>
                      </div>
                    </Reveal>

                    <Reveal delay={0.4} y={15}>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-5 hover:border-purple-500/10 transition-all font-mono h-full">
                        <span className="text-[9px] text-purple-400 block mb-1">CITY TAG #05</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Fort Worth Sign Company</h4>
                        <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">Robust masonry monuments carved from local limestone blocks, and stadium illumination installations.</p>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </section>

              {/* 7. Get A Free Quote Section */}
              <section
                id="get-quote"
                className="py-24 lg:py-32 xl:py-40 px-4 md:px-12 lg:px-24 xl:px-32 bg-[#111116]/85 border-t border-white/5 relative"
              >
                <div className="max-w-[1550px] mx-auto">
                  {/* Embedded Cost Estimator Utility */}
                  <Reveal delay={0.1} y={30}>
                    <QuoteCalculator />
                  </Reveal>
                </div>
              </section>

            </motion.div>
          )}

          {/* GALLERY PORTFOLIO PAGE */}
          {currentRoute === '/gallery' && (
            <motion.div
              key="route-gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <GalleryPage 
                onNavigate={navigate} 
                onOpenQuote={() => {
                  navigate('/');
                  setTimeout(() => scrollToHomeSection('get-quote'), 200);
                }} 
              />
            </motion.div>
          )}

          {/* CONTACT & SERVICE AREAS PAGE */}
          {currentRoute === '/contact' && (
            <motion.div
              key="route-contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <ContactPage onNavigate={navigate} />
            </motion.div>
          )}

          {/* INDOOR SIGNAGE LANDING PAGE */}
          {currentRoute === '/indoor-signage' && (
            <motion.div
              key="route-indoor-signage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <IndoorSignagePage 
                onNavigate={navigate}
                onOpenQuote={() => {
                  navigate('/');
                  setTimeout(() => scrollToHomeSection('get-quote'), 200);
                }}
              />
            </motion.div>
          )}

          {/* OUTDOOR SIGNAGE LANDING PAGE */}
          {currentRoute === '/outdoor-signage' && (
            <motion.div
              key="route-outdoor-signage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <OutdoorSignagePage 
                onNavigate={navigate}
                onOpenQuote={() => {
                  navigate('/');
                  setTimeout(() => scrollToHomeSection('get-quote'), 200);
                }}
              />
            </motion.div>
          )}

          {/* VEHICLE WRAPS SPLIT ROUTE PAGE */}
          {currentRoute === '/vehicle-wraps' && (
            <motion.div
              key="route-vehicle-wraps-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <VehicleWrapsPage 
                onNavigate={navigate}
                onOpenQuote={() => {
                  navigate('/');
                  setTimeout(() => scrollToHomeSection('get-quote'), 200);
                }}
              />
            </motion.div>
          )}

          {/* CUSTOM SIGNS SPECIALTY PAGE */}
          {currentRoute === '/custom-signs' && (
            <motion.div
              key="route-custom-signs-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <CustomSignsPage 
                onNavigate={navigate}
                onOpenQuote={() => {
                  navigate('/');
                  setTimeout(() => scrollToHomeSection('get-quote'), 200);
                }}
              />
            </motion.div>
          )}

          {/* INDIVIDUAL INTENT HIGH INTENT LANDING PAGES */}
          {Object.keys(LANDING_SERVICES).includes(currentRoute.replaceAll('/', '')) && (
            <motion.div
              key={`route-${currentRoute}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ServicePage 
                data={LANDING_SERVICES[currentRoute.replaceAll('/', '')]} 
                onNavigate={navigate}
                onOpenQuote={() => {
                  navigate('/');
                  setTimeout(() => scrollToHomeSection('get-quote'), 200);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* SITEMAP FOOTER SEO HUB */}
      <footer id="contact-footer-hub" className="bg-black/95 border-t border-white/10 pt-24 pb-16 px-6 md:px-16 lg:px-24 xl:px-32 relative z-40 text-left">
        <div className="max-w-[1550px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 xl:gap-20 mb-16">
          
          {/* Logo & Callouts */}
          <div className="space-y-4">
            <span className="text-base font-black tracking-widest font-display text-white">TEXAS SIGNS INC.</span>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Precision design, commercial permitting alignments, stone monument crafting, and heavy electric boom rigging deployments throughout Dallas and North Texas cities.
            </p>
            <div className="flex gap-3">
              <a href="tel:2146236635" className="p-2.5 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl hover:text-purple-300 transition-colors">
                <Phone size={14} />
              </a>
              <a href="mailto:factaioconsulting@gmail.com" className="p-2.5 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl hover:text-purple-300 transition-colors">
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* 1. Indoor Signage Sitemap Links Column */}
          <div className="space-y-4">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-purple-400">Indoor Signage sitemap</span>
            <ul className="space-y-2 text-xs text-gray-400 font-sans">
              <li><button onClick={() => navigate('/lobby-signs')} className="hover:text-white transition-colors">Lobby Signs</button></li>
              <li><button onClick={() => navigate('/wayfinding-signs')} className="hover:text-white transition-colors">Wayfinding Signs</button></li>
              <li><button onClick={() => navigate('/ada-signs')} className="hover:text-white transition-colors">ADA & Braille Signs</button></li>
              <li><button onClick={() => scrollToHomeSection('indoor')} className="hover:text-white transition-colors text-[11px] text-zinc-500">Office Identification Signs</button></li>
              <li><button onClick={() => scrollToHomeSection('indoor')} className="hover:text-white transition-colors text-[11px] text-zinc-500">Room ID Signs</button></li>
              <li><button onClick={() => scrollToHomeSection('indoor')} className="hover:text-white transition-colors text-[11px] text-zinc-500">Custom Wall Murals & Window Decals</button></li>
            </ul>
          </div>

          {/* 2. Outdoor Signage Sitemap Links Column */}
          <div className="space-y-4">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-teal-400">Outdoor Signage sitemap</span>
            <ul className="space-y-2 text-xs text-gray-400 font-sans">
              <li><button onClick={() => navigate('/channel-letter-signs')} className="hover:text-white transition-colors">Channel Letter Signs</button></li>
              <li><button onClick={() => navigate('/monument-signs')} className="hover:text-white transition-colors">Monument Signs</button></li>
              <li><button onClick={() => navigate('/storefront-signs')} className="hover:text-white transition-colors">Storefront Signs</button></li>
              <li><button onClick={() => navigate('/vehicle-wraps')} className="hover:text-white transition-colors">Vehicle Wraps & Fleet Graphics</button></li>
              <li><button onClick={() => scrollToHomeSection('outdoor')} className="hover:text-white transition-colors text-[11px] text-zinc-500">Pylon Signs</button></li>
              <li><button onClick={() => scrollToHomeSection('outdoor')} className="hover:text-white transition-colors text-[11px] text-zinc-500">Pole Signs & Building Cabinets</button></li>
            </ul>
          </div>

          {/* 3. Footer SEO Hub Service Areas Column */}
          <div className="space-y-4" id="contact-footer-seo-hub">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-purple-300">Footer SEO Hub Service areas</span>
            <ul className="space-y-2 text-xs text-gray-400 font-sans">
              <li><button onClick={() => navigate('/contact')} className="hover:text-white transition-colors">Dallas Sign Company</button></li>
              <li><button onClick={() => navigate('/contact')} className="hover:text-white transition-colors">Frisco Sign Company</button></li>
              <li><button onClick={() => navigate('/contact')} className="hover:text-white transition-colors">Plano Sign Company</button></li>
              <li><button onClick={() => navigate('/contact')} className="hover:text-white transition-colors">Arlington Sign Company</button></li>
              <li><button onClick={() => navigate('/contact')} className="hover:text-white transition-colors">Fort Worth Sign Company</button></li>
              <li><button onClick={() => navigate('/contact')} className="hover:text-zinc-400 transition-colors text-[11px] text-zinc-500 italic">Additional Service Areas (McKinney, Allen, Denton)</button></li>
            </ul>
          </div>

        </div>

        {/* Outer Legal Credits */}
        <div className="border-t border-white/5 pt-8 text-center space-y-4">
          <p className="text-xs text-gray-500 leading-relaxed font-mono max-w-4xl mx-auto">
            © {new Date().getFullYear()} Texas Signs Inc. All rights reserved. Your local choice for custom signs in Frisco, Dallas, Plano, Arlington, Fort Worth, and standard signs in Texas.
            <br />
            Engineered to premium architectural specifications. Fully code-compliant with the Unified Development Codes of North Texas municipalities.
          </p>
          <div className="flex justify-center gap-4 text-[9px] text-gray-600 font-mono">
            <span>Unified Code Compliant</span>
            <span>•</span>
            <span>UL Listed LED Elements</span>
            <span>•</span>
            <span>Certified Electric Rigging Crew</span>
          </div>
        </div>
      </footer>

      {/* Floating Interactive 3D Customizer Side Panel */}
      <FloatingControlDeck config={config} onChange={setConfig} />

      {/* Custom premium spring cursors */}
      {cursorVisible && (
        <>
          <motion.div
            className="fixed pointer-events-none z-[9999] rounded-full hidden lg:block"
            animate={{
              x: mousePosition.x - 12,
              y: mousePosition.y - 12,
              scale: cursorHovered ? 1.5 : 1,
              opacity: cursorVisible ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 450, damping: 25, mass: 0.2 }}
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: 'rgba(168, 85, 247, 0.2)',
              border: '1px solid rgba(168, 85, 247, 0.6)',
              boxShadow: cursorHovered ? '0 0 15px rgba(168, 85, 247, 0.7)' : '0 0 8px rgba(168, 85, 247, 0.3)',
            }}
          />
          <motion.div
            className="fixed pointer-events-none z-[9999] rounded-full w-2 h-2 bg-purple-400 hidden lg:block"
            animate={{
              x: mousePosition.x - 4,
              y: mousePosition.y - 4,
              scale: cursorHovered ? 0.3 : 1,
              opacity: cursorVisible ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 1000, damping: 35, mass: 0.1 }}
          />
        </>
      )}

      {/* MOBILE FLOATING NAVIGATING MENU */}
      <div className="md:hidden">
        {/* Floating Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="fixed bottom-6 right-6 z-[1001] w-14 h-14 bg-gradient-to-tr from-purple-600 to-indigo-600 focus:outline-none border border-white/20 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(147,51,234,0.5)] text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
          id="mobile-floating-menu-btn"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Backdrop & Overlay Panels */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Dark Ambient Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-[#08080a]/90 backdrop-blur-md z-[999] pointer-events-auto"
              />

              {/* Glassmorphic Slide-Up Panel Content */}
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 100, scale: 0.98 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="fixed bottom-24 inset-x-4 max-h-[75vh] bg-[#0d0d12]/95 border border-white/10 rounded-2xl p-6 shadow-[0_15px_50px_rgba(0,0,0,0.8)] z-[1000] flex flex-col pointer-events-auto overflow-y-auto"
                id="mobile-floating-menu-panel"
              >
                {/* Brand / Title inside menu */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-black tracking-widest font-display text-white">TEXAS SIGNS INC.</span>
                    <span className="text-[8px] text-purple-400 font-mono tracking-widest uppercase">★★ Custom Texas Signage Hub</span>
                  </div>
                  <span className="text-[10px] font-mono bg-white/5 border border-white/5 text-gray-400 px-2 py-0.5 rounded">NAVIGATION</span>
                </div>

                {/* Navigation Options Links */}
                <div className="space-y-6 flex-1 pr-1 font-mono text-xs">
                  
                  {/* Home and gallery primary options */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => { navigate('/'); setMobileMenuOpen(false); }}
                      className={`flex items-center justify-center gap-1.5 p-3 rounded-xl border text-center font-bold tracking-wider uppercase transition-colors ${currentRoute === '/' ? 'bg-purple-950/20 border-purple-500/30 text-purple-300' : 'bg-white/5 border-white/5 text-gray-300'}`}
                    >
                      🎪 HOME
                    </button>
                    <button
                      onClick={() => { navigate('/gallery'); setMobileMenuOpen(false); }}
                      className={`flex items-center justify-center gap-1.5 p-3 rounded-xl border text-center font-bold tracking-wider uppercase transition-colors ${currentRoute === '/gallery' ? 'bg-purple-950/20 border-purple-500/30 text-purple-300' : 'bg-white/5 border-white/5 text-gray-300'}`}
                    >
                      🖼 PORTFOLIO
                    </button>
                  </div>

                  {/* Indoor Signage Service blocks */}
                  <div className="space-y-2 bg-purple-950/5 border border-purple-900/10 p-3 rounded-xl">
                    <button
                      onClick={() => { navigate('/indoor-signage'); setMobileMenuOpen(false); }}
                      className={`w-full flex items-center justify-between font-black tracking-wider text-purple-400 uppercase text-[11px] pb-1 border-b border-purple-950/30 text-left hover:text-purple-300`}
                    >
                      <span>🚪 INDOOR SIGNAGE SOLUTIONS</span>
                      <span className="text-[9px] text-purple-500 font-mono">PAGE →</span>
                    </button>
                    <div className="grid grid-cols-1 gap-1.5 pl-1.5 pt-1 font-sans text-xs text-gray-400">
                      <button 
                        onClick={() => { navigate('/lobby-signs'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        🚪 Lobby & Office Signs
                      </button>
                      <button 
                        onClick={() => { navigate('/wayfinding-signs'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        🧭 Wayfinding & Directories
                      </button>
                      <button 
                        onClick={() => { navigate('/ada-signs'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        ♿ ADA Compliant Braille
                      </button>
                    </div>
                  </div>

                  {/* Outdoor Signage sitemap blocks */}
                  <div className="space-y-2 bg-teal-950/5 border border-teal-900/10 p-3 rounded-xl">
                    <button
                      onClick={() => { navigate('/outdoor-signage'); setMobileMenuOpen(false); }}
                      className={`w-full flex items-center justify-between font-black tracking-wider text-teal-400 uppercase text-[11px] pb-1 border-b border-teal-950/30 text-left hover:text-teal-300`}
                    >
                      <span>🏛 OUTDOOR ARCHITECTURES</span>
                      <span className="text-[9px] text-teal-500 font-mono">PAGE →</span>
                    </button>
                    <div className="grid grid-cols-1 gap-1.5 pl-1.5 pt-1 font-sans text-xs text-gray-400">
                      <button 
                        onClick={() => { navigate('/channel-letter-signs'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        🅰 Custom Channel Letters
                      </button>
                      <button 
                        onClick={() => { navigate('/monument-signs'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        🏛 Limestone Monuments
                      </button>
                      <button 
                        onClick={() => { navigate('/storefront-signs'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        🏬 Storefront Cabinet Signs
                      </button>
                      <button 
                        onClick={() => { navigate('/vehicle-wraps'); setMobileMenuOpen(false); }}
                        className="py-1 text-left hover:text-white transition-colors"
                      >
                        🚚 Vehicle & Fleet Wraps
                      </button>
                    </div>
                  </div>

                  {/* Contact options and CTAs */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <button
                      onClick={() => { navigate('/contact'); setMobileMenuOpen(false); }}
                      className={`w-full py-3 px-4 rounded-xl border text-center font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-1.5 ${currentRoute === '/contact' ? 'bg-purple-950/20 border-purple-500/30 text-purple-300' : 'bg-white/5 border-white/5 text-gray-300'}`}
                    >
                      <Mail size={12} className="text-purple-400" />
                      <span>CONTACT & ADDRESS DETAILS</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (currentRoute === '/') {
                          scrollToHomeSection('get-quote');
                        } else {
                          navigate('/contact');
                        }
                      }}
                      className="glow-btn w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 border border-purple-500/20 text-white rounded-xl text-center font-bold tracking-widest uppercase transition-all shadow-md"
                    >
                      GET A QUOTE ESTIMATE
                    </button>
                  </div>

                </div>

                <div className="text-center pt-4 text-[9px] text-gray-600 font-mono">
                  ★ Texas Signs Inc. UL-Certified Node
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
