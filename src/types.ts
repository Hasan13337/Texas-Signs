/**
 * Types and interfaces for Texas Signs Inc custom experience
 */

export type ParticlePreset = 'neon-rainbow' | 'sunset-fire' | 'emerald-wave' | 'cosmic-sapphire';

export interface DesignConfig {
  preset: ParticlePreset;
  particleCount: number;
  rotationSpeed: number;
  glowingEnabled: boolean;
  letterSpacing: 'tracking-tight' | 'tracking-normal' | 'tracking-wide' | 'tracking-widest';
  fontFamily: 'font-sans' | 'font-mono' | 'font-display' | 'font-roboto';
  flowSpeed: number;
  helixRadius: number;
  depthScale: number;
  noiseIntensity: number;
}

export interface SignProject {
  id: string;
  title: string;
  client: string;
  location: string;
  type: 'Channel Letter' | 'Monument' | 'Cabinet' | 'Interior LED' | 'Pylon' | 'Vehicular Wrap';
  description: string;
  benefits: string[];
  specs: string;
}

export interface SignProductType {
  title: string;
  id: string;
  description: string;
  keywords: string[];
  cta: string;
  features: string[];
}
