/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  BookOpen, 
  Type, 
  CheckCircle, 
  Layout, 
  Zap, 
  Grid, 
  Play, 
  Info, 
  ChevronRight, 
  Plus, 
  Minus, 
  RotateCcw, 
  Copy, 
  Trash2, 
  Eye, 
  EyeOff, 
  Layers,
  Settings,
  X,
  ChevronDown,
  ChevronUp,
  Search,
  Upload,
  Smartphone,
  Youtube,
  Film,
  Briefcase,
  Gamepad2,
  Flame,
  Star
} from 'lucide-react';
import { Page, TextLayer, Preset, FontData } from './types';
import { PRESETS, FONTS } from './constants';
import { RLS_DATA } from './reelsData';

// --- SHARED COMPONENTS ---

const NavTab = ({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`nav-tab ${active ? 'nav-tab-active' : ''}`}
  >
    {label}
  </button>
);

const Hero = ({ title, subtext, accentTitle }: { title: string; subtext: string; accentTitle?: string }) => (
  <section className="min-h-[35vh] max-h-[420px] px-8 py-16 flex flex-col items-center justify-center text-center border-b border-border">
    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="hero-heading"
    >
      {title}
    </motion.h1>
    {accentTitle && (
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="hero-heading-accent"
      >
        {accentTitle}
      </motion.span>
    )}
    <motion.p 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-dim text-sm mt-4 tracking-widest uppercase font-semibold"
    >
      {subtext}
    </motion.p>
  </section>
);

const Toast = ({ message, onClear }: { message: string; onClear: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClear, 2000);
    return () => clearTimeout(timer);
  }, [onClear]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      background: '#F5A623',
      color: '#000',
      fontFamily: 'Figtree, sans-serif',
      fontWeight: 700,
      fontSize: '13px',
      padding: '10px 16px',
      borderRadius: '8px',
      animation: 'toastIn 0.3s ease'
    }}>
      {message}
    </div>
  );
};

const POS_MAP = [
  { top: '10%', left: '10%' }, { top: '10%', left: '50%' }, { top: '10%', left: '90%' },
  { top: '50%', left: '10%' }, { top: '50%', left: '50%' }, { top: '50%', left: '90%' },
  { top: '85%', left: '10%' }, { top: '85%', left: '50%' }, { top: '85%', left: '90%' }
];

// --- PAGES ---

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="bg-bg min-h-[calc(100vh-56px)] pt-[56px]">
    <section className="h-[calc(100vh-56px)] flex flex-col items-center justify-center text-center px-8">
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-accent font-bold text-[11px] tracking-[3px] uppercase mb-6"
      >
        VIDEO EDITING TYPOGRAPHY SYSTEM
      </motion.span>
      
      <Hero 
        title="MASTER THE ART OF" 
        accentTitle="TYPOGRAPHY"
        subtext="A complete visual reference system for video editors. Learn hierarchy, spacing, color, and positioning."
      />

      <div className="flex gap-3 mt-8">
        <button 
          onClick={() => setPage('PLAYGROUND')}
          className="h-11 px-6 bg-accent text-black font-bold text-sm rounded-lg hover:brightness-110 transition-all"
        >
          → Open Playground
        </button>
        <button 
          onClick={() => setPage('FONT GUIDE')}
          className="h-11 px-6 bg-card text-[#ccc] border border-border-subtle font-bold text-sm rounded-lg hover:border-accent-border transition-all"
        >
          📖 Font Guide
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card border border-border rounded-xl p-8 md:p-12 mt-16 max-w-[700px] w-full"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white font-normal text-3xl md:text-4xl">you dont need a degree to get</span>
          <span className="font-bebas text-accent text-7xl md:text-8xl leading-none">EDITING</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {['Font: Inter', 'Weight: Regular + Bold', 'Tracking: 0.963', 'Colors: 2 max'].map(badge => (
            <span key={badge} className="bg-panel border border-border-subtle rounded px-2.5 py-1 text-[11px] font-bold text-white">
              {badge}
            </span>
          ))}
        </div>
      </motion.div>
    </section>

    <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-8 py-20">
      {[
        { title: '📏 HIERARCHY', desc: 'Control attention with size and weight' },
        { title: '🎨 COLOR RULES', desc: '2 colors max. Accent one word only.' },
        { title: '📐 SAFE ZONES', desc: "Never place text where it doesn't belong." },
        { title: '✍️ TRACKING', desc: '0.963 = premium feel. Wide = cheap look.' },
        { title: '🔤 FONT PAIRING', desc: 'Match font personality to video mood.' },
        { title: '🎬 FORMAT AWARE', desc: 'Reels vs YouTube require different systems.' },
      ].map((card, i) => (
        <motion.div 
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="card-base"
        >
          <h3 className="text-white font-bold text-base">{card.title}</h3>
          <p className="text-dim text-[13px] mt-2 leading-relaxed">{card.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

const BasicsPage = () => {
  const [leading, setLeading] = useState(1.0);
  
  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="py-16">
          <h1 className="font-bebas text-7xl text-white">TYPOGRAPHY BASICS</h1>
          <p className="text-dim text-base mt-2 max-w-[600px]">Understanding contrast, hierarchy, and readability in video editing.</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="card-base">
            <div className="space-y-4 mb-6">
              <div className="text-2xl font-serif">Serif Sample</div>
              <div className="text-2xl font-sans">Sans Sample</div>
              <div className="text-2xl font-bebas">Display Sample</div>
            </div>
            <h3 className="text-white font-bold text-sm mb-2">TYPEFACE</h3>
            <p className="text-dim text-xs leading-relaxed">The overarching structural style — Times New Roman, Helvetica, Anton</p>
          </div>
          <div className="card-base">
            <div className="space-y-4 mb-6">
              <div className="text-2xl font-light">Weight 300</div>
              <div className="text-2xl font-semibold">Weight 600</div>
              <div className="text-2xl font-black">Weight 900</div>
            </div>
            <h3 className="text-white font-bold text-sm mb-2">FONT</h3>
            <p className="text-dim text-xs leading-relaxed">A specific weight+style variation of a typeface</p>
          </div>
          <div className="card-base">
            <div className="flex items-center gap-8 mb-6">
              <div className="text-2xl font-thin">Thin</div>
              <div className="text-2xl font-black">Bold</div>
            </div>
            <h3 className="text-white font-bold text-sm mb-2">WEIGHT & STYLE</h3>
            <p className="text-dim text-xs leading-relaxed">Thickness that controls visual emphasis</p>
          </div>
        </section>

        <section className="text-center py-16 border-t border-border">
          <h2 className="font-bebas text-5xl md:text-7xl text-white mb-12">CONTRAST IS EVERYTHING</h2>
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-5 flex flex-col md:flex-row justify-between items-center gap-4">
              <span className="text-[10px] font-bold text-danger tracking-widest uppercase">❌ WEAK CONTRAST</span>
              <div className="flex gap-4 text-2xl">
                <span className="font-medium">Medium</span>
                <span className="font-semibold">SemiBold</span>
              </div>
              <span className="text-dim text-xs">Adjacent weights create no tension</span>
            </div>

            <div className="bg-card border border-success/30 rounded-lg p-5 flex flex-col md:flex-row justify-between items-center gap-4">
              <span className="text-[10px] font-bold text-success tracking-widest uppercase">✅ STRONG CONTRAST</span>
              <div className="flex gap-4 text-2xl">
                <span className="font-thin">Thin</span>
                <span className="font-black">Black</span>
              </div>
              <span className="text-dim text-xs">Jump at least 2 levels for real contrast</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-20 border-t border-border">
          <div>
            <h2 className="text-white font-bold text-xl mb-8 uppercase tracking-wider">THE IMPACT WORD RULE</h2>
            <div className="space-y-12">
              <div className="space-y-2">
                <div className="text-2xl text-white">you dont need a degree to get editing jobs</div>
                <span className="text-danger text-[10px] font-bold uppercase">❌ Amateur — No hierarchy</span>
              </div>
              <div className="space-y-2">
                <div className="text-2xl text-white">you dont <span className="text-4xl font-bold">NEED</span> a degree <span className="text-4xl font-bold">TO</span> get editing jobs</div>
                <span className="text-danger text-[10px] font-bold uppercase">❌ Wrong emphasis — Bridge words highlighted</span>
              </div>
              <div className="space-y-2">
                <div className="flex flex-col">
                  <span className="text-2xl text-white">you dont need a degree to get editing</span>
                  <span className="text-7xl font-black text-accent leading-none">JOBS</span>
                </div>
                <span className="text-success text-[10px] font-bold uppercase">✅ Professional — Impact word dominates</span>
              </div>
            </div>
          </div>
          <div className="bg-panel border-l-[3px] border-accent p-8 rounded-r-lg">
            <h3 className="text-white font-bold text-lg mb-4">THE PSYCHOLOGY</h3>
            <p className="text-dim text-sm leading-relaxed space-y-4">
              <span>Human brain trained for contrast over millions of years.</span><br/>
              <span>Size difference triggers instant attention.</span><br/>
              <span>Bridge words: the, and, for, is, but → always small</span><br/>
              <span>Impact words: JOBS, BOOM, FREE → always large</span>
            </p>
          </div>
        </section>

        <section className="py-20 border-t border-border">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-bold text-xs uppercase tracking-widest">LEADING CONTROL</h3>
              <span className={`px-2 py-1 rounded text-[10px] font-bold ${leading < 0.9 ? 'bg-danger text-white' : leading > 1.3 ? 'bg-danger text-white' : 'bg-success text-black'}`}>
                {leading < 0.9 ? 'TOO TIGHT' : leading > 1.3 ? 'TOO LOOSE' : '✅ PROFESSIONAL'}
              </span>
            </div>
            
            <input 
              type="range" min="0.7" max="2.0" step="0.05" value={leading} 
              onChange={(e) => setLeading(parseFloat(e.target.value))}
              className="slider-input mb-12"
            />

            <div 
              className="bg-card border border-border p-12 rounded-xl text-center text-3xl font-bold transition-all"
              style={{ lineHeight: leading }}
            >
              Video editing is changing<br/>everything we know
            </div>

            <div className="mt-8 bg-accent/5 border border-accent/20 p-4 rounded-lg text-center text-dim text-xs">
              Hero titles: <span className="text-white font-bold">0.85–1.0</span> | Body text: <span className="text-white font-bold">1.4–1.6</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-20 border-t border-border">
          <div className="card-base">
            <div className="text-2xl font-bold mb-4">EDITING SCHOOL</div>
            <span className="text-danger text-[10px] font-bold uppercase">❌ Default — cheap feel</span>
          </div>
          <div className="card-base border-accent/30">
            <div className="text-2xl font-bold mb-4 tracking-[-0.037em]">EDITING SCHOOL</div>
            <span className="text-success text-[10px] font-bold uppercase">✅ 0.963 Tracking — premium</span>
          </div>
          <div className="md:col-span-2 text-center text-dim text-sm">
            Reducing tracking to 0.963–0.966 range pulls letters closer.<br/>
            This is the single most underused technique for premium feel.
          </div>
        </section>

        <section className="py-20 border-t border-border">
          <h3 className="text-white font-bold text-center text-xl mb-12 uppercase tracking-widest">COMMON MISTAKES</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'TOO MANY COLORS', desc: 'Show sentence with 5 different colors', mistake: '❌ Amateur' },
              { title: 'RANDOM LINE BREAKS', desc: 'Download karne ki | zaroorat nahi hai', mistake: '❌ Poor flow' },
              { title: 'WRONG WORD EMPHASIS', desc: 'Bridge words should never be large', mistake: '❌ Bridge words' },
              { title: 'TEXT ON FACE', desc: 'Always place below chin or in negative space', mistake: '❌ Placement' },
            ].map(m => (
              <div key={m.title} className="bg-card border border-border-subtle border-l-[3px] border-l-danger p-6 rounded-lg">
                <span className="text-danger text-[10px] font-bold uppercase block mb-3">{m.mistake}</span>
                <h4 className="text-white font-bold text-sm mb-2">{m.title}</h4>
                <p className="text-dim text-xs leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 border-t border-border overflow-x-auto">
          <div className="flex gap-4 min-w-[900px]">
            {[
              { n: '01', t: 'SKIP WEIGHTS', c: '#F5A623' },
              { n: '02', t: 'CHANGE HUE', c: '#00D4FF' },
              { n: '03', t: 'MIX CASES', c: '#00E676' },
              { n: '04', t: 'CHANGE SIZE', c: '#FF6B00' },
              { n: '05', t: 'COMBINE ALL', c: '#C0C0C0' },
            ].map(r => (
              <div key={r.n} className="card-base flex-1 min-w-[180px]">
                <span className="font-bebas text-5xl" style={{ color: r.c }}>{r.n}</span>
                <h4 className="text-white font-bold text-sm mt-2">{r.t}</h4>
                <p className="text-dim text-[11px] mt-1">Professional Rule</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const RulesPage = () => {
  const [hueMode, setHueMode] = useState<'WHITE' | 'ACCENT'>('WHITE');
  const [accentColor, setAccentColor] = useState('#F5A623');
  const [sizeRatio, setSizeRatio] = useState(2.5);
  const [combineStage, setCombineStage] = useState(1);

  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="py-16">
          <h1 className="font-bebas text-7xl text-white">THE 5 TYPOGRAPHY RULES</h1>
          <p className="text-dim text-base mt-2">Master contrast. Control attention. Design with intention.</p>
        </div>

        {/* RULE 1 */}
        <section className="py-24 border-t border-border relative overflow-hidden">
          <div className="absolute -left-4 top-10 font-bebas text-[150px] text-border opacity-20 pointer-events-none">01</div>
          <div className="relative z-10">
            <h2 className="font-bebas text-5xl text-white mb-12">RULE 01 — SKIP WEIGHTS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card-base">
                <span className="text-danger text-[10px] font-bold uppercase block mb-4">❌ WEAK</span>
                <div className="text-3xl font-medium mb-2">this changes everything</div>
                <div className="text-3xl font-semibold">this changes everything</div>
                <p className="text-dim text-xs mt-6">Medium + SemiBold = No contrast</p>
              </div>
              <div className="card-base border-success/30">
                <span className="text-success text-[10px] font-bold uppercase block mb-4">✅ STRONG</span>
                <div className="text-lg font-thin uppercase tracking-widest mb-2">THIS</div>
                <div className="text-5xl font-black">changes everything</div>
                <p className="text-dim text-xs mt-6">Thin + Black = Maximum contrast</p>
              </div>
            </div>
            <div className="mt-8 bg-panel p-6 rounded-lg border border-border">
              <p className="text-dim text-sm">Never place adjacent weights. Minimum 2 levels gap.</p>
              <p className="text-white font-bold text-sm mt-2">100→700 ✅ | 400→500 ❌</p>
            </div>
          </div>
        </section>

        {/* RULE 2 */}
        <section className="py-24 border-t border-border">
          <h2 className="font-bebas text-5xl text-white mb-12">RULE 02 — CHANGE HUE</h2>
          <div className="card-base p-12 text-center mb-8">
            <div className="text-4xl font-bold mb-12">
              This {hueMode === 'ACCENT' ? <span style={{ color: accentColor }}>changes</span> : 'changes'} everything
            </div>
            
            <div className="flex flex-col items-center gap-6">
              <div className="flex gap-2 p-1 bg-panel rounded-lg border border-border">
                <button onClick={() => setHueMode('WHITE')} className={`px-4 py-1.5 rounded text-xs font-bold ${hueMode === 'WHITE' ? 'bg-white text-black' : 'text-dim'}`}>ALL WHITE</button>
                <button onClick={() => setHueMode('ACCENT')} className={`px-4 py-1.5 rounded text-xs font-bold ${hueMode === 'ACCENT' ? 'bg-accent text-black' : 'text-dim'}`}>ACCENT WORD</button>
              </div>

              <div className="flex gap-2">
                {['#F5A623', '#FF3B3B', '#00D4FF', '#00E676', '#FFE000', '#FF6B00', '#C0C0C0', '#FFFFFF'].map(c => (
                  <button 
                    key={c} 
                    onClick={() => { setAccentColor(c); setHueMode('ACCENT'); }}
                    className={`w-8 h-8 rounded-full border-2 ${accentColor === c ? 'border-white' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-accent/5 border border-accent/30 p-6 rounded-lg">
            <h4 className="text-accent font-bold text-xs uppercase tracking-widest mb-2">MAXIMUM 2 COLORS PER TEXT BLOCK</h4>
            <p className="text-dim text-sm">Base: White or neutral | Accent: 1 highlight word only</p>
          </div>
        </section>

        {/* RULE 3 */}
        <section className="py-24 border-t border-border">
          <h2 className="font-bebas text-5xl text-white mb-12">RULE 03 — MIX CASES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-base text-center">
              <div className="text-2xl mb-4">this changes everything</div>
              <span className="text-dim text-[10px] font-bold uppercase">Weak — Uniform</span>
            </div>
            <div className="card-base text-center">
              <div className="text-2xl font-bold uppercase mb-4">THIS CHANGES EVERYTHING</div>
              <span className="text-dim text-[10px] font-bold uppercase">Medium — Uniform shape</span>
            </div>
            <div className="card-base text-center border-success/30">
              <div className="flex flex-col items-center">
                <span className="text-5xl font-black uppercase leading-none">THIS</span>
                <span className="text-xl font-light italic lowercase">changes everything</span>
              </div>
              <span className="text-success text-[10px] font-bold uppercase mt-4 block">✅ Strong Case Contrast</span>
            </div>
          </div>
          <p className="text-dim text-sm mt-8 leading-relaxed">
            Uppercase letters create unique SHAPES that interrupt reading flow. This shape contrast = instant attention trigger.
            Never use full uppercase for long sentences — readability drops.
          </p>
        </section>

        {/* RULE 4 */}
        <section className="py-24 border-t border-border">
          <h2 className="font-bebas text-5xl text-white mb-12">RULE 04 — CHANGE SIZE</h2>
          <div className="card-base p-12 text-center mb-8">
            <div className="flex flex-col items-center mb-12">
              <span className="text-2xl text-white">Editing</span>
              <span className="font-black text-accent leading-none" style={{ fontSize: `${32 * sizeRatio}px` }}>JOBS</span>
              <span className="text-2xl text-white">are everywhere</span>
            </div>
            
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-[10px] font-bold text-dim uppercase mb-2">
                <span>Impact word ratio</span>
                <span>{sizeRatio.toFixed(1)}x</span>
              </div>
              <input 
                type="range" min="1.0" max="4.0" step="0.1" value={sizeRatio} 
                onChange={(e) => setSizeRatio(parseFloat(e.target.value))}
                className="slider-input"
              />
            </div>
          </div>
          <div className="bg-panel border-l-[3px] border-accent p-6 rounded-r-lg">
            <p className="text-white font-bold text-sm">Hook Size = Subtitle × 2 to 2.8x</p>
            <p className="text-dim text-xs mt-1">Bridge words = Subtitle × 0.6x</p>
          </div>
        </section>

        {/* RULE 5 */}
        <section className="py-24 border-t border-border">
          <h2 className="font-bebas text-5xl text-white mb-12">RULE 05 — COMBINE ALL</h2>
          <div className="card-base p-16 text-center mb-8 overflow-hidden">
            <div className="min-h-[120px] flex items-center justify-center">
              {combineStage === 1 && <span className="text-4xl text-white">BOOM</span>}
              {combineStage === 2 && <span className="text-6xl font-black text-white">BOOM</span>}
              {combineStage === 3 && <span className="text-6xl font-black text-accent">BOOM</span>}
              {combineStage === 4 && <span className="text-8xl font-black text-accent uppercase tracking-tighter">BOOM</span>}
            </div>
            
            <div className="flex justify-center gap-2 mt-12">
              {[1, 2, 3, 4].map(s => (
                <button 
                  key={s} 
                  onClick={() => setCombineStage(s)}
                  className={`w-10 h-10 rounded-lg font-bold text-xs border transition-all ${combineStage === s ? 'bg-accent text-black border-accent' : 'bg-panel text-dim border-border'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="text-dim text-xs mt-6">
              {combineStage === 1 && 'Stage 1: Size only'}
              {combineStage === 2 && 'Stage 2: + Different weight'}
              {combineStage === 3 && 'Stage 3: + Color accent'}
              {combineStage === 4 && 'Stage 4: + Uppercase = Maximum impact'}
            </p>
          </div>
          <div className="bg-danger/5 border border-danger/30 p-6 rounded-lg">
            <h4 className="text-danger font-bold text-xs uppercase tracking-widest mb-2">WARNING</h4>
            <p className="text-dim text-sm">Use combination rarely — 1 impact word max per sentence. Overuse = everything screams = nothing works.</p>
          </div>
        </section>

        <section className="bg-panel border border-border rounded-xl p-12 mt-20">
          <span className="text-accent font-bold text-[11px] tracking-[2px] uppercase block mb-4">ADVANCED: RULE BREAKING</span>
          <h3 className="text-white font-bold text-2xl mb-8">When to break the rules?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-2">
              <h4 className="text-white font-bold text-sm">01. Dual Hooks</h4>
              <p className="text-dim text-xs leading-relaxed">Highlight 2 words intentionally when both carry equal impact.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-bold text-sm">02. Raw Look</h4>
              <p className="text-dim text-xs leading-relaxed">Remove gradient for authenticity. Raw look = trending in 2025.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-bold text-sm">03. Asymmetry</h4>
              <p className="text-dim text-xs leading-relaxed">Use imperfect alignment. Intentional asymmetry signals confidence.</p>
            </div>
          </div>
          <p className="text-dim italic text-base">"Rules are for those who haven't mastered them yet."</p>
        </section>
      </div>
    </div>
  );
};

const FontsPage = () => (
  <div className="bg-bg min-h-screen pt-[56px] pb-20">
    <div className="max-w-[1100px] mx-auto px-8">
      <div className="py-16">
        <h1 className="font-bebas text-7xl text-white">FONT DIRECTORY</h1>
        <p className="text-dim text-base mt-2">The four pillars of video typography.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { 
            cat: 'SERIF', 
            desc: 'Classic, trustworthy, traditional. Use for high-end luxury, history, or formal narratives.',
            avoid: 'Avoid for fast-paced tech or modern streetwear edits.',
            samples: ['Playfair Display', 'Libre Baskerville'],
            pairing: 'Pair with: Inter (Sans)'
          },
          { 
            cat: 'SANS-SERIF', 
            desc: 'Modern, clean, efficient. The standard for digital content and subtitles.',
            avoid: 'Avoid when trying to convey deep historical weight.',
            samples: ['Inter', 'Figtree'],
            pairing: 'Pair with: Playfair (Serif)'
          },
          { 
            cat: 'DISPLAY', 
            desc: 'Bold, unique, loud. Designed for headlines and hooks only.',
            avoid: 'Never use for body text or small subtitles.',
            samples: ['Bebas Neue', 'Space Grotesk'],
            pairing: 'Pair with: Inter (Sans)'
          },
          { 
            cat: 'MONOSPACE', 
            desc: 'Technical, raw, precise. Use for data, code, or brutalist accents.',
            avoid: 'Avoid for emotional or soft storytelling.',
            samples: ['JetBrains Mono'],
            pairing: 'Pair with: Any Bold Sans'
          }
        ].map((item) => (
          <div key={item.cat} className="card-base">
            <h3 className="text-2xl font-bebas mb-4 tracking-wider text-accent">{item.cat}</h3>
            <p className="text-sm text-white mb-4 leading-relaxed">{item.desc}</p>
            <p className="text-xs text-danger mb-8 italic">{item.avoid}</p>
            
            <div className="space-y-8 border-t border-border pt-8">
              {item.samples.map(s => (
                <div key={s} className="space-y-2">
                  <span className="text-[10px] text-dim font-bold uppercase">{s}</span>
                  <div className="text-4xl text-white truncate" style={{ fontFamily: s }}>
                    The Quick Brown Fox
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-4 border-t border-border-subtle text-accent text-[10px] font-bold uppercase tracking-widest">
              {item.pairing}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FormatsPage = () => (
  <div className="bg-bg min-h-screen pt-[56px] pb-20">
    <div className="max-w-[1100px] mx-auto px-8">
      <div className="py-16">
        <h1 className="font-bebas text-7xl text-white">FORMAT OPTIMIZATION</h1>
        <p className="text-dim text-base mt-2">Design specifically for the platform constraints.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {[
          {
            title: 'REELS / SHORTS / TIKTOK',
            ratio: '9:16 Vertical',
            safe: 'Center 60% (Avoid UI overlays)',
            size: '80px - 120px (Hook) | 24px (Sub)',
            tracking: '0.963 (Tight)',
            leading: '0.9 (Tight)',
            anim: 'Pop / Slide Up (Snappy)',
            hook: 'Top 1/3 or Center',
            color: 'High Contrast (White/Yellow)'
          },
          {
            title: 'YOUTUBE / LONG FORM',
            ratio: '16:9 Horizontal',
            safe: 'Lower 1/3 or Full Width',
            size: '140px - 200px (Hook) | 32px (Sub)',
            tracking: '1.0 (Normal)',
            leading: '1.2 (Readable)',
            anim: 'Fade / Kinetic (Smooth)',
            hook: 'Center or Left Aligned',
            color: 'Brand Palette / Muted'
          },
          {
            title: 'PODCAST / INTERVIEW',
            ratio: 'Variable',
            safe: 'Bottom 20%',
            size: '60px (Name) | 18px (Role)',
            tracking: '1.05 (Slightly Wide)',
            leading: '1.4 (Clean)',
            anim: 'Smooth Fade (Subtle)',
            hook: 'Bottom Left',
            color: 'Muted / Monochrome'
          },
          {
            title: 'GAMING / FAST PACE',
            ratio: '9:16 or 16:9',
            safe: 'Center Only',
            size: '100px (Impact)',
            tracking: '0.95 (Very Tight)',
            leading: '0.85 (Overlapping)',
            anim: 'Shake / Glitch',
            hook: 'Center',
            color: 'Vibrant / Neon'
          }
        ].map(f => (
          <div key={f.title} className="card-base">
            <h3 className="text-xl font-bebas mb-8 tracking-wider text-accent">{f.title}</h3>
            <div className="space-y-4">
              {Object.entries(f).filter(([k]) => k !== 'title').map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border-subtle pb-2">
                  <span className="text-[10px] text-dim font-bold uppercase tracking-widest">{k}</span>
                  <span className="text-sm font-medium text-white">{v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AdvancedPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="py-16">
          <h1 className="font-bebas text-7xl text-white">ADVANCED TECHNIQUES</h1>
          <p className="text-dim text-base mt-2">The secrets of high-end motion design.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            {['COMPOSITE MODES', 'KINETIC TIMING', 'MOTION EASING', 'BRAND PRESETS'].map((t, i) => (
              <button 
                key={t}
                onClick={() => setActiveTab(i)}
                className={`w-full text-left p-6 rounded-lg border transition-all ${activeTab === i ? 'bg-accent border-accent text-black font-bold' : 'bg-card border-border text-dim hover:border-accent-border'}`}
              >
                <span className="text-[10px] block mb-1 opacity-60">0{i+1}</span>
                {t}
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 card-base p-12 min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {activeTab === 0 && (
                <motion.div 
                  key="tab0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-white font-bold text-3xl">EXCLUSION MODE</h2>
                  <p className="text-dim text-lg leading-relaxed">
                    Use <span className="text-white font-bold">Exclusion</span> or <span className="text-white font-bold">Difference</span> modes to make text readable over any background color. This is a secret weapon for high-end fashion and tech edits.
                  </p>
                  <div className="relative h-40 w-full bg-gradient-to-r from-white to-black rounded-lg overflow-hidden flex items-center justify-center">
                    <span className="text-6xl font-black mix-blend-exclusion text-white">CONTRAST</span>
                  </div>
                </motion.div>
              )}

              {activeTab === 1 && (
                <motion.div 
                  key="tab1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-white font-bold text-3xl">3 FRAME RULE</h2>
                  <p className="text-dim text-lg leading-relaxed">
                    Text should appear exactly <span className="text-accent font-bold">3 frames</span> before the audio peak. This creates a psychological "anticipation" that makes the edit feel tighter.
                  </p>
                  <div className="bg-panel p-8 rounded-lg border border-border font-mono text-xs space-y-2">
                    <div className="flex gap-2"><span className="text-accent">Frame 01:</span> Audio Peak - 3</div>
                    <div className="flex gap-2"><span className="text-accent">Frame 02:</span> Audio Peak - 2</div>
                    <div className="flex gap-2"><span className="text-accent">Frame 03:</span> Audio Peak - 1 (Impact visual)</div>
                    <div className="flex gap-2 text-white font-bold"><span className="text-success">Frame 04:</span> AUDIO IMPACT</div>
                  </div>
                </motion.div>
              )}

              {activeTab === 2 && (
                <motion.div 
                  key="tab2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-white font-bold text-3xl">PREMIUM EASING</h2>
                  <p className="text-dim text-lg leading-relaxed">
                    Never use linear motion. Use <span className="text-accent font-bold">Cubic Bezier (0.16, 1, 0.3, 1)</span> for a premium, snappy feel that mimics high-end motion graphics.
                  </p>
                  <div className="flex flex-col items-center gap-12">
                    <motion.div
                      animate={{ x: [-100, 100, -100] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 bg-dim rounded flex items-center justify-center text-[10px] font-bold"
                    >
                      LINEAR
                    </motion.div>
                    <motion.div
                      animate={{ x: [-100, 100, -100] }}
                      transition={{ duration: 2, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
                      className="w-12 h-12 bg-accent rounded flex items-center justify-center text-[10px] font-bold text-black"
                    >
                      PREMIUM
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {activeTab === 3 && (
                <motion.div 
                  key="tab3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-white font-bold text-3xl">BRAND PRESETS</h2>
                  <p className="text-dim text-lg leading-relaxed">
                    Consistency is authority. Build a preset system with fixed colors, tracking, and leading. Never "eye-ball" it for every video.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="card-base border-accent/20">
                      <div className="h-2 w-12 bg-accent rounded mb-4" />
                      <div className="text-xs font-bold">PRIMARY PRESET</div>
                    </div>
                    <div className="card-base opacity-50">
                      <div className="h-2 w-12 bg-dim rounded mb-4" />
                      <div className="text-xs font-bold">SECONDARY PRESET</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

const PresetsPage = ({ onApply }: { onApply: (p: Preset) => void }) => {
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', 'MINIMAL', 'BOLD', 'EDITORIAL', 'MODERN', 'RETRO'];

  const filteredPresets = filter === 'ALL' ? PRESETS : PRESETS.filter(p => p.category === filter);

  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="py-16">
          <h1 className="font-bebas text-7xl text-white">PRESETS</h1>
          <p className="text-dim text-base mt-2">40 production-ready typography systems. Click to apply to playground.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map(c => (
            <button 
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-lg text-xs font-bold border transition-all ${filter === c ? 'bg-accent border-accent text-black' : 'bg-card border-border text-dim hover:border-accent-border'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredPresets.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02 }}
              onClick={() => onApply(p)}
              className="card-base group cursor-pointer hover:border-accent transition-all flex flex-col justify-between min-h-[160px]"
            >
              <div>
                <span className="text-[9px] font-bold text-accent uppercase tracking-[2px] mb-2 block">{p.category}</span>
                <h3 className="text-white font-bold text-sm group-hover:text-accent transition-colors">{p.name}</h3>
              </div>
              
              <div className="mt-6 flex flex-col items-center justify-center p-4 bg-bg/50 rounded border border-border-subtle overflow-hidden">
                <span className="text-xs truncate w-full text-center" style={{ fontFamily: p.bigFont, fontWeight: p.bigWeight }}>{p.bigText}</span>
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] text-dim font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                <span>APPLY PRESET</span>
                <Plus className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PG_CANVAS_W = 1080;  // Real Instagram width
const PG_CANVAS_H = 1920;  // Real Instagram height
const PG_DISPLAY_SCALE = 0.375; // 1080 * 0.375 = 405px display width
                                // 1920 * 0.375 = 720px display height

// Scale factor from RLS reference (390px phone) to real 1080px canvas
const SCALE_TO_CANVAS = 1080 / 390; // = 2.769

// Scale text-shadow blur/spread values
function pgScaleShadow(shadowStr: string, scale: number) {
  if (!shadowStr || shadowStr === 'none') return shadowStr;
  return shadowStr.replace(/(-?\d+\.?\d*)px/g, (match, num) => {
    return Math.round(parseFloat(num) * scale) + 'px';
  });
}

// Scale webkit-text-stroke width
function pgScaleStroke(strokeStr: string, scale: number) {
  if (!strokeStr || strokeStr === 'none') return strokeStr;
  return strokeStr.replace(/(-?\d+\.?\d*)px/, (match, num) => {
    return Math.round(parseFloat(num) * scale) + 'px';
  });
}

function pgColorToHex(colorStr: string) {
  // Simple hex passthrough
  if (colorStr.startsWith('#') && colorStr.length <= 7) return colorStr;
  // For named colors or rgba — create temp element
  const tmp = document.createElement('div');
  tmp.style.color = colorStr;
  document.body.appendChild(tmp);
  const computed = getComputedStyle(tmp).color;
  document.body.removeChild(tmp);
  const m = computed.match(/\d+/g);
  if (m && m.length >= 3) {
    return '#' + [m[0],m[1],m[2]].map(n => parseInt(n).toString(16).padStart(2,'0')).join('');
  }
  return '#FF3B3B';
}

const PlaygroundPage = ({ initialLayers }: { initialLayers: TextLayer[] }) => {
  const [layers, setLayers] = useState<TextLayer[]>(initialLayers.length > 0 ? initialLayers : [
    { id: '1', text: 'BIG TEXT', fontFamily: 'Figtree', fontSize: 120, fontWeight: 900, tracking: -4, leading: 1, x: 0, y: -20, opacity: 1, stroke: false, color: '#FFFFFF' },
    { id: '2', text: 'Small subtext goes here', fontFamily: 'Inter', fontSize: 24, fontWeight: 400, tracking: 4, leading: 1, x: 0, y: 60, opacity: 0.6, stroke: false, isSmall: true, color: '#FFFFFF' }
  ]);
  const [bgValue, setBgValue] = useState('#0d0d0d');
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [ctrlAActive, setCtrlAActive] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('rlsPlaygroundPayload');
    if (raw) {
      sessionStorage.removeItem('rlsPlaygroundPayload');
      try {
        const d = JSON.parse(raw);
        setTimeout(() => {
          setBgValue(d.bgValue);
          setBgImage(null);
          
          const posMap: Record<string, { x: number, y: number }> = {
            'center': { x: 0, y: 0 },
            'bottom':  { x: 0, y: 700 },
            'top':     { x: 0, y: -700 }
          };
          const pos = posMap[d.textPosition] || { x: 0, y: 0 };

          const newLayers = [
            {
              id: '1',
              text: d.bigText,
              fontFamily: d.bigFontFamily,
              fontSize: Math.round(d.bigFontSize * SCALE_TO_CANVAS),
              fontWeight: d.bigFontWeight,
              color: d.bigColor,
              tracking: Math.round((d.bigLetterSpacing || 0) * SCALE_TO_CANVAS),
              leading: d.bigLineHeight,
              x: pos.x,
              y: pos.y,
              opacity: d.bigOpacity,
              stroke: d.bigWebkitStroke && d.bigWebkitStroke !== 'none',
              webkitTextStroke: pgScaleStroke(d.bigWebkitStroke, SCALE_TO_CANVAS),
              textShadow: pgScaleShadow(d.bigTextShadow, SCALE_TO_CANVAS),
              textTransform: d.bigTextTransform
            },
            {
              id: '2',
              text: d.smallText,
              fontFamily: d.smallFontFamily || 'Inter',
              fontSize: Math.round(d.smallFontSize * SCALE_TO_CANVAS),
              fontWeight: d.smallFontWeight,
              color: d.smallColor,
              tracking: Math.round((d.smallLetterSpacing || 0) * SCALE_TO_CANVAS),
              leading: 1.4,
              x: pos.x,
              y: pos.y + Math.round(d.bigFontSize * SCALE_TO_CANVAS * 1.4),
              opacity: d.smallOpacity,
              stroke: false,
              isSmall: true,
              textShadow: pgScaleShadow(d.smallTextShadow, SCALE_TO_CANVAS),
              textTransform: d.smallTextTransform
            }
          ];
          setLayers(newLayers);
          setSelectedId('1');
        }, 200);
      } catch(err) {}
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'a') {
        e.preventDefault();
        setCtrlAActive(true);
      }
      if (e.key === 'Escape') {
        setCtrlAActive(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const [history, setHistory] = useState<TextLayer[][]>([layers]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string>(layers[0].id);
  const [safeZone, setSafeZone] = useState(false);
  const [gridSize, setGridSize] = useState<'COMPACT' | 'DEFAULT' | 'LARGE'>('DEFAULT');

  // ── PLAYGROUND CANVAS DRAG ──────────────────────────────────
  useEffect(() => {
    const container = document.querySelector('.pg-canvas-container');
    if (!container) return;

    let isDragging = false;
    let dragLayerIdx: number | null = null;
    let mouseStartX = 0;
    let mouseStartY = 0;
    let allLayerStarts: { x: number, y: number }[] = [];

    const clientToCanvas = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const displayX = clientX - rect.left;
      const displayY = clientY - rect.top;
      return {
        x: displayX / PG_DISPLAY_SCALE,
        y: displayY / PG_DISPLAY_SCALE
      };
    };

    const getLayerAtPoint = (cx: number, cy: number) => {
      for (let i = layers.length - 1; i >= 0; i--) {
        const l = layers[i];
        if (!l || l.opacity === 0) continue;

        const fontSize = l.fontSize || 100;
        const text = l.text || '';
        const lines = text.split('\n');
        const maxLineLen = Math.max(...lines.map(ln => ln.length), 1);
        const lineH = (l.leading || 1.2) * fontSize;
        const totalH = lines.length * lineH;

        // Approximate width
        const approxW = Math.min(maxLineLen * fontSize * 0.6, PG_CANVAS_W * 0.9);

        const lx = PG_CANVAS_W / 2 + (l.x || 0);
        const ly = PG_CANVAS_H / 2 + (l.y || 0);

        const hitPad = 30;
        if (
          cx >= lx - approxW / 2 - hitPad &&
          cx <= lx + approxW / 2 + hitPad &&
          cy >= ly - totalH / 2 - hitPad &&
          cy <= ly + totalH / 2 + hitPad
        ) {
          return i;
        }
      }
      return null;
    };

    const handleMouseDown = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top  || e.clientY > rect.bottom
      ) return;

      const { x, y } = clientToCanvas(e.clientX, e.clientY);
      const idx = getLayerAtPoint(x, y);
      if (idx === null) return;

      isDragging = true;
      dragLayerIdx = idx;
      mouseStartX = e.clientX;
      mouseStartY = e.clientY;

      allLayerStarts = layers.map(l => ({ x: l.x, y: l.y }));
      
      setSelectedId(layers[idx].id);
      e.preventDefault();
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) {
        const rect = container.getBoundingClientRect();
        if (
          e.clientX >= rect.left && e.clientX <= rect.right &&
          e.clientY >= rect.top  && e.clientY <= rect.bottom
        ) {
          const { x, y } = clientToCanvas(e.clientX, e.clientY);
          const hit = getLayerAtPoint(x, y);
          (container as HTMLElement).style.cursor = hit !== null ? 'grab' : 'default';
        } else {
          (container as HTMLElement).style.cursor = 'default';
        }
        return;
      }

      const dx = (e.clientX - mouseStartX) / PG_DISPLAY_SCALE;
      const dy = (e.clientY - mouseStartY) / PG_DISPLAY_SCALE;

      setLayers(prev => prev.map((l, i) => {
        if (ctrlAActive || i === dragLayerIdx) {
          const start = allLayerStarts[i];
          return { ...l, x: start.x + dx, y: start.y + dy };
        }
        return l;
      }));
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setHistory(prev => {
          const newHistory = prev.slice(0, historyIndex + 1);
          // We need the latest layers here, but setLayers is async. 
          // However, in this context, 'layers' is from the closure.
          // To be safe, we'd usually use a functional update or a ref.
          // But since we want to commit the END state, we'll just use the current layers.
          newHistory.push(layers); 
          return newHistory;
        });
        setHistoryIndex(prev => prev + 1);
      }
      isDragging = false;
      dragLayerIdx = null;
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      (container as HTMLElement).style.cursor = 'default';
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [layers, ctrlAActive, historyIndex]);

  const selectedLayer = layers.find(l => l.id === selectedId) || layers[0];

  const updateLayer = (id: string, updates: Partial<TextLayer>) => {
    const newLayers = layers.map(l => l.id === id ? { ...l, ...updates } : l);
    setLayers(newLayers);
    
    // Add to history
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newLayers);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const updateAllLayers = (updates: Partial<TextLayer>) => {
    const newLayers = layers.map(l => ({ ...l, ...updates }));
    setLayers(newLayers);
    
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newLayers);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const moveLayer = (id: string, direction: 'UP' | 'DOWN') => {
    const index = layers.findIndex(l => l.id === id);
    if (direction === 'UP' && index < layers.length - 1) {
      const newLayers = [...layers];
      [newLayers[index], newLayers[index + 1]] = [newLayers[index + 1], newLayers[index]];
      setLayers(newLayers);
    } else if (direction === 'DOWN' && index > 0) {
      const newLayers = [...layers];
      [newLayers[index], newLayers[index - 1]] = [newLayers[index - 1], newLayers[index]];
      setLayers(newLayers);
    }
  };

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      setLayers(prev);
      setHistoryIndex(historyIndex - 1);
    }
  }, [history, historyIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        undo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo]);

  const copyCSS = () => {
    const css = layers.map(l => `
/* ${l.text} */
.layer-${l.id} {
  font-family: '${l.fontFamily}';
  font-size: ${l.fontSize}px;
  font-weight: ${l.fontWeight};
  color: ${l.color || '#FFFFFF'};
  letter-spacing: ${l.tracking}px;
  line-height: ${l.leading};
  opacity: ${l.opacity};
  text-transform: ${l.textTransform || 'none'};
  ${l.textShadow ? `text-shadow: ${l.textShadow};` : ''}
  ${l.stroke ? `-webkit-text-stroke: ${l.webkitTextStroke || '1px white'}; color: transparent;` : ''}
}`).join('\n');
    navigator.clipboard.writeText(css);
    alert('CSS Copied to clipboard!');
  };

  const handleUploadBgImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBgImage(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSetTextPosition = (pos: string) => {
    const PG_POS_MAP: Record<string, { x: number, y: number }> = {
      'top-left':    { x: -120, y: -240 },
      'top-center':  { x: 0,    y: -240 },
      'top-right':   { x: 120,  y: -240 },
      'mid-left':    { x: -120, y: 0    },
      'mid-center':  { x: 0,    y: 0    },
      'mid-right':   { x: 120,  y: 0    },
      'bot-left':    { x: -120, y: 200  },
      'bot-center':  { x: 0,    y: 200  },
      'bot-right':   { x: 120,  y: 200  }
    };
    const offsets = PG_POS_MAP[pos];
    if (!offsets) return;

    if (ctrlAActive) {
      updateAllLayers({ x: offsets.x, y: offsets.y });
    } else {
      updateLayer(selectedId, { x: offsets.x, y: offsets.y });
    }
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;

    const newLayers = [...layers];
    const dragged = newLayers.splice(dragIndex, 1)[0];
    newLayers.splice(index, 0, dragged);
    setLayers(newLayers);
    setDragIndex(null);
  };

  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="max-w-[1400px] mx-auto px-8 py-12 flex flex-col lg:flex-row gap-8">
        {/* CANVAS AREA */}
        <div className="flex-1 space-y-6">
          <div className="flex justify-between items-center bg-card p-4 border border-border rounded-lg">
            <div className="flex gap-2">
              {(['COMPACT', 'DEFAULT', 'LARGE'] as const).map(s => (
                <button 
                  key={s}
                  onClick={() => setGridSize(s)}
                  className={`px-3 py-1 text-[10px] font-bold tracking-widest uppercase border border-border rounded transition-all ${gridSize === s ? 'bg-accent text-black border-accent' : 'text-dim hover:border-accent-border'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={() => setSafeZone(!safeZone)} className={`p-2 border border-border rounded transition-all ${safeZone ? 'text-accent border-accent' : 'text-dim hover:border-accent-border'}`}>
                {safeZone ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button onClick={undo} className="p-2 border border-border rounded text-dim hover:text-white hover:border-accent-border transition-all">
                <RotateCcw className="w-4 h-4" />
              </button>
              <button onClick={copyCSS} className="px-4 py-2 border border-border rounded text-dim hover:text-white hover:border-accent-border transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                <Copy className="w-4 h-4" /> COPY CSS
              </button>
            </div>
          </div>

          <div className="pg-canvas-outer mx-auto pg-canvas-container">
            {safeZone && (
              <div className="absolute inset-0 pointer-events-none z-20">
                <div className="absolute inset-[10%] border border-dashed border-white/10" />
                <div className="absolute inset-[20%] border border-dashed border-white/5" />
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5" />
                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/5" />
              </div>
            )}
            
            <div 
              className="pg-canvas"
              style={{ 
                background: bgImage ? `url(${bgImage}) center/cover no-repeat` : bgValue,
              }}
            >
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                {layers.map(l => (
                  <motion.div
                    key={l.id}
                    style={{
                      fontFamily: l.fontFamily,
                      fontSize: `${l.fontSize}px`,
                      fontWeight: l.fontWeight,
                      letterSpacing: `${l.tracking}px`,
                      lineHeight: l.leading,
                      opacity: l.opacity,
                      transform: `translate(${l.x}px, ${l.y}px)`,
                      WebkitTextStroke: l.stroke ? (l.webkitTextStroke || '1px white') : 'none',
                      color: l.stroke && (l.color === 'transparent' || !l.color) ? 'transparent' : (l.color || 'white'),
                      textShadow: l.textShadow,
                      textTransform: l.textTransform as any,
                      zIndex: selectedId === l.id ? 10 : 1,
                      whiteSpace: 'pre-line',
                      position: 'absolute'
                    }}
                    className={`text-center select-none ${selectedId === l.id ? 'ring-2 ring-accent ring-offset-8 ring-offset-black rounded' : ''} ${ctrlAActive ? 'pg-layer-selected' : ''}`}
                  >
                    {l.text}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          <div className="pg-canvas-label">CANVAS: 1080 × 1920 (PORTRAIT 9:16)</div>
        </div>

        {/* CONTROLS SIDEBAR */}
        <div className="w-full lg:w-[400px] space-y-6">
          <div className="card-base">
            <div className="flex items-center gap-2 mb-8">
              <Layers className="w-4 h-4 text-accent" />
              <h3 className="text-xs font-bold tracking-widest uppercase">Layers</h3>
            </div>
            
            <div className="space-y-2 mb-8">
              {layers.map((l, index) => (
                <div 
                  key={l.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={() => setDragIndex(null)}
                  onClick={() => setSelectedId(l.id)}
                  className={`p-4 border rounded-lg cursor-grab active:cursor-grabbing flex justify-between items-center transition-all ${selectedId === l.id ? 'border-accent bg-accent/5' : 'border-border bg-panel hover:border-accent-border'} ${dragIndex === index ? 'pg-dragging' : ''} ${ctrlAActive ? 'pg-layer-selected' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col gap-1">
                      <button onClick={(e) => { e.stopPropagation(); moveLayer(l.id, 'UP'); }} className="p-0.5 text-dim hover:text-accent"><ChevronUp className="w-3 h-3" /></button>
                      <button onClick={(e) => { e.stopPropagation(); moveLayer(l.id, 'DOWN'); }} className="p-0.5 text-dim hover:text-accent"><ChevronDown className="w-3 h-3" /></button>
                    </div>
                    <span className="text-xs font-medium truncate max-w-[150px]">{l.text}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); updateLayer(l.id, { opacity: l.opacity === 0 ? 1 : 0 }); }} className="p-1 text-dim hover:text-white">
                      {l.opacity === 0 ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                    {layers.length > 1 && (
                      <button onClick={(e) => { e.stopPropagation(); setLayers(layers.filter(x => x.id !== l.id)); }} className="p-1 text-dim hover:text-danger">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <button 
                onClick={() => {
                  const id = Math.random().toString(36).substr(2, 9);
                  setLayers([...layers, { ...layers[0], id, text: 'NEW LAYER', y: layers[layers.length-1].y + 40 }]);
                }}
                className="w-full p-4 border border-dashed border-border rounded-lg text-dim hover:text-white hover:border-accent-border text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-3 h-3" /> Add Layer
              </button>
            </div>

            <div className="space-y-8 border-t border-border pt-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-dim uppercase tracking-widest">Text Content</label>
                <textarea 
                  value={selectedLayer.text} 
                  onChange={(e) => updateLayer(selectedId, { text: e.target.value })}
                  className="pg-textarea"
                  rows={3}
                  placeholder="Enter text..."
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold text-dim uppercase tracking-widest">Font Family</label>
                <select 
                  value={selectedLayer.fontFamily} 
                  onChange={(e) => updateLayer(selectedId, { fontFamily: e.target.value })}
                  className="w-full bg-panel border border-border rounded-lg p-3 text-sm text-white focus:border-accent outline-none transition-all appearance-none"
                >
                  <optgroup label="── DISPLAY ──">
                    <option value="Bebas Neue">Bebas Neue</option>
                    <option value="Anton">Anton</option>
                    <option value="Russo One">Russo One</option>
                    <option value="Black Han Sans">Black Han Sans</option>
                    <option value="Oswald">Oswald</option>
                    <option value="Barlow Condensed">Barlow Condensed</option>
                    <option value="Barlow">Barlow</option>
                    <option value="Teko">Teko</option>
                    <option value="Big Shoulders Display">Big Shoulders Display</option>
                    <option value="Big Shoulders Text">Big Shoulders Text</option>
                    <option value="Passion One">Passion One</option>
                    <option value="Alfa Slab One">Alfa Slab One</option>
                    <option value="Bangers">Bangers</option>
                    <option value="Lilita One">Lilita One</option>
                    <option value="Acme">Acme</option>
                    <option value="Righteous">Righteous</option>
                    <option value="Abril Fatface">Abril Fatface</option>
                    <option value="Boogaloo">Boogaloo</option>
                  </optgroup>
                  <optgroup label="── MODERN SANS ──">
                    <option value="Montserrat">Montserrat</option>
                    <option value="Inter">Inter</option>
                    <option value="Figtree">Figtree</option>
                    <option value="DM Sans">DM Sans</option>
                    <option value="Poppins">Poppins</option>
                    <option value="Syne">Syne</option>
                    <option value="Space Grotesk">Space Grotesk</option>
                    <option value="Raleway">Raleway</option>
                    <option value="Nunito">Nunito</option>
                    <option value="Nunito Sans">Nunito Sans</option>
                    <option value="Rubik">Rubik</option>
                    <option value="Manrope">Manrope</option>
                    <option value="Outfit">Outfit</option>
                    <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                    <option value="Epilogue">Epilogue</option>
                    <option value="Mulish">Mulish</option>
                    <option value="Work Sans">Work Sans</option>
                    <option value="Karla">Karla</option>
                    <option value="Quicksand">Quicksand</option>
                    <option value="Josefin Sans">Josefin Sans</option>
                    <option value="Varela Round">Varela Round</option>
                    <option value="Questrial">Questrial</option>
                    <option value="Ubuntu">Ubuntu</option>
                    <option value="Hind">Hind</option>
                    <option value="Hind Siliguri">Hind Siliguri</option>
                    <option value="Lato">Lato</option>
                    <option value="Roboto">Roboto</option>
                    <option value="Open Sans">Open Sans</option>
                    <option value="Noto Sans">Noto Sans</option>
                    <option value="Source Sans 3">Source Sans 3</option>
                    <option value="PT Sans">PT Sans</option>
                    <option value="IBM Plex Sans">IBM Plex Sans</option>
                  </optgroup>
                  <optgroup label="── CONDENSED ──">
                    <option value="Saira Condensed">Saira Condensed</option>
                    <option value="Saira">Saira</option>
                    <option value="Rajdhani">Rajdhani</option>
                    <option value="Kanit">Kanit</option>
                    <option value="Prompt">Prompt</option>
                    <option value="Titillium Web">Titillium Web</option>
                    <option value="Exo">Exo</option>
                    <option value="Exo 2">Exo 2</option>
                    <option value="Oxanium">Oxanium</option>
                  </optgroup>
                  <optgroup label="── TECH / MONO ──">
                    <option value="Orbitron">Orbitron</option>
                    <option value="Chakra Petch">Chakra Petch</option>
                    <option value="JetBrains Mono">JetBrains Mono</option>
                    <option value="Share Tech Mono">Share Tech Mono</option>
                    <option value="Source Code Pro">Source Code Pro</option>
                    <option value="Fira Code">Fira Code</option>
                    <option value="IBM Plex Mono">IBM Plex Mono</option>
                  </optgroup>
                  <optgroup label="── SERIF ──">
                    <option value="Cinzel">Cinzel</option>
                    <option value="Playfair Display">Playfair Display</option>
                    <option value="Cormorant Garamond">Cormorant Garamond</option>
                    <option value="Libre Baskerville">Libre Baskerville</option>
                    <option value="EB Garamond">EB Garamond</option>
                    <option value="Noto Serif">Noto Serif</option>
                    <option value="Merriweather">Merriweather</option>
                    <option value="Lora">Lora</option>
                    <option value="Crimson Text">Crimson Text</option>
                    <option value="Spectral">Spectral</option>
                    <option value="Bitter">Bitter</option>
                    <option value="Domine">Domine</option>
                    <option value="Zilla Slab">Zilla Slab</option>
                    <option value="Roboto Slab">Roboto Slab</option>
                    <option value="PT Serif">PT Serif</option>
                    <option value="Arvo">Arvo</option>
                    <option value="Cardo">Cardo</option>
                    <option value="Vollkorn">Vollkorn</option>
                    <option value="Josefin Slab">Josefin Slab</option>
                  </optgroup>
                  <optgroup label="── HANDWRITING ──">
                    <option value="Caveat">Caveat</option>
                    <option value="Special Elite">Special Elite</option>
                    <option value="Permanent Marker">Permanent Marker</option>
                    <option value="Kalam">Kalam</option>
                    <option value="Patrick Hand">Patrick Hand</option>
                    <option value="Architects Daughter">Architects Daughter</option>
                    <option value="Gochi Hand">Gochi Hand</option>
                    <option value="Dancing Script">Dancing Script</option>
                    <option value="Kaushan Script">Kaushan Script</option>
                    <option value="Pacifico">Pacifico</option>
                    <option value="Lobster">Lobster</option>
                    <option value="Fredoka">Fredoka</option>
                  </optgroup>
                  <optgroup label="── SCRIPT / CALLIGRAPHY ──">
                    <option value="Great Vibes">Great Vibes</option>
                    <option value="Sacramento">Sacramento</option>
                    <option value="Allura">Allura</option>
                    <option value="Satisfy">Satisfy</option>
                  </optgroup>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold text-dim uppercase tracking-widest">Text Color</label>
                <div className="pg-color-row">
                  {['#FFFFFF', '#F5A623', '#FF6B00', '#FF3B3B', '#00D4FF', '#00E676', '#AAAAAA', '#111111'].map(c => (
                    <div 
                      key={c}
                      onClick={() => updateLayer(selectedId, { color: c })}
                      className={`pg-color-dot ${selectedLayer.color === c ? 'pg-color-active' : ''}`}
                      style={{ background: c, borderColor: c === '#111111' ? '#444' : 'transparent' }}
                    />
                  ))}
                  <label className="pg-color-custom">
                    <input 
                      type="color" 
                      value={selectedLayer.color || '#FFFFFF'} 
                      onChange={(e) => updateLayer(selectedId, { color: e.target.value })}
                    />
                    <span className="pg-color-custom-icon">+</span>
                  </label>
                </div>
              </div>

              <div className="pg-section-divider"></div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-accent uppercase tracking-widest">Background</label>
                <div className="pg-bg-swatches">
                  {['#0d0d0d', '#1a0800', '#050010', '#FFFFFF', '#012010', '#150010'].map(c => (
                    <div 
                      key={c}
                      onClick={() => { setBgValue(c); setBgImage(null); }}
                      className={`pg-bg-swatch ${bgValue === c && !bgImage ? 'pg-bg-active' : ''}`}
                      style={{ background: c }}
                    />
                  ))}
                  <label className="pg-bg-swatch pg-bg-custom">
                    <input 
                      type="color" 
                      value={bgValue} 
                      onChange={(e) => { setBgValue(e.target.value); setBgImage(null); }}
                    />
                    <span className="pg-color-custom-icon">+</span>
                  </label>
                </div>
                <label className="pg-bg-upload-btn">
                  <span>⬆ Upload Background Image</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleUploadBgImage} />
                </label>
                {bgImage && (
                  <div className="pg-bg-preview-wrap">
                    <img src={bgImage} alt="BG Preview" className="w-full rounded-lg max-h-20 object-cover" />
                    <button onClick={() => setBgImage(null)} className="pg-bg-remove-btn">✕ Remove Image</button>
                  </div>
                )}
              </div>

              <div className="pg-section-divider"></div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-dim uppercase tracking-widest">Stroke</label>
                <div className="pg-stroke-row">
                  <label className="pg-toggle-wrap flex items-center gap-2 cursor-pointer">
                    <div 
                      onClick={() => updateLayer(selectedId, { stroke: !selectedLayer.stroke })}
                      className={`pg-toggle w-10 h-5 rounded-full relative transition-all ${selectedLayer.stroke ? 'bg-accent' : 'bg-border'}`}
                    >
                      <div className={`pg-toggle-knob absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${selectedLayer.stroke ? 'left-6' : 'left-1'}`} />
                    </div>
                    <span className="pg-toggle-label text-[10px] font-bold uppercase tracking-widest text-dim">Enable</span>
                  </label>
                </div>
                {selectedLayer.stroke && (
                  <div className="pg-stroke-inputs space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="flex gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="text-[9px] font-bold text-dim uppercase tracking-widest">Width (px)</div>
                        <input 
                          type="number" 
                          value={parseFloat(selectedLayer.webkitTextStroke?.split(' ')[0] || '2')} 
                          min="0" max="20" step="0.5"
                          onChange={(e) => {
                            const color = selectedLayer.webkitTextStroke?.split(' ').slice(1).join(' ') || '#FF3B3B';
                            updateLayer(selectedId, { webkitTextStroke: `${e.target.value}px ${color}` });
                          }}
                          className="pg-number-input"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="text-[9px] font-bold text-dim uppercase tracking-widest">Color</div>
                        <input 
                          type="color" 
                          value={pgColorToHex(selectedLayer.webkitTextStroke?.split(' ').slice(1).join(' ') || '#FF3B3B')} 
                          onChange={(e) => {
                            const width = selectedLayer.webkitTextStroke?.split(' ')[0] || '2px';
                            updateLayer(selectedId, { webkitTextStroke: `${width} ${e.target.value}` });
                          }}
                          className="pg-color-input-small"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="pg-section-divider"></div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-dim uppercase tracking-widest">Text Position</label>
                <div className="pg-position-grid">
                  {['top-left', 'top-center', 'top-right', 'mid-left', 'mid-center', 'mid-right', 'bot-left', 'bot-center', 'bot-right'].map(pos => (
                    <button 
                      key={pos}
                      onClick={() => handleSetTextPosition(pos)}
                      className="pg-pos-btn"
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-dim uppercase tracking-widest">
                    <span>Size</span>
                    <span>{selectedLayer.fontSize}</span>
                  </div>
                  <input type="range" min="10" max="300" value={selectedLayer.fontSize} onChange={(e) => updateLayer(selectedId, { fontSize: Number(e.target.value) })} className="slider-input" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-dim uppercase tracking-widest">
                    <span>Weight</span>
                    <span>{selectedLayer.fontWeight}</span>
                  </div>
                  <input type="range" min="100" max="900" step="100" value={selectedLayer.fontWeight} onChange={(e) => updateLayer(selectedId, { fontWeight: Number(e.target.value) })} className="slider-input" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-dim uppercase tracking-widest">
                    <span>Tracking</span>
                    <span>{selectedLayer.tracking}</span>
                  </div>
                  <input type="range" min="-20" max="50" value={selectedLayer.tracking} onChange={(e) => updateLayer(selectedId, { tracking: Number(e.target.value) })} className="slider-input" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-dim uppercase tracking-widest">
                    <span>Leading</span>
                    <span>{selectedLayer.leading}</span>
                  </div>
                  <input type="range" min="0.5" max="2" step="0.1" value={selectedLayer.leading} onChange={(e) => updateLayer(selectedId, { leading: Number(e.target.value) })} className="slider-input" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-dim uppercase tracking-widest">
                    <span>X Offset</span>
                    <span>{selectedLayer.x}</span>
                  </div>
                  <input type="range" min="-500" max="500" value={selectedLayer.x} onChange={(e) => updateLayer(selectedId, { x: Number(e.target.value) })} className="slider-input" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-dim uppercase tracking-widest">
                    <span>Y Offset</span>
                    <span>{selectedLayer.y}</span>
                  </div>
                  <input type="range" min="-500" max="500" value={selectedLayer.y} onChange={(e) => updateLayer(selectedId, { y: Number(e.target.value) })} className="slider-input" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-dim uppercase tracking-widest">Opacity</label>
                <div className="flex items-center gap-4 flex-1 max-w-[200px]">
                  <input type="range" min="0" max="1" step="0.1" value={selectedLayer.opacity} onChange={(e) => updateLayer(selectedId, { opacity: Number(e.target.value) })} className="slider-input" />
                  <span className="text-[10px] font-bold text-dim w-8">{Math.round(selectedLayer.opacity * 100)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="bg-bg min-h-screen pt-[56px] pb-20">
    <div className="max-w-[1100px] mx-auto px-8">
      <div className="py-24 text-center">
        <h1 className="font-bebas text-[120px] leading-none text-white">TYPE STUDIO</h1>
        <p className="text-accent font-bold text-sm tracking-[5px] uppercase mt-4">Typography isn’t decoration. It’s direction.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 py-20 border-t border-border">
        <div className="space-y-8">
          <h2 className="text-white font-bold text-4xl tracking-tight">THE MISSION</h2>
          <p className="text-dim text-lg leading-relaxed">
            Most video editors treat text as an afterthought. They download a font, drop it on the timeline, and hope for the best.
          </p>
          <p className="text-dim text-lg leading-relaxed">
            <span className="text-white font-bold">Type Studio</span> was built to change that. We believe typography is the bridge between a good edit and a professional production.
          </p>
        </div>
        <div className="card-base border-accent/30 p-12 flex flex-col justify-center">
          <div className="text-accent font-bebas text-6xl mb-4">"EDITING IS 50% TYPOGRAPHY"</div>
          <p className="text-dim text-sm">— Md Rukon, Creator</p>
        </div>
      </div>

      <div className="py-20 border-t border-border">
        <h2 className="text-white font-bold text-4xl tracking-tight mb-12">DESIGN PHILOSOPHY</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { t: 'INTENTION', d: 'Every pixel, every tracking value, every color choice must have a reason.' },
            { t: 'CONTRAST', d: 'If it doesn’t stand out, it doesn’t exist. Boldness requires sacrifice.' },
            { t: 'SYSTEMS', d: 'Great design is repeatable. We build systems, not one-offs.' },
          ].map(p => (
            <div key={p.t} className="space-y-4">
              <h3 className="text-accent font-bold text-sm tracking-widest">{p.t}</h3>
              <p className="text-dim text-base leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="py-20 border-t border-border text-center">
        <p className="text-dim text-sm mb-8">Built for the next generation of visual storytellers.</p>
        <div className="font-bebas text-4xl text-white">STAY BOLD. STAY CURIOUS.</div>
      </div>
    </div>
  </div>
);

const ReelsStylesPage = ({ setPage }: { setPage: (p: Page) => void }) => {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [fsOpenId, setFsOpenId] = useState<string | null>(null);

  const buildCSS = (s: any) => {
    const c = s.bigCSS;
    let str = `/* BIG TEXT */\nfont-family: ${c.fontFamily};\nfont-size: ${c.fontSize};\nfont-weight: ${c.fontWeight};\ncolor: ${c.color};\nletter-spacing: ${c.letterSpacing};\nline-height: ${c.lineHeight};\ntext-transform: ${c.textTransform};\nopacity: ${c.opacity};`;
    if (c.textShadow && c.textShadow !== 'none') str += `\ntext-shadow: ${c.textShadow};`;
    if (c.webkitTextStroke) str += `\n-webkit-text-stroke: ${c.webkitTextStroke};`;
    return str;
  };

  const buildSmallCSS = (s: any) => {
    if (!s.smallCSS) return '';
    const c = s.smallCSS;
    let str = `/* SMALL TEXT */\nfont-family: ${c.fontFamily};\nfont-size: ${c.fontSize};\nfont-weight: ${c.fontWeight};\ncolor: ${c.color};\nletter-spacing: ${c.letterSpacing};\ntext-transform: ${c.textTransform};\nopacity: ${c.opacity};`;
    if (c.textShadow) str += `\ntext-shadow: ${c.textShadow};`;
    return str;
  };

  const bigInline = (s: any) => {
    const c = s.bigCSS;
    const rawPx = parseFloat(c.fontSize);
    const scaled = Math.round(rawPx * 0.38) + 'px';
    const scaledLS = c.letterSpacing && c.letterSpacing !== '0px' && c.letterSpacing !== 'normal' && c.letterSpacing !== '0'
      ? (parseFloat(c.letterSpacing) * 0.4).toFixed(1) + 'px'
      : c.letterSpacing;
    return {
      fontFamily: `'${c.fontFamily}', sans-serif`,
      fontSize: scaled,
      fontWeight: c.fontWeight,
      color: c.color,
      letterSpacing: scaledLS,
      lineHeight: c.lineHeight,
      textTransform: c.textTransform as any,
      opacity: c.opacity,
      textShadow: c.textShadow && c.textShadow !== 'none' ? c.textShadow : undefined,
      WebkitTextStroke: c.webkitTextStroke
    };
  };

  const smallInline = (s: any) => {
    if (!s.smallCSS) return {};
    const c = s.smallCSS;
    const rawPx = parseFloat(c.fontSize);
    const scaled = Math.round(rawPx * 0.45) + 'px';
    const scaledLS = c.letterSpacing && c.letterSpacing !== '0px' && c.letterSpacing !== 'normal' && c.letterSpacing !== '0'
      ? (parseFloat(c.letterSpacing) * 0.4).toFixed(1) + 'px'
      : c.letterSpacing;
    return {
      fontFamily: `'${c.fontFamily}', sans-serif`,
      fontSize: scaled,
      fontWeight: c.fontWeight,
      color: c.color,
      letterSpacing: scaledLS,
      textTransform: c.textTransform as any,
      opacity: c.opacity,
      textShadow: c.textShadow
    };
  };

  const bigInlineFull = (s: any) => {
    const c = s.bigCSS;
    const rawPx = parseFloat(c.fontSize);
    const scaled = Math.round(rawPx * 0.82) + 'px';
    const scaledLS = c.letterSpacing && c.letterSpacing !== '0px' && c.letterSpacing !== 'normal' && c.letterSpacing !== '0'
      ? (parseFloat(c.letterSpacing) * 0.82).toFixed(1) + 'px'
      : c.letterSpacing;
    return {
      fontFamily: `'${c.fontFamily}', sans-serif`,
      fontSize: scaled,
      fontWeight: c.fontWeight,
      color: c.color,
      letterSpacing: scaledLS,
      lineHeight: c.lineHeight,
      textTransform: c.textTransform as any,
      opacity: c.opacity,
      textShadow: c.textShadow && c.textShadow !== 'none' ? c.textShadow : undefined,
      WebkitTextStroke: c.webkitTextStroke
    };
  };

  const smallInlineFull = (s: any) => {
    if (!s.smallCSS) return {};
    const c = s.smallCSS;
    const rawPx = parseFloat(c.fontSize);
    const scaled = Math.round(rawPx * 0.82) + 'px';
    const scaledLS = c.letterSpacing && c.letterSpacing !== '0px' && c.letterSpacing !== 'normal' && c.letterSpacing !== '0'
      ? (parseFloat(c.letterSpacing) * 0.82).toFixed(1) + 'px'
      : c.letterSpacing;
    return {
      fontFamily: `'${c.fontFamily}', sans-serif`,
      fontSize: scaled,
      fontWeight: c.fontWeight,
      color: c.color,
      letterSpacing: scaledLS,
      textTransform: c.textTransform as any,
      opacity: c.opacity,
      textShadow: c.textShadow
    };
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const handleCopyAll = (s: any) => {
    let text = buildCSS(s);
    if (s.smallCSS) text += '\n\n' + buildSmallCSS(s);
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(s.id + '_all');
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const handleOpenInPlayground = (s: any, e: React.MouseEvent) => {
    e.stopPropagation();
    const pgPayload = {
      bgValue: s.bgValue,
      bigText: s.bigText,
      bigFontFamily: s.bigCSS.fontFamily,
      bigFontSize: parseFloat(s.bigCSS.fontSize),
      bigFontWeight: parseInt(s.bigCSS.fontWeight),
      bigColor: s.bigCSS.color, // may be 'transparent'
      bigLetterSpacing: parseFloat(s.bigCSS.letterSpacing) || 0,
      bigLineHeight: parseFloat(s.bigCSS.lineHeight),
      bigTextTransform: s.bigCSS.textTransform,
      bigTextShadow: s.bigCSS.textShadow || 'none',
      bigOpacity: parseFloat(s.bigCSS.opacity),
      bigWebkitStroke: s.bigCSS.webkitTextStroke || 'none',
      smallText: s.smallText || '',
      smallFontFamily: s.smallCSS ? s.smallCSS.fontFamily : '',
      smallFontSize: s.smallCSS ? parseFloat(s.smallCSS.fontSize) : 14,
      smallFontWeight: s.smallCSS ? parseInt(s.smallCSS.fontWeight) : 400,
      smallColor: s.smallCSS ? s.smallCSS.color : 'rgba(255,255,255,0.5)',
      smallLetterSpacing: s.smallCSS ? (parseFloat(s.smallCSS.letterSpacing) || 0) : 0,
      smallTextTransform: s.smallCSS ? s.smallCSS.textTransform : 'none',
      smallTextShadow: s.smallCSS ? (s.smallCSS.textShadow || 'none') : 'none',
      smallOpacity: s.smallCSS ? parseFloat(s.smallCSS.opacity) : 1,
      textPosition: s.textPosition,
      styleName: s.name,
      styleCreator: s.creator
    };
    sessionStorage.setItem('rlsPlaygroundPayload', JSON.stringify(pgPayload));
    setPage('PLAYGROUND');
  };

  const filteredData = RLS_DATA.filter(s => filter === 'all' || s.categories.includes(filter));
  const activeStyle = openId ? RLS_DATA.find(x => x.id === openId) : null;
  const fsStyle = fsOpenId ? RLS_DATA.find(x => x.id === fsOpenId) : null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenId(null);
        setFsOpenId(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="rls-header">
        <span className="rls-badge">INSTAGRAM VIRAL REELS</span>
        <h1 className="rls-title">REELS <span>TYPOGRAPHY</span><br />STYLES</h1>
        <p className="rls-sub">Exact CSS from trending Instagram creators. Click any style to reveal & copy instantly.</p>
      </div>

      <div className="rls-filters">
        {[
          { id: 'all', label: '✦ All Styles' },
          { id: 'iman', label: '⚡ Iman Gadzhi' },
          { id: 'joseph', label: '🔥 Joseph' },
          { id: 'saqlain', label: '💡 Saqlain Khan' },
          { id: 'hormozi', label: '💰 Alex Hormozi' },
          { id: 'sumit', label: '🎬 Sumit Visuals' },
          { id: 'cinematic', label: '🎞 Cinematic' },
          { id: 'motivation', label: '🎯 Motivation' },
          { id: 'business', label: '💼 Business' },
          { id: 'tech', label: '🎮 Tech' }
        ].map(cat => (
          <button 
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`rls-filter ${filter === cat.id ? 'active' : ''}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="rls-grid">
        {filteredData.map(s => (
          <div 
            key={s.id} 
            id={`rlsCard_${s.id}`}
            className={`rls-card ${openId === s.id ? 'panel-open' : ''}`}
            onClick={() => setOpenId(s.id)}
          >
            <div className="rls-mockup-wrap">
              <div className="rls-iphone">
                <div className="rls-island"></div>
                <div className="rls-screen" style={{ background: s.bgValue }}>
                  <div className="rls-scanlines"></div>
                  <div className="rls-ig-top">
                    <span className="rls-ig-logo">Instagram</span>
                    <div className="rls-ig-avatar"></div>
                  </div>
                  <div className="rls-text-area" style={{ 
                    justifyContent: s.textPosition === 'bottom' ? 'flex-end' : s.textPosition === 'top' ? 'flex-start' : 'center',
                    paddingBottom: s.textPosition === 'bottom' ? '60px' : '60px',
                    paddingTop: s.textPosition === 'top' ? '50px' : '40px'
                  }}>
                    <div className="rls-big-text" style={{ ...bigInline(s) as any, whiteSpace: 'pre-line' }}>{s.bigText}</div>
                    {s.smallText && <div className="rls-small-text" style={{ ...smallInline(s) as any, whiteSpace: 'pre-line' }}>{s.smallText}</div>}
                  </div>
                  <div className="rls-ig-bottom">
                    <span className="rls-ig-icon">♡</span>
                    <span className="rls-ig-icon">💬</span>
                    <span className="rls-ig-icon" style={{ fontSize: '15px', fontWeight: 700 }}>↗</span>
                    <span className="rls-ig-icon">⊡</span>
                  </div>
                </div>
                <div className="rls-btn-vol-up"></div>
                <div className="rls-btn-vol-dn"></div>
                <div className="rls-btn-power"></div>
                
                {/* LABEL OVERLAY */}
                <div className="rls-card-label">
                  <span className="rls-card-name">{s.name}</span>
                  <span className="rls-card-creator">{s.creator}</span>
                </div>

                {/* HOVER OVERLAY */}
                <div className="rls-hover-overlay">
                  <button className="rls-btn-fullscreen" onClick={(e) => { e.stopPropagation(); setFsOpenId(s.id); }}>⛶ Full Screen</button>
                  <button className="rls-btn-show-css" onClick={(e) => { e.stopPropagation(); setOpenId(s.id); }}>{ '{ }' } Show CSS</button>
                  <button className="rls-btn-playground" onClick={(e) => handleOpenInPlayground(s, e)}>▶ Open in Playground</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULLSCREEN MODAL */}
      <div className={`rls-fs-backdrop ${fsOpenId ? 'open' : ''}`} onClick={() => setFsOpenId(null)}></div>
      <div className={`rls-fs-modal ${fsOpenId ? 'open' : ''}`}>
        <button className="rls-fs-close" onClick={() => setFsOpenId(null)}>✕</button>
        <div className="rls-fs-iphone">
          <div className="rls-fs-island"></div>
          <div className="rls-fs-screen" style={{ background: fsStyle?.bgValue }}>
            <div className="rls-scanlines"></div>
            <div className="rls-ig-top">
              <span className="rls-ig-logo">Instagram</span>
              <div className="rls-ig-avatar"></div>
            </div>
            <div className="rls-fs-text-area" style={{ 
              justifyContent: fsStyle?.textPosition === 'bottom' ? 'flex-end' : fsStyle?.textPosition === 'top' ? 'flex-start' : 'center',
              paddingBottom: fsStyle?.textPosition === 'bottom' ? '80px' : '90px',
              paddingTop: fsStyle?.textPosition === 'top' ? '80px' : '70px'
            }}>
              <div style={{ ...bigInlineFull(fsStyle || RLS_DATA[0]) as any, textAlign: 'center', whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
                {fsStyle?.bigText}
              </div>
              {fsStyle?.smallText && (
                <div style={{ ...smallInlineFull(fsStyle) as any, textAlign: 'center', wordBreak: 'break-word', whiteSpace: 'pre-line' }}>
                  {fsStyle.smallText}
                </div>
              )}
            </div>
            <div className="rls-ig-bottom">
              <span className="rls-ig-icon">♡</span>
              <span className="rls-ig-icon">💬</span>
              <span className="rls-ig-icon" style={{ fontSize: '20px', fontWeight: 700 }}>↗</span>
              <span className="rls-ig-icon">⊡</span>
            </div>
            <div className="rls-fs-vol-up"></div>
            <div className="rls-fs-vol-dn"></div>
            <div className="rls-fs-power"></div>
          </div>
        </div>
        <div className="rls-fs-label-wrap">
          <span className="rls-fs-name">{fsStyle?.name}</span>
          <span className="rls-fs-creator">{fsStyle?.creator}</span>
        </div>
      </div>

      {/* CSS DRAWER */}
      <div className={`rls-panel-backdrop ${openId ? 'open' : ''}`} onClick={() => setOpenId(null)}></div>
      <div className={`rls-panel-drawer ${openId ? 'open' : ''}`}>
        <div className="rls-drawer-handle"></div>
        <div className="rls-drawer-header">
          <div className="rls-drawer-title-wrap">
            <div className="rls-drawer-name">{activeStyle?.name}</div>
            <div className="rls-drawer-creator">{activeStyle?.creator}</div>
          </div>
          <button className="rls-drawer-close" onClick={() => setOpenId(null)}>✕</button>
        </div>
        <div className="rls-drawer-body">
          <div className="rls-drawer-col">
            <div className="rls-css-label">BIG TEXT</div>
            <pre className="rls-css-block">{activeStyle ? buildCSS(activeStyle) : ''}</pre>
            <button 
              className="rls-copy-btn" 
              onClick={() => activeStyle && handleCopy(buildCSS(activeStyle), activeStyle.id + '_big')}
            >
              {copiedId === (activeStyle?.id + '_big') ? '✓ Copied!' : '{ } Copy Big CSS'}
            </button>
          </div>
          <div className="rls-drawer-col">
            <div className="rls-css-label">SMALL TEXT</div>
            <pre className="rls-css-block rls-small-pre">
              {activeStyle?.smallCSS ? buildSmallCSS(activeStyle) : '/* No small text for this style */'}
            </pre>
            <button 
              className="rls-copy-btn" 
              onClick={() => activeStyle?.smallCSS && handleCopy(buildSmallCSS(activeStyle), activeStyle.id + '_small')}
            >
              {copiedId === (activeStyle?.id + '_small') ? '✓ Copied!' : '{ } Copy Small CSS'}
            </button>
            <button 
              className="rls-copy-all-btn" 
              onClick={() => activeStyle && handleCopyAll(activeStyle)}
            >
              {copiedId === (activeStyle?.id + '_all') ? '✓ All Copied!' : '⧉ Copy All CSS'}
            </button>
          </div>
        </div>
      </div>

      <div className="rls-tips-wrap">
        <div className="rls-tips-title">PRO TIPS FOR VIRAL REELS</div>
        <div className="rls-tips-grid">
          {[
            { h: 'GLOW = 2 LAYERS', b: 'Use double text-shadow: near radius at 0.8 opacity + far radius at 0.2 opacity. Creates depth, not just brightness.' },
            { h: 'OPACITY TRICK', b: 'Big text at 0.81 feels more natural than pure white. Reduces harsh contrast with dark backgrounds.' },
            { h: 'lowercase = authentic', b: 'Lowercase feels personal and raw. Uppercase = authority and power. Mix both = visual hierarchy.' },
            { h: 'TRACKING -2px', b: 'Tight letter-spacing on large Montserrat or Anton creates the premium compressed look top creators use.' },
            { h: 'COLOR THEORY', b: 'Green text → very dark green bg. Red text → dark red bg. Neon any color → pure #050505 black bg always.' },
            { h: 'POSITION = EMOTION', b: 'Bottom position = urgency and CTA. Center = bold statement. 70% from top = natural viewer reading zone.' }
          ].map((tip, i) => (
            <div key={i} className="rls-tip">
              <div className="rls-tip-h">{tip.h}</div>
              <div className="rls-tip-b">{tip.b}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FontGuidePage = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');

  const filteredFonts = FONTS.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || f.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-bg min-h-screen pt-[56px] pb-20">
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="py-16">
          <h1 className="font-bebas text-7xl text-white">FONT GUIDE</h1>
          <p className="text-dim text-base mt-2">The ultimate directory for video editors.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dim" />
            <input 
              type="text" 
              placeholder="Search fonts..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card border border-border rounded-lg pl-12 pr-4 py-3 text-sm text-white focus:border-accent outline-none"
            />
          </div>
          <div className="flex gap-2">
            {['ALL', 'SANS', 'SERIF', 'DISPLAY', 'MONO'].map(t => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded-lg text-[10px] font-bold border transition-all ${filter === t ? 'bg-accent border-accent text-black' : 'bg-card border-border text-dim hover:border-accent-border'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredFonts.map(f => (
            <div key={f.id} className="card-base flex flex-col lg:flex-row gap-12 p-10">
              <div className="lg:w-1/3">
                <span className="text-accent font-bold text-[10px] tracking-[2px] uppercase mb-2 block">{f.type}</span>
                <h3 className="text-white font-bold text-2xl mb-4">{f.name}</h3>
                <p className="text-dim text-sm leading-relaxed mb-6">{f.usage}</p>
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-danger uppercase tracking-widest">AVOID:</div>
                  <p className="text-dim text-xs italic">{f.avoidance}</p>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col justify-center items-center bg-bg/50 rounded-xl border border-border-subtle p-12 min-h-[200px]">
                <div className="text-center space-y-4 w-full">
                  <div className="text-6xl md:text-7xl text-white truncate" style={{ fontFamily: f.cssFamily, fontWeight: f.weights[f.weights.length-1] }}>
                    {f.sampleText}
                  </div>
                  <div className="text-dim text-xs font-mono uppercase tracking-widest">
                    Weights: {f.weights.join(', ')}
                  </div>
                </div>
              </div>

              <div className="lg:w-1/4 space-y-6">
                <div>
                  <div className="text-[10px] font-bold text-dim uppercase tracking-widest mb-2">PRO TIP:</div>
                  <p className="text-white text-xs leading-relaxed">{f.tips}</p>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-dim uppercase tracking-widest mb-2">FAMOUS USAGE:</div>
                  <p className="text-white text-xs leading-relaxed">{f.famousUsage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [playgroundLayers, setPlaygroundLayers] = useState<TextLayer[]>([]);

  const handleApplyPreset = (preset: Preset) => {
    const layers = preset.layers.map((l, i) => ({
      ...l,
      id: Math.random().toString(36).substr(2, 9)
    }));
    setPlaygroundLayers(layers);
    setCurrentPage('PLAYGROUND');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'HOME': return <HomePage setPage={setCurrentPage} />;
      case 'BASICS': return <BasicsPage />;
      case 'FONTS': return <FontsPage />;
      case 'RULES': return <RulesPage />;
      case 'FORMATS': return <FormatsPage />;
      case 'ADVANCED': return <AdvancedPage />;
      case 'PRESETS': return <PresetsPage onApply={handleApplyPreset} />;
      case 'FONT GUIDE': return <FontGuidePage />;
      case 'REELS STYLES': return <ReelsStylesPage setPage={setCurrentPage} />;
      case 'PLAYGROUND': return <PlaygroundPage initialLayers={playgroundLayers} />;
      case 'ABOUT': return <AboutPage />;
      default: return <HomePage setPage={setCurrentPage} />;
    }
  };

  const navItems: Page[] = [
    'HOME', 'BASICS', 'FONTS', 'RULES', 'FORMATS', 'ADVANCED', 'PRESETS', 'FONT GUIDE', 'REELS STYLES', 'PLAYGROUND', 'ABOUT'
  ];

  return (
    <div className="min-h-screen bg-bg selection:bg-accent selection:text-black font-inter">
      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-bg/80 backdrop-blur-xl border-b border-border px-8 h-[56px] flex items-center">
        <div className="max-w-[1400px] mx-auto w-full flex justify-between items-center">
          <div 
            className="text-xl font-black tracking-tighter cursor-pointer flex items-center gap-2 group"
            onClick={() => setCurrentPage('HOME')}
          >
            <div className="w-6 h-6 bg-accent flex items-center justify-center text-black text-[10px] font-black group-hover:scale-110 transition-transform">TS</div>
            <span className="text-white text-sm tracking-widest font-bebas">TYPE STUDIO</span>
          </div>
          
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((p) => (
              <button 
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${currentPage === p ? 'bg-accent text-black' : 'text-dim hover:text-white hover:bg-white/5'}`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="xl:hidden flex items-center gap-4">
            <select 
              value={currentPage}
              onChange={(e) => setCurrentPage(e.target.value as Page)}
              className="bg-card border border-border text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full outline-none text-white"
            >
              {navItems.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border px-8 py-16 bg-card/30">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-accent flex items-center justify-center text-black text-[8px] font-black">TS</div>
                <span className="text-white text-xs tracking-widest font-bebas">TYPE STUDIO</span>
              </div>
              <p className="text-dim text-xs max-w-xs leading-relaxed">
                The definitive typography masterclass for the next generation of video editors and visual storytellers.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h4 className="text-white text-[10px] font-bold tracking-widest uppercase">Learning</h4>
                <div className="flex flex-col gap-2 text-[10px] text-dim font-bold uppercase tracking-widest">
                  <button onClick={() => setCurrentPage('BASICS')} className="text-left hover:text-accent transition-colors">Basics</button>
                  <button onClick={() => setCurrentPage('RULES')} className="text-left hover:text-accent transition-colors">Rules</button>
                  <button onClick={() => setCurrentPage('ADVANCED')} className="text-left hover:text-accent transition-colors">Advanced</button>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-white text-[10px] font-bold tracking-widest uppercase">Tools</h4>
                <div className="flex flex-col gap-2 text-[10px] text-dim font-bold uppercase tracking-widest">
                  <button onClick={() => setCurrentPage('PRESETS')} className="text-left hover:text-accent transition-colors">Presets</button>
                  <button onClick={() => setCurrentPage('PLAYGROUND')} className="text-left hover:text-accent transition-colors">Playground</button>
                  <button onClick={() => setCurrentPage('FONT GUIDE')} className="text-left hover:text-accent transition-colors">Font Guide</button>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-white text-[10px] font-bold tracking-widest uppercase">Social</h4>
                <div className="flex flex-col gap-2 text-[10px] text-dim font-bold uppercase tracking-widest">
                  <a href="#" className="hover:text-accent transition-colors">Instagram</a>
                  <a href="#" className="hover:text-accent transition-colors">YouTube</a>
                  <a href="#" className="hover:text-accent transition-colors">Twitter</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-[9px] text-dim font-bold tracking-[3px] uppercase">
              © 2026 TYPE STUDIO • MD RUKON KHOLIFA
            </div>
            <div className="text-[9px] text-dim font-bold tracking-[3px] uppercase">
              BUILT FOR MASTERY
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
