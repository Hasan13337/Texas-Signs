import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DesignConfig, ParticlePreset } from '../types';
import { Settings, Copy, Check, RotateCcw, Sparkles, Type, SlidersHorizontal, Eye, EyeOff } from 'lucide-react';

interface FloatingControlDeckProps {
  config: DesignConfig;
  onChange: (newConfig: DesignConfig) => void;
}

export default function FloatingControlDeck({ config, onChange }: FloatingControlDeckProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const presets: { id: ParticlePreset; name: string; desc: string; colors: string }[] = [
    { id: 'neon-rainbow', name: 'Neon Rainbow', desc: 'Vibrant wave ribbon', colors: 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500' },
    { id: 'sunset-fire', name: 'Sunset Fire', desc: 'Warm active volcanic embers', colors: 'bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400' },
    { id: 'emerald-wave', name: 'Emerald Wave', desc: 'Aurora borealis and deep teals', colors: 'bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500' },
    { id: 'cosmic-sapphire', name: 'Cosmic Sapphire', desc: 'Deep space indigo glows', colors: 'bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600' },
  ];

  const handlePresetSelect = (preset: ParticlePreset) => {
    onChange({ ...config, preset });
  };

  const handleReset = () => {
    onChange({
      preset: 'neon-rainbow',
      particleCount: 1200,
      rotationSpeed: 0.8,
      glowingEnabled: true,
      letterSpacing: 'tracking-widest',
      fontFamily: 'font-display',
      flowSpeed: 1.2,
      helixRadius: 280,
      depthScale: 1.0,
      noiseIntensity: 0.5,
    });
  };

  const copyConfigToClipboard = () => {
    const formattedJson = JSON.stringify(config, null, 2);
    navigator.clipboard.writeText(formattedJson).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div id="design-control-deck" className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Tiny Trigger Button on page margin */}
      <button
        id="btn-toggle-deck"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-[#121216]/90 backdrop-blur-md border border-white/10 hover:border-white/25 rounded-full text-white shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group text-sm font-medium tracking-wide"
      >
        <Settings size={16} className={`text-purple-400 transition-transform duration-700 ${isOpen ? 'rotate-180' : 'group-hover:rotate-45'}`} />
        <span>Design Customizer</span>
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
      </button>

      {/* Floating Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="customization-panel"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-16 right-0 w-85 sm:w-96 bg-[#0c0c10]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-white shadow-2xl overflow-y-auto max-h-[80vh] scrollbar-thin scrollbar-thumb-white/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-purple-400" />
                <h3 className="font-semibold text-sm tracking-widest text-white uppercase font-display">Template Settings</h3>
              </div>
              <button
                id="btn-reset-deck"
                onClick={handleReset}
                className="p-1 text-gray-400 hover:text-white hover:bg-white/5 rounded transition-colors"
                title="Reset configuration"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <p className="text-xs text-gray-400 mb-4 font-mono leading-relaxed">
              Modify values live to fit your brand guidelines. Copy the config block below once customized to lock in your live signs template.
            </p>

            {/* Controls Categories */}
            <div className="space-y-4">
              {/* Color Presets */}
              <div>
                <label className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-purple-300/90 mb-2">
                  <Sparkles size={11} />
                  <span>Particle Swirl Presets</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {presets.map((p) => (
                    <button
                      key={p.id}
                      id={`preset-select-${p.id}`}
                      onClick={() => handlePresetSelect(p.id)}
                      className={`flex flex-col items-start p-2 rounded-lg border text-left transition-all duration-200 ${
                        config.preset === p.id
                          ? 'bg-purple-950/20 border-purple-500/60 shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                          : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-2 w-full mb-1">
                        <span className={`w-3 h-3 rounded-full ${p.colors}`} />
                        <span className="text-[11px] font-bold tracking-wider">{p.name}</span>
                      </div>
                      <span className="text-[9px] text-gray-400 leading-tight line-clamp-1">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Particle Parameters */}
              <div className="space-y-3 pt-2 border-t border-white/5">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-purple-300/90 flex items-center gap-1">
                  <SlidersHorizontal size={11} />
                  <span>3D Spline Physics</span>
                </span>

                {/* Particle Count */}
                <div>
                  <div className="flex justify-between text-xs mb-1 font-mono text-gray-300">
                    <span>Particle Density</span>
                    <span className="text-purple-400">{config.particleCount} dots</span>
                  </div>
                  <input
                    id="range-particle-count"
                    type="range"
                    min="300"
                    max="2500"
                    step="50"
                    value={config.particleCount}
                    onChange={(e) => onChange({ ...config, particleCount: Number(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

                {/* Orbit rotation speed */}
                <div>
                  <div className="flex justify-between text-xs mb-1 font-mono text-gray-300">
                    <span>Twist Rotation</span>
                    <span className="text-purple-400">x{config.rotationSpeed}</span>
                  </div>
                  <input
                    id="range-rotation-speed"
                    type="range"
                    min="0.1"
                    max="2.5"
                    step="0.1"
                    value={config.rotationSpeed}
                    onChange={(e) => onChange({ ...config, rotationSpeed: Number(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

                {/* Flow Speed */}
                <div>
                  <div className="flex justify-between text-xs mb-1 font-mono text-gray-300">
                    <span>Flow Wave Current</span>
                    <span className="text-purple-400">{config.flowSpeed} m/s</span>
                  </div>
                  <input
                    id="range-flow-speed"
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.1"
                    value={config.flowSpeed}
                    onChange={(e) => onChange({ ...config, flowSpeed: Number(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

                {/* Helix Radius scale */}
                <div>
                  <div className="flex justify-between text-xs mb-1 font-mono text-gray-300">
                    <span>Swirl Broadness</span>
                    <span className="text-purple-400">{config.helixRadius}px</span>
                  </div>
                  <input
                    id="range-helix-radius"
                    type="range"
                    min="120"
                    max="450"
                    step="10"
                    value={config.helixRadius}
                    onChange={(e) => onChange({ ...config, helixRadius: Number(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

                {/* Glow filter toggler */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-gray-300 font-mono">Neon Glow filter (HDR rendering)</span>
                  <button
                    id="btn-toggle-glow"
                    onClick={() => onChange({ ...config, glowingEnabled: !config.glowingEnabled })}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      config.glowingEnabled
                        ? 'bg-purple-950/30 border-purple-500/50 text-purple-300'
                        : 'bg-white/5 border-white/5 text-gray-500 hover:text-gray-300'
                    }`}
                    title={config.glowingEnabled ? 'Disable bloom graphics' : 'Enable bloom graphics'}
                  >
                    {config.glowingEnabled ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>

              {/* Font & Custom Typesets */}
              <div className="space-y-3 pt-2 border-t border-white/5">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-purple-300/90 flex items-center gap-1">
                  <Type size={11} />
                  <span>Branding Typographer</span>
                </span>

                {/* Select typography style */}
                <div>
                  <span className="block text-xs text-gray-300 mb-1.5 font-mono">Font Aesthetics</span>
                  <div className="grid grid-cols-2 gap-1">
                    {(['font-sans', 'font-mono', 'font-display', 'font-roboto'] as const).map((font) => (
                      <button
                        key={font}
                        id={`font-theme-select-${font}`}
                        onClick={() => onChange({ ...config, fontFamily: font })}
                        className={`py-1.5 px-1 text-[10px] font-bold tracking-wider rounded border truncate uppercase ${
                          config.fontFamily === font
                            ? 'bg-purple-900/30 border-purple-500/50 text-white'
                            : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {font === 'font-sans' ? 'Modern Sans' : font === 'font-mono' ? 'Tech Mono' : font === 'font-display' ? 'Outfit Display' : 'Roboto'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section Header letter spacing */}
                <div>
                  <div className="grid grid-cols-4 gap-1">
                    {(['tracking-tight', 'tracking-normal', 'tracking-wide', 'tracking-widest'] as const).map((spacing) => (
                      <button
                        key={spacing}
                        id={`tracking-select-${spacing}`}
                        onClick={() => onChange({ ...config, letterSpacing: spacing })}
                        className={`py-1 text-[9px] font-bold rounded border truncate uppercase ${
                          config.letterSpacing === spacing
                            ? 'bg-purple-900/30 border-purple-500/50 text-white'
                            : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {spacing.split('-')[1]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons footer */}
            <div className="mt-5 pt-3 border-t border-white/5 flex gap-2">
              <button
                id="btn-copy-template-json"
                onClick={copyConfigToClipboard}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs rounded-lg transition-all shadow-[0_4px_12px_rgba(147,51,234,0.3)] active:scale-98"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-green-300" />
                    <span>Config Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy Configuration JSON</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
