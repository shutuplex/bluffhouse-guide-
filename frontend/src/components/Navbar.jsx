import React, { useState, useRef, useEffect } from 'react';
import { Search, Menu, X, Send, ChevronDown, Dices, Flame, Sparkles, Snowflake } from 'lucide-react';

const mainNavLinks = [
  { id: 'overview',    label: 'Overview' },
  { id: 'rpg',         label: 'RPG & Stats' },
  { id: 'weapons',     label: 'Weapons' },
  { id: 'enemies',     label: 'Encounters' },
  { id: 'combat-sim',  label: 'Combat' },
  { id: 'cards',       label: 'Cards' },
  { id: 'clans',       label: 'Clans' },
];

export default function Navbar({ activePage, setActivePage, onOpenSearch, sidebarOpen, setSidebarOpen, snowEnabled, onToggleSnow }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isMinigamesActive = activePage === 'minigames' || activePage === 'liarsbar';

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="glass-nav fixed top-0 left-0 right-0 z-40 h-14 sm:h-16 transition-all">
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2 sm:gap-4">

        {/* Left: Hamburger toggle + brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/8 border border-white/15 transition-all cursor-pointer active:scale-95"
            aria-label="Toggle navigation menu"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setActivePage('overview')}
            className="cursor-pointer group flex items-center gap-2"
          >
            <span className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
              Bluffhouse
            </span>
          </button>
        </div>

        {/* Center: Desktop Nav links (Large screens) */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {mainNavLinks.map(link => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white/12 text-white font-semibold border border-white/20'
                    : 'text-zinc-300 hover:text-white hover:bg-white/6'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {/* Minigames & Liar's Bar Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(v => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                isMinigamesActive
                  ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-zinc-300 hover:text-white hover:bg-white/6'
              }`}
            >
              <span>Minigames & Liar's Bar</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 p-2 rounded-2xl glass-modal border border-white/20 shadow-2xl z-50 animate-float-up bg-black/90 backdrop-blur-xl">
                <button
                  onClick={() => {
                    setActivePage('liarsbar');
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-start gap-2.5 ${
                    activePage === 'liarsbar'
                      ? 'bg-white/15 text-white border border-white/20'
                      : 'hover:bg-white/8 text-zinc-300 hover:text-white'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 mt-0.5 border border-amber-500/30">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-white">Liar's Bar Saloon</span>
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase font-bold">New</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                      2–4 player bluffing, revolvers & podium card unlocks
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setActivePage('minigames');
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-start gap-2.5 mt-1 ${
                    activePage === 'minigames'
                      ? 'bg-white/15 text-white border border-white/20'
                      : 'hover:bg-white/8 text-zinc-300 hover:text-white'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-white/10 text-white mt-0.5 border border-white/15">
                    <Dices className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-white">Duels V2 & Roulette</span>
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-white/10 text-zinc-300 border border-white/15">v2.0</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                      Custom 1–6 chambers, anti-lag refresh & tactical items
                    </p>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setActivePage('commands')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              activePage === 'commands'
                ? 'bg-white/12 text-white font-semibold border border-white/20'
                : 'text-zinc-300 hover:text-white hover:bg-white/6'
            }`}
          >
            Commands
          </button>
        </nav>

        {/* Right: Snow Toggle + Search + Telegram Button */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            onClick={onToggleSnow}
            className={`p-2 rounded-xl border text-xs transition-all cursor-pointer active:scale-95 ${
              snowEnabled
                ? 'bg-sky-400/15 border-sky-300/35 text-sky-200 shadow-[0_0_12px_rgba(125,211,252,0.2)]'
                : 'glass-badge border-white/15 text-zinc-400 hover:text-white'
            }`}
            title={snowEnabled ? 'Disable UI Snow' : 'Enable UI Snow'}
            aria-label={snowEnabled ? 'Disable UI Snow' : 'Enable UI Snow'}
          >
            <Snowflake className={`w-3.5 h-3.5 ${snowEnabled ? 'animate-pulse text-sky-200' : ''}`} />
          </button>

          <button
            onClick={onOpenSearch}
            className={`flex items-center gap-2 p-2 sm:px-3.5 sm:py-1.5 rounded-xl glass-badge border border-white/15 text-zinc-200 hover:text-white text-xs font-mono transition-all cursor-pointer active:scale-95 ${
              snowEnabled ? 'snow-input-bar' : ''
            }`}
            aria-label="Search docs"
          >
            <Search className="w-3.5 h-3.5 text-zinc-300" />
            <span className="hidden sm:inline font-sans">Search</span>
            <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] rounded bg-white/10 text-zinc-200 border border-white/10">⌘K</kbd>
          </button>

          <a
            href="https://t.me/bluffhousexbot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-xl glass-btn text-xs font-medium text-white transition-all active:scale-95"
          >
            <Send className="w-3 h-3" />
            <span className="hidden sm:inline">Telegram</span>
          </a>
        </div>
      </div>
    </header>
  );
}
