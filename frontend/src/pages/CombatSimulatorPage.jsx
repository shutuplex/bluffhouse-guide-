import React from 'react';
import { Swords, Shield, Wind, Sparkles, Target, Zap, Clock, ShieldCheck } from 'lucide-react';
import Callout from '../components/ui/Callout';
import CommandBadge, { InlineCode } from '../components/ui/CommandBadge';
import { COMBAT_BALANCE_DATA } from '../data/gameData';

const COMBAT_MOVES = [
  {
    name: 'Light Attack',
    desc: 'Fast standard strike. Applies base weapon damage scaled by STR and DEX attributes.',
    details: ['Zero charge time required', 'Standard crit chance applies', 'Initiative driven by SPD attribute'],
    formula: 'DMG = (weapon_base + flat_ATK) × (1 + STR_scale% + DEX_scale%)',
  },
  {
    name: 'Heavy Attack',
    desc: '2-turn charged strike. Turn 1 winds up, Turn 2 unleashes massive burst with bonus crit rate.',
    details: ['Turn 1: Charge state (vulnerable)', 'Turn 2: 1.8× base strike damage', '+20% bonus crit chance upon release'],
    formula: 'DMG = (standard_dmg × 1.8)  [crit chance +20%]',
  },
  {
    name: 'Guard',
    desc: 'Absorbs incoming damage based on weapon Block %. Grants a 60% chance to prime a Guard Counter.',
    details: ['Blocks Block% of enemy damage', '60% chance: primes Guard Counter buff', 'Next offensive strike deals +35% damage'],
    formula: 'Absorbed = incoming_dmg × (block_pct / 100)',
  },
  {
    name: 'Dodge',
    desc: 'Active evasion attempt. Successfully dodging grants First-Strike Priority on your subsequent turn.',
    details: ['SPD-dependent evasion formula', '60% chance: First-Strike priority gained', 'Full immunity to incoming damage on success'],
    formula: 'Dodge% = 0.35 + (player_SPD − enemy_SPD) × 0.01',
  },
  {
    name: 'Flee',
    desc: 'Attempt to escape battle. Your SPD differential compared to the enemy dictates success.',
    details: ['Probability clamped between 20% and 90%', 'SPD advantage is the primary factor', 'Silent failure: encounter continues'],
    formula: 'Flee% = 0.50 + (Player_SPD − Enemy_SPD) × 0.015',
  },
];

export default function CombatSimulatorPage() {
  return (
    <div className="space-y-10 pb-16 animate-float-up">

      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/15 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl glass-badge flex items-center justify-center text-white border-white/20">
            <Swords className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">Tactical Battles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Combat System & Synchronized Raids</h1>
        <p className="text-zinc-300 mt-2 text-base max-w-2xl leading-relaxed">
          Complete mechanics breakdown of turn-based battles: PvE hunting, PvP arena duels, synchronized raid boss queues, and updated hybrid damage formulas.
        </p>
      </div>

      {/* PvE Hunting Flow */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">01.</span> PvE Hunting — <CommandBadge cmd="/hunt" />
        </h2>
        <Callout variant="note" title="Encounter Flow & Level Requirements">
          Use <InlineCode>/hunt</InlineCode> (requires Level 10+ Foul Tarnished) or <InlineCode>/explore</InlineCode> (available from Level 1) to trigger an encounter. Inspect the monster's stats and engage with the interactive combat buttons.
        </Callout>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {[
            { step: '01', title: 'Encounter Phase',  desc: 'Monster spawns via weighted tier probabilities. Stats and level are revealed.' },
            { step: '02', title: 'Tactical Turns',   desc: 'Choose from 5 actions each round. Manage Guard, Heavy timing, and SPD.' },
            { step: '03', title: 'Victory Rewards',  desc: 'Claim XP, Runes, and chances for rare weapon drops upon slaying the beast.' },
          ].map(s => (
            <div key={s.step} className="glass-card rounded-2xl p-6 border border-white/15">
              <div className="text-3xl font-black font-mono text-zinc-400 mb-2">{s.step}</div>
              <div className="font-bold text-white text-sm mb-1.5">{s.title}</div>
              <p className="text-xs text-zinc-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Combat Moves */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">02.</span> Combat Actions
        </h2>

        <div className="space-y-3 pt-1">
          {COMBAT_MOVES.map((move, i) => (
            <div key={move.name} className="glass-card rounded-2xl p-6 border border-white/15 hover:border-white/25">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                <div className="md:w-1/3 space-y-1">
                  <div className="text-xs font-mono text-zinc-400 font-medium">Action 0{i + 1}</div>
                  <h3 className="font-bold text-base text-white">{move.name}</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed mt-1">{move.desc}</p>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="space-y-1.5">
                    {move.details.map((d, j) => (
                      <div key={j} className="text-xs font-mono text-zinc-200 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                  <div className="code-block p-3 rounded-xl border border-white/10">
                    <code className="text-xs font-mono text-white font-medium">{move.formula}</code>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guard Counters */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">03.</span> Guard Counters & Dodge Priority
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
            <div className="flex items-center gap-2 text-white">
              <Shield className="w-5 h-5 text-white" />
              <h3 className="font-bold text-base">Guard Counter Buff</h3>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              When you select Guard and absorb an incoming blow, you have a <strong className="text-white">60% chance</strong> to prime a Guard Counter. Your very next offensive strike deals <strong className="text-white">+35% bonus damage</strong>.
            </p>
            <div className="code-block p-3 rounded-xl border border-white/10">
              <code className="text-xs font-mono text-zinc-200">counter_dmg = standard_dmg × 1.35</code>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
            <div className="flex items-center gap-2 text-white">
              <Wind className="w-5 h-5 text-white" />
              <h3 className="font-bold text-base">First-Strike Priority</h3>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              A successful Dodge nullifies all incoming damage and gives you a <strong className="text-white">60% chance</strong> to gain First-Strike Priority on the subsequent turn, acting ahead of faster opponents.
            </p>
            <div className="code-block p-3 rounded-xl border border-white/10">
              <code className="text-xs font-mono text-zinc-200">priority_state = (dodge_success && rand() &lt; 0.60)</code>
            </div>
          </div>
        </div>
      </section>

      {/* PvP Arena */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">04.</span> PvP Arena Duels — <CommandBadge cmd="/fight" />
        </h2>
        <Callout variant="tip" title="Simultaneous Blind Selection">
          PvP duels feature blind action selection. Both warriors submit their combat decisions simultaneously via inline Telegram buttons before round resolution occurs.
        </Callout>

        <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
          <div className="text-xs font-mono text-zinc-300 uppercase tracking-wider mb-2 font-semibold">Resolution Order</div>
          {[
            { n: '01', title: 'Simultaneous Selection', note: 'Both fighters submit actions via Telegram buttons without seeing the opponent’s pick' },
            { n: '02', title: 'Priority Check',         note: 'Active Dodge First-Strike priority overrides normal speed brackets' },
            { n: '03', title: 'SPD Attribute Ranking',  note: 'Higher SPD moves first when no special override priority exists' },
            { n: '04', title: 'Damage Execution',       note: 'Guard blocking percentages, mitigation, and critical multipliers are calculated' },
          ].map(item => (
            <div key={item.n} className="flex items-start gap-4 glass-badge rounded-xl p-4 border border-white/10">
              <div className="text-sm font-black font-mono text-white pt-0.5">{item.n}</div>
              <div>
                <div className="text-sm font-bold text-white">{item.title}</div>
                <div className="text-xs text-zinc-300 mt-0.5 leading-relaxed">{item.note}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Wild Challenger 1v1 Encounters */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-zinc-400 font-mono text-sm">05.</span> Wild Challenger 1v1 Encounters
          </h2>
          <span className="px-2.5 py-1 rounded-md bg-purple-500/15 border border-purple-500/30 text-purple-200 font-mono text-xs font-semibold self-start sm:self-auto">
            100 Group Messages
          </span>
        </div>

        <Callout variant="tip" title="Group Roaming Challenges">
          Every 100 messages sent in active chat groups, a wild roaming anime challenger spawns. The <strong>first warrior to tap [Accept Challenge]</strong> claims the encounter. Combat uses tactical turn-based actions: Strike, Heavy Strike (2-turn CD), Guard, and Dodge.
        </Callout>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { tier: 'Classic',   hp: '800 HP',   atk: '35 ATK',  shards: '35 Runes',  drop: '75% Drop' },
            { tier: 'Rare',      hp: '1,400 HP', atk: '60 ATK',  shards: '65 Runes',  drop: '50% Drop' },
            { tier: 'Medium',    hp: '2,200 HP', atk: '95 ATK',  shards: '100 Runes', drop: '35% Drop' },
            { tier: 'Legendary', hp: '3,500 HP', atk: '140 ATK', shards: '200 Runes', drop: '20% Drop' },
          ].map(c => (
            <div key={c.tier} className="glass-card rounded-2xl p-4 border border-white/15 space-y-1">
              <div className="text-xs font-mono font-bold text-white">{c.tier}</div>
              <div className="text-sm font-black font-mono text-rose-300">{c.hp}</div>
              <div className="text-xs text-zinc-300 font-mono">{c.atk} · {c.shards}</div>
              <div className="text-[11px] font-mono text-emerald-300 font-semibold pt-1">{c.drop}</div>
            </div>
          ))}
        </div>

        <div className="glass-badge rounded-xl p-3.5 border-white/10 text-xs font-mono text-zinc-300 flex items-center justify-between">
          <span>Duplicate Protection:</span>
          <strong className="text-white">+50 Bonus Runes awarded if card already owned</strong>
        </div>
      </section>

      {/* Synchronized Raid & Boss Battles Update */}
      <section className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Synchronized Raid & Boss Battles — <CommandBadge cmd="/boss" />
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-1">
              Atomic synchronized queue architecture for World Boss Raids and Major Boss encounters.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 font-mono text-xs font-semibold self-start sm:self-auto">
            Atomic Strike Queues
          </span>
        </div>

        <Callout variant="note" title="Guaranteed Execution Hit Rule">
          To eliminate race conditions and button-spam discrepancies during group raids, Challenger and World Raid bosses now run on <strong>synchronized attack queues</strong>. When a boss reaches lethal range, only the <strong>first registered tap / strike</strong> on the final execution tick secures the execution blow and rare drop credit!
        </Callout>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-white/15 space-y-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">Atomic Strike Locks</span>
            </div>
            <div className="text-sm font-bold text-white">First-Tap Execution Credit</div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Subsequent taps in the same sub-second window are safely counted toward overall damage contributions without duplicating kill bonuses.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/15 space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">Fair Raid Drops</span>
            </div>
            <div className="text-sm font-bold text-white">Tier 3 Boss Armaments</div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Executioners claim guaranteed boss drops, while all participating guild members earn Runes and Hunt XP proportional to damage dealt.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/15 space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">Raid Cycle Sync</span>
            </div>
            <div className="text-sm font-bold text-white">2-Hour Major Boss Cycles</div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Major bosses spawn deterministically every 2 hours worldwide, fully synchronized across all participating chats.
            </p>
          </div>
        </div>
      </section>

      {/* Damage Formula Pipeline */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">07.</span> Updated Damage Pipeline Formula
        </h2>
        <div className="code-block p-6 rounded-2xl border border-white/15 space-y-2.5">
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3 font-semibold">// Full mathematical damage calculation (Flat + % Hybrid System)</div>
          {[
            ['flat_base',   '= weapon_base + flat_ATK_bonus'],
            ['scaled_dmg',  '= flat_base × (1 + (STR × str_scale%) + (DEX × dex_scale%))'],
            ['total_dmg',   '= scaled_dmg × heavy_mult × counter_mult'],
            ['absorbed',    '= total_dmg × (block_pct / 100)  [if opponent guarded]'],
            ['mitigated',   '= (total_dmg − absorbed) × (1 − (DEF / (DEF + 80)))'],
            ['crit_check',  '= random() < (0.05 + (DEX × 0.0035) + heavy_bonus)'],
            ['final_dmg',   '= mitigated × (is_crit ? crit_mult : 1.0)'],
          ].map(([lhs, rhs]) => (
            <div key={lhs} className="flex flex-col sm:flex-row sm:gap-4 font-mono text-xs sm:text-sm">
              <span className="text-zinc-400 sm:w-32 flex-shrink-0 font-medium">{lhs}</span>
              <span className="text-white font-medium">{rhs}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
