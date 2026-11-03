import React, { useState } from 'react';
import { Dices, Trophy, Target, Wine, RefreshCw, Zap, Shield, Clock, ChevronRight } from 'lucide-react';
import Callout from '../components/ui/Callout';
import CommandBadge, { InlineCode } from '../components/ui/CommandBadge';
import CopyButton from '../components/CopyButton';
import { DUEL_SYSTEM_V2_DATA } from '../data/gameData';

const ROULETTE_ITEMS = [
  { name: 'Magnifying Glass', effect: 'Inspects the chamber to reveal whether the loaded shell is Live or Blank.', strategy: 'Use first on your turn. If live, shoot the opponent. If blank, shoot yourself to retain the turn.' },
  { name: 'Cigarette',        effect: 'Immediately restores +1 HP life point to the user.', strategy: 'Use when at 1 HP to survive an opponent’s live round. Stalls the shotgun chamber safely.' },
  { name: 'Handcuffs',        effect: 'Restrains the opponent, forcing them to skip their next action turn entirely.', strategy: 'Pair with the Hand Saw to guarantee an unblocked double-damage shotgun blast.' },
  { name: 'Beer',             effect: 'Racks the action and ejects the currently chambered shell without firing.', strategy: 'Eject known blanks to cycle quickly to live ammunition, or discard a live shell if you would perish.' },
  { name: 'Hand Saw',         effect: 'Saws off the barrel so the next live shell inflicts 2 HP damage instead of 1.', strategy: 'Deadly when paired with Magnifying Glass or Handcuffs for an instant knockout.' },
];

const QUIZ_CATEGORIES = [
  { id: 'bleach',    name: 'Bleach Universe',      desc: 'Soul Society lore, Captains, Zanpakuto shikai, Bankai releases, and Espada rankings.' },
  { id: 'lookism',   name: 'Lookism Webtoon',      desc: 'Body-swap mechanics, Four Major Crews, Allied, Workers, and martial art tiers.' },
  { id: 'eldenring', name: 'Elden Ring Lore',      desc: 'Demigods, Great Runes, Lands Between geography, boss drops, and Tarnished quests.' },
];

export default function MiniGamesPage({ onNavigate }) {
  const [activeItem, setActiveItem] = useState(0);
  const item = ROULETTE_ITEMS[activeItem];

  return (
    <div className="space-y-10 pb-16 animate-float-up">

      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/15 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl glass-badge flex items-center justify-center text-white border-white/20">
            <Dices className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">PvP Minigames & Tavern</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Minigames, Duels V2 & Liar's Bar</h1>
        <p className="text-zinc-300 mt-2 text-base max-w-2xl leading-relaxed">
          High-stakes tactical Russian Roulette, multi-match concurrent duels with Runes, 3-round card battles, and the Liar's Bar saloon bluffing game.
        </p>
      </div>

      {/* FEATURED: Liar's Bar Saloon Showcase Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-amber-500/30 bg-amber-500/[0.04] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-500/30 font-mono text-[10px] uppercase tracking-wider font-bold">
                New Multiplayer Mode
              </span>
              <span className="text-xs font-mono text-zinc-400">2–4 Players · 5 Cards</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Wine className="w-6 h-6 text-amber-400" /> Liar's Bar Saloon Table
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl leading-relaxed">
              Gather 2 to 4 players around the saloon table. Play cards matching the table rank (or bluff!), challenge liars, and survive Russian Roulette with a 4-chamber revolver. Winners take home collectible Character Cards and Character Vouchers!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch md:items-center gap-3 flex-shrink-0">
            <button
              onClick={() => onNavigate && onNavigate('liarsbar')}
              className="px-5 py-3 rounded-2xl bg-amber-500/20 text-amber-200 border border-amber-500/40 font-mono text-xs font-bold hover:bg-amber-500/30 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              Open Liar's Bar Guide & Simulator <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-amber-500/20">
          <div className="glass-badge rounded-xl p-3 border-white/10 text-xs font-mono">
            <div className="text-zinc-400 text-[10px] uppercase">Lobby Command</div>
            <div className="text-white font-bold mt-0.5">/gamestart</div>
          </div>
          <div className="glass-badge rounded-xl p-3 border-white/10 text-xs font-mono">
            <div className="text-zinc-400 text-[10px] uppercase">Join Command</div>
            <div className="text-white font-bold mt-0.5">/join</div>
          </div>
          <div className="glass-badge rounded-xl p-3 border-white/10 text-xs font-mono">
            <div className="text-zinc-400 text-[10px] uppercase">The Revolver</div>
            <div className="text-white font-bold mt-0.5">1/4 Live (25%)</div>
          </div>
          <div className="glass-badge rounded-xl p-3 border-white/10 text-xs font-mono">
            <div className="text-zinc-400 text-[10px] uppercase">Daily Card Cap</div>
            <div className="text-amber-300 font-bold mt-0.5">5 Card Wins / Day</div>
          </div>
        </div>
      </div>

      {/* Duel System V2 Upgrades */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-zinc-400 font-mono text-sm">01.</span> Duel System V2 & Anti-Lag Engine
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-0.5">
              Multi-match concurrency, self-healing refresh buttons, and rapid-tap debounce shields.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-white font-mono text-xs font-semibold self-start sm:self-auto border border-white/15">
            Engine V2
          </span>
        </div>

        <Callout variant="tip" title="Multi-Match Concurrency & Stability">
          Groups can now host and play <strong>multiple duels and roulette challenges simultaneously</strong> in the same Telegram chat without message locking, button freezes, or cross-game interference.
        </Callout>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DUEL_SYSTEM_V2_DATA.features.map((feat, i) => (
            <div key={i} className="glass-card rounded-2xl p-5 border border-white/15 space-y-2 hover:border-white/25 transition-all">
              <div className="flex items-center gap-2">
                {i === 0 && <Zap className="w-4 h-4 text-amber-400" />}
                {i === 1 && <RefreshCw className="w-4 h-4 text-emerald-400" />}
                {i === 2 && <Shield className="w-4 h-4 text-sky-400" />}
                {i === 3 && <Clock className="w-4 h-4 text-rose-400" />}
                <h3 className="font-bold text-sm text-white">{feat.title}</h3>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roulette Duels & Classic Duels */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">02.</span> Roulette Duels & Classic Turn Combat
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Roulette Duels */}
          <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold">Custom Chamber Russian Roulette</span>
              <CommandBadge cmd="/rduel" />
            </div>
            <h3 className="text-lg font-bold text-white">Roulette Duels (/rduel)</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Wager Runes on a customizable Russian Roulette cylinder. Choose anywhere from <strong>1 to 6 total chambers</strong> to adjust risk volatility and multiplier payouts!
            </p>
            <div className="code-block p-3 rounded-xl border border-white/10 text-xs font-mono space-y-1">
              <div className="text-zinc-400">// Syntax: /rduel &lt;amount&gt; &lt;chambers&gt;</div>
              <div className="text-white font-bold">/rduel 250 6 <span className="text-zinc-400 font-normal">→ 250 Runes wager, 6-chamber cylinder</span></div>
              <div className="text-white font-bold">/rduel 500 4 <span className="text-zinc-400 font-normal">→ 500 Runes wager, 4-chamber cylinder</span></div>
            </div>
          </div>

          {/* Classic Duels */}
          <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-semibold">5-Item Tactical Shotgun</span>
              <CommandBadge cmd="/duel" />
            </div>
            <h3 className="text-lg font-bold text-white">Classic Duels (/duel)</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Challenge another warrior to a direct turn-based duel. Each participant is granted 5 tactical items to inspect shells, saw barrels, heal damage, and handcuff opponents.
            </p>
            <div className="code-block p-3 rounded-xl border border-white/10 text-xs font-mono space-y-1">
              <div className="text-zinc-400">// Syntax: /duel @user &lt;amount&gt;</div>
              <div className="text-white font-bold">/duel @Challenger 150 <span className="text-zinc-400 font-normal">→ 150 Runes wager</span></div>
              <div className="text-white font-bold">/duel @Rival 500 <span className="text-zinc-400 font-normal">→ High-stakes duel</span></div>
            </div>
          </div>
        </div>

        {/* Item selection tabs */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-mono text-zinc-300 uppercase tracking-wider font-semibold">5 Tactical Duel Items:</div>
          <div className="flex flex-wrap gap-2">
            {ROULETTE_ITEMS.map((it, i) => (
              <button
                key={i}
                onClick={() => setActiveItem(i)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold border transition-all cursor-pointer ${
                  activeItem === i
                    ? 'bg-white/15 border-white/30 text-white shadow-lg'
                    : 'text-zinc-300 glass-badge border-white/10 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {it.name}
              </button>
            ))}
          </div>

          {/* Active item card */}
          <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-4 animate-float-up">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">{item.name}</h3>
              <span className="text-xs font-mono text-zinc-300 glass-badge px-3 py-1 rounded-full border-white/15">Tactical Item 0{activeItem + 1}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-panel rounded-xl p-4 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-semibold">Item Effect</div>
                <p className="text-xs text-white leading-relaxed">{item.effect}</p>
              </div>
              <div className="glass-panel rounded-xl p-4 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-semibold">Pro Strategy</div>
                <p className="text-xs text-zinc-200 leading-relaxed">{item.strategy}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High Winrate Item Combos */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">03.</span> High-Winrate Shotgun Combos
        </h2>
        <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
          {[
            { combo: 'Glass + Hand Saw',             desc: 'Inspect live shell, saw barrel to double power → guaranteed 2 HP lethal shot.' },
            { combo: 'Handcuffs + Hand Saw',         desc: 'Lock opponent’s turn completely, saw barrel, and fire twice without retaliation.' },
            { combo: 'Beer × 2 + Glass + Hand Saw',   desc: 'Eject blanks safely to cycle to live ammo, verify with glass, and finish the duel.' },
          ].map((c, i) => (
            <div key={i} className="glass-badge rounded-xl p-3.5 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-3">
              <code className="text-xs font-mono text-white font-bold sm:w-60 flex-shrink-0">{c.combo}</code>
              <span className="text-xs text-zinc-300 leading-relaxed">{c.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trivia System */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">04.</span> Trivia Quizzes — <CommandBadge cmd="/quiz_top" />
        </h2>
        <Callout variant="note" title="Earn Runes with Anime & Game Lore">
          Test your mastery of popular anime and Elden Ring lore. Correct answers reward <strong>Runes</strong> directly into your account balance.
        </Callout>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/15">
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono min-w-[480px]">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.04]">
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Quiz Topic</th>
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Command</th>
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px] hidden sm:table-cell">Question Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {QUIZ_CATEGORIES.map(cat => (
                  <tr key={cat.id} className="hover:bg-white/[0.04] transition-colors">
                    <td className="px-5 py-4 text-white font-bold">{cat.name}</td>
                    <td className="px-5 py-4"><CommandBadge cmd={`/quiz ${cat.id}`} /></td>
                    <td className="px-5 py-4 text-zinc-300 hidden sm:table-cell">{cat.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}
