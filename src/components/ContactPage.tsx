import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  ExternalLink,
  CheckCircle,
  Building,
  Sparkles,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import QuoteCalculator from './QuoteCalculator';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

const SERVICE_AREAS = [
  { city: 'Frisco Sign Company', counties: 'Collin, Denton Counties', landmark: 'Warren Pkwy / Stonebriar District', description: 'Our primary showroom. Fulfilling elite channel letter storefront signs near Legacy West, Eldorado, and PGA Parkway corridors.' },
  { city: 'Dallas Sign Company', counties: 'Dallas County', landmark: 'Stemmons Freeway Industrial Zone', description: 'Our central heavy fabrication and electric rigging dispatch facility. Serving larger commercial real estate landmarks.' },
  { city: 'Plano Sign Company', counties: 'Collin County', landmark: 'Preston Rd / Legacy Drive Commercial Hub', description: 'Providing high-end dimensional metal lobby reception plaques for tech advisory nodes.' },
  { city: 'Arlington Sign Company', counties: 'Tarrant County', landmark: 'I-30 Stadium District', description: 'Specializing in commercial fleet graphics, transit wraps, and heavy roadside illuminated pylon towers.' },
  { city: 'Fort Worth Sign Company', counties: 'Tarrant County', landmark: 'Sundance Square / Alliance Corridor', description: 'Delivering hand-carved local limestone monuments, pole signs, and building banners.' },
  { city: 'Additional North Texas Service Areas', counties: 'McKinney, Allen, Denton, Richardson, Lewisville, Carrollton, Irving', landmark: 'DFW Metroplex Wide', description: 'Full coverage for municipal permit filings, code review, maintenance, and expert installation.' }
];

export default function ContactPage({ onNavigate }: ContactPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="relative min-h-screen text-white pt-24 pb-16 px-4 md:px-12 max-w-7xl mx-auto z-10 font-sans">
      
      {/* Breadcrumbs navigation */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          id="btn-contact-back"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-purple-300 hover:text-white transition-all duration-300"
        >
          <ArrowLeft size={12} />
          <span>Back to Home</span>
        </button>
        <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500">
          Contact Office / Signs in Texas
        </span>
      </div>

      {/* Main Header visual */}
      <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-purple-300 uppercase">
          <Sparkles size={11} className="text-purple-400 animate-pulse" />
          <span>WE HAVE THE METROPLEX FULLY COVERED</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight uppercase leading-[1.0] text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-purple-400">
          Connect With Texas Signs
        </h1>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          Need code-compliant storefront channel letters, local limestone monument bases, or high-durability fleet graphics? Get in touch with our Frisco showroom or Dallas fabrication headquarters.
        </p>
      </div>

      {/* Office Locations display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Frisco showroom office card */}
        <div className="bg-[#111116]/90 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:border-purple-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 py-1.5 px-3 bg-purple-600/10 border-b border-l border-purple-500/15 text-purple-300 font-mono text-[9px] uppercase tracking-wider rounded-bl-lg font-bold">
            Primary Showroom
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-950/20 rounded-xl border border-purple-500/15 text-purple-400">
                <Building size={20} />
              </div>
              <div>
                <span className="text-[10px] text-purple-400 font-mono tracking-widest uppercase block">FRISCO EXECUTIVE SHOWROOM</span>
                <h3 className="text-xl font-bold font-display text-white mt-0.5">Texas Signs Frisco</h3>
              </div>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Our high-end boutique showroom in the heart of Frisco, TX. Schedule a consult with a lead design engineer to inspect metal veneers, neon materials, and local wind-load blue prints.
            </p>

            <div className="space-y-3 font-mono text-xs text-gray-300 border-t border-white/5 pt-4">
              <div className="flex items-start gap-2">
                <MapPin size={12} className="text-purple-400 shrink-0 mt-0.5" />
                <span>6801 Warren Parkway, Suite 120, Frisco, TX 75034</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} className="text-purple-400 shrink-0" />
                <a href="tel:4692156374" className="text-purple-300 font-bold hover:text-white transition-colors">
                  Ph: (469) 215-6374 (Call/Text)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-purple-400 shrink-0" />
                <span>Mon - Fri: 8:30 AM - 5:30 PM (CST)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 mt-6">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white font-mono font-bold tracking-wide transition-colors"
            >
              <span>Get Directions to Frisco Office</span>
              <ExternalLink size={12} className="text-purple-400" />
            </a>
          </div>
        </div>

        {/* Dallas Manufacturing headquarters card */}
        <div className="bg-[#111116]/90 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:border-purple-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 py-1.5 px-3 bg-purple-600/10 border-b border-l border-purple-500/15 text-purple-300 font-mono text-[9px] uppercase tracking-wider rounded-bl-lg font-bold">
            Heavy Fabrication Depot
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-950/20 rounded-xl border border-purple-500/15 text-purple-400">
                <Building size={20} />
              </div>
              <div>
                <span className="text-[10px] text-purple-400 font-mono tracking-widest uppercase block">DALLAS FABRICATION DEPT</span>
                <h3 className="text-xl font-bold font-display text-white mt-0.5">Texas Signs Dallas Manufacturing</h3>
              </div>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Our centralized facility where industrial CNC routers, welding stations, and heavy boom rigging squads assemble structural steel monuments, pylon towers, and custom lightbox cabinets.
            </p>

            <div className="space-y-3 font-mono text-xs text-gray-300 border-t border-white/5 pt-4">
              <div className="flex items-start gap-2">
                <MapPin size={12} className="text-purple-400 shrink-0 mt-0.5" />
                <span>11111 Stemmons Freeway, Dallas, TX 75229</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} className="text-purple-400 shrink-0" />
                <a href="tel:2147412917" className="text-purple-300 font-bold hover:text-white transition-colors">
                  Ph: (214) 741-2917 (Rigging / Dispatch)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-purple-400 shrink-0" />
                <span>Mon - Fri: 7:00 AM - 5:00 PM (CST)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 mt-6">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white font-mono font-bold tracking-wide transition-colors"
            >
              <span>Get Directions to Dallas Office</span>
              <ExternalLink size={12} className="text-purple-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Free Quote form embedded (Fulfills requested Free Quote Form sitemap point) */}
      <div id="calculator-section" className="mb-16">
        <QuoteCalculator />
      </div>

      {/* Local service areas (Fulfills requested Service Areas contact sitemap point) */}
      <div className="border-t border-white/5 pt-12">
        <div className="mb-8 max-w-xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-purple-400 uppercase font-mono block mb-1">
            ✦ DFW CITATIONS & COVERAGE AREAS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            We Serve the Entire North Texas Corridor
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mt-2">
            Click any service region to request local zoning advice, building density checks, and compliance reports directly relating to custom signs in Frisco and standard signs in Texas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((sa, idx) => (
            <div key={idx} className="bg-[#121217]/50 border border-white/5 p-5 rounded-xl hover:border-purple-500/10 transition-all flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block bg-purple-950/20 px-2 py-0.5 border border-purple-500/10 rounded w-fit">
                  📍 {sa.counties}
                </span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">{sa.city}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{sa.description}</p>
              </div>
              <div className="border-t border-white/5 pt-3 mt-4 text-[9px] text-gray-500 font-mono">
                Primary landmark: {sa.landmark} • <strong className="text-purple-300">Active Service</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
