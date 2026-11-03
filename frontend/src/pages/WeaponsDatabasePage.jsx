import { Sword, ShoppingBag, Sparkles, Coins, Tag, Flame, RefreshCw, Hammer } from 'lucide-react';
import { WEAPONS_DATABASE, getDailyWeapons, SHOP_PRICING, ELDEN_RING_DLC_WEAPON_CATEGORIES, WEAPON_SMELTING_DATA } from '../data/gameData';
import Callout from '../components/ui/Callout';
import CommandBadge, { InlineCode } from '../components/ui/CommandBadge';
import CopyButton from '../components/CopyButton';
import UpgradeSimulator from '../components/tools/UpgradeSimulator';
import WeaponsShowcase from '../components/WeaponsShowcase';

export default function WeaponsDatabasePage() {
  const RUNE_EXAMPLES = [
    { tier: 1, label: 'Classic Tier', formula: '50 × (level + 1)',  examples: [[0, 50], [4, 250], [9, 500]],   total: 2750 },
    { tier: 2, label: 'Elite Tier',   formula: '120 × (level + 1)', examples: [[0, 120], [4, 600], [9, 1200]],  total: 6600 },
    { tier: 3, label: 'Boss Tier',    formula: '250 × (level + 1)', examples: [[0, 250], [4, 1250], [9, 2500]], total: 13750 },
  ];

  return (
    <div className="space-y-10 pb-16 animate-float-up">

      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/15 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl glass-badge flex items-center justify-center text-white border-white/20">
            <Sword className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">Smithy, Armory & Smelting</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Weapons, Smelting & Smithy</h1>
        <p className="text-zinc-300 mt-2 text-base max-w-2xl leading-relaxed">
          Inspect armaments, master Flat ATK + percentage scaling, salvage duplicates into rare materials at the Smelting Station, and simulate Rune costs for upgrades.
        </p>
      </div>

      {/* Weapons Database Showcase (Primary Section) */}
      <WeaponsShowcase />

      {/* Weapon Scaling Formula & Combat Balance Update */}
      <section className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-zinc-400 font-mono text-sm">02.</span> Combat Stat Scaling Formula (Flat + %)
          </h2>
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-white font-mono text-xs font-semibold self-start sm:self-auto border border-white/15">
            Balance Rework
          </span>
        </div>

        <Callout variant="tip" title="Dual Scaling Pipeline">
          Weapons now scale using a hybrid system combining <strong>Flat Attack/Defense</strong> additions with <strong>percentage scaling modifiers</strong>. This ensures early weapons remain impactful while high-tier armaments reward specialized stat investments.
        </Callout>

        <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-4">
          <div className="code-block p-4 rounded-xl border border-white/10 space-y-1.5 font-mono text-xs sm:text-sm">
            <div className="text-zinc-400 text-xs">// Mathematical strike formula</div>
            <div className="text-white font-bold">{WEAPON_SMELTING_DATA.formula}</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <div className="text-zinc-400 text-[10px] uppercase tracking-wider">Base Weapon DMG</div>
              <div className="text-white font-bold text-sm">weapon_base</div>
              <p className="text-zinc-300 text-[11px]">Innate strike damage of the armament</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <div className="text-zinc-400 text-[10px] uppercase tracking-wider">Flat Bonus (ATK/DEF)</div>
              <div className="text-emerald-300 font-bold text-sm">+ flat_ATK</div>
              <p className="text-zinc-300 text-[11px]">Direct additions from Smithy upgrades & Talismans</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <div className="text-zinc-400 text-[10px] uppercase tracking-wider">Attribute Percent Multipliers</div>
              <div className="text-sky-300 font-bold text-sm">× (1 + STR% + DEX%)</div>
              <p className="text-zinc-300 text-[11px]">Percentage scaling driven by invested attribute points</p>
            </div>
          </div>
        </div>
      </section>

      {/* Weapon Smelting & Rerolling Station */}
      <section className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" /> Weapon Smelting & Rerolling — <CommandBadge cmd="/smelt" /> <CommandBadge cmd="/reroll" />
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-1">
              Recycle duplicate weapons into rare forging materials to unlock advanced upgrades and reroll stat scaling.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-200 font-mono text-xs font-semibold self-start sm:self-auto">
            Salvage Crucible
          </span>
        </div>

        <Callout variant="note" title="Duplicate Protection & Salvaging">
          Instead of letting extra weapons gather dust, players can execute <InlineCode>/smelt &lt;weapon_id&gt;</InlineCode> to reclaim Runes and extract forging materials. Unequipped weapons are safe; equipped armaments cannot be accidentally melted.
        </Callout>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {WEAPON_SMELTING_DATA.materials.map(mat => (
            <div key={mat.name} className="glass-card rounded-2xl p-5 border border-white/15 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white">{mat.name}</span>
                <Hammer className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">{mat.use}</p>
              <div className="text-[10px] font-mono text-zinc-400 pt-1 border-t border-white/10">
                Source: {mat.source}
              </div>
            </div>
          ))}
        </div>

        {/* Smelting Salvage Yield Table */}
        <div className="glass-card rounded-2xl overflow-hidden border border-white/15">
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono min-w-[500px]">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.04]">
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Weapon Tier</th>
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Salvage Materials & Rune Yield</th>
                  <th className="text-right px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Smelt Command</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {WEAPON_SMELTING_DATA.salvageRates.map(s => (
                  <tr key={s.tier} className="hover:bg-white/[0.04] transition-colors">
                    <td className="px-5 py-4 font-bold text-white">{s.tier}</td>
                    <td className="px-5 py-4 text-amber-300 font-semibold">{s.yields}</td>
                    <td className="px-5 py-4 text-right">
                      <code className="text-xs font-mono text-zinc-300 bg-white/5 px-2 py-1 rounded">/smelt &lt;id&gt;</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Daily Shop */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">04.</span> Daily Weapon Rotation — <CommandBadge cmd="/wshop" />
        </h2>
        <Callout variant="note" title="Daily Rotation Rules">
          Three Tier 1 weapons rotate deterministically every 24 hours at UTC midnight. The rotation sequence is synchronized for all players globally.
        </Callout>

        <div className="glass-card rounded-2xl p-5 border border-white/15 flex items-center gap-4">
          <div className="p-3 rounded-xl glass-badge border-white/15 text-white">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Use <InlineCode>/wshop</InlineCode> in Telegram to browse today’s offerings</div>
            <div className="text-xs text-zinc-300 mt-1">Purchase weapons directly with Runes (formerly Shards) · Resets at 00:00 UTC</div>
          </div>
        </div>

        {/* Current rotation preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {getDailyWeapons().map(w => (
            <div key={w.id} className="glass-card rounded-2xl p-5 border border-white/15 hover:border-white/25 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">Tier {w.tier} · {w.type}</div>
                <div className="font-bold text-base text-white mb-1.5">{w.name}</div>
                <p className="text-xs text-zinc-300 mb-4 leading-relaxed line-clamp-2">{w.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {[
                    { l: 'DMG', v: w.base_dmg },
                    { l: 'STR', v: `+${w.scaling_str}` },
                    { l: 'BLK', v: `${w.block_pct}%` },
                    { l: '🀄',   v: w.price },
                  ].map(s => (
                    <span key={s.l} className="glass-badge text-xs font-mono text-zinc-200 px-2 py-0.5 rounded-md border-white/10">
                      {s.l} <strong className="text-white">{s.v}</strong>
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <code className="text-xs font-mono text-zinc-300">/buy {w.id}</code>
                <CopyButton text={`/buy ${w.id}`} label="Copy" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Calibrated Shop Pricing Guide */}
      <section className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Coins className="w-5 h-5 text-white" /> Calibrated Shop & Market Pricing — <CommandBadge cmd="/shop" /> <CommandBadge cmd="/wshop" />
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-1">
              Standardized economy valuations for Character Cards and Armaments across all rarity brackets in Runes.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-white font-mono text-xs font-semibold self-start sm:self-auto border border-white/15">
            Economy Calibrated
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Character Cards Pricing Table */}
          <div className="glass-card rounded-2xl p-5 border border-white/15 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">Character Cards Market Range</div>
              <CommandBadge cmd="/shop" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02]">
                    <th className="text-left py-2 px-3 text-zinc-300 font-semibold">Rarity</th>
                    <th className="text-right py-2 px-3 text-zinc-300 font-semibold">Rune Price</th>
                    <th className="text-left py-2 px-3 text-zinc-300 font-semibold hidden sm:table-cell">Usage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {SHOP_PRICING.characterCards.map(c => (
                    <tr key={c.rarity} className="hover:bg-white/[0.03]">
                      <td className="py-2.5 px-3 font-bold text-white">{c.rarity}</td>
                      <td className="py-2.5 px-3 text-right text-amber-300 font-bold font-mono">{c.range}</td>
                      <td className="py-2.5 px-3 text-zinc-400 hidden sm:table-cell">{c.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Weapons Pricing Table */}
          <div className="glass-card rounded-2xl p-5 border border-white/15 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">Armaments Market Range</div>
              <CommandBadge cmd="/wshop" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02]">
                    <th className="text-left py-2 px-3 text-zinc-300 font-semibold">Tier Bracket</th>
                    <th className="text-right py-2 px-3 text-zinc-300 font-semibold">Rune Price</th>
                    <th className="text-left py-2 px-3 text-zinc-300 font-semibold hidden sm:table-cell">Tier Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {SHOP_PRICING.weapons.map(w => (
                    <tr key={w.tier} className="hover:bg-white/[0.03]">
                      <td className="py-2.5 px-3 font-bold text-white">{w.tier}</td>
                      <td className="py-2.5 px-3 text-right text-white font-bold font-mono">{w.price}</td>
                      <td className="py-2.5 px-3 text-zinc-400 hidden sm:table-cell">{w.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Elden Ring DLC Weapons Showcase */}
      <section className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sword className="w-5 h-5 text-white" /> Elden Ring DLC Armaments (30+ Weapons)
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-1">
              Expanded Tier 2 and Tier 3 weapon classes introducing unique stance combos, martial arts, and rapid dual-wield mechanics.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-200 font-mono text-xs font-semibold self-start sm:self-auto">
            7 New Archetypes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ELDEN_RING_DLC_WEAPON_CATEGORIES.map(w => (
            <div key={w.name} className="glass-card rounded-2xl p-4 border border-white/15 space-y-1.5 hover:border-white/25 transition-all">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-white">{w.name}</div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300 font-semibold">
                  DLC Tier 2–3
                </span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed font-mono">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Smithy Upgrades */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">05.</span> Smithy Upgrades — <CommandBadge cmd="/upgrade" />
        </h2>
        <Callout variant="tip" title="Upgrades from +0 to +10">
          Weapons can be forged up to <strong>+10 Max</strong> at the Smithy. Each tier increases in base damage, scaling modifiers, and defensive block percentages.
        </Callout>

        {/* Stat Growth Formula */}
        <div className="glass-card rounded-2xl p-6 border border-white/15 space-y-3">
          <div className="text-xs font-mono text-zinc-300 uppercase tracking-wider mb-2 font-semibold">Stat Growth Per Level</div>
          <div className="space-y-2">
            {[
              { stat: 'Base Damage',             formula: 'base_dmg × (1.0 + 0.12 × level)',   note: '+12% per level' },
              { stat: 'STR / DEX / SPD Scalings', formula: 'scaling + (0.05 × level)',          note: '+0.05 per active scaling' },
              { stat: 'Shield Block %',          formula: 'block_pct + (1 × level)',            note: '+1% per level (capped at 85%)' },
            ].map(row => (
              <div key={row.stat} className="glass-badge rounded-xl p-3.5 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
                <div className="text-xs font-mono text-white font-bold sm:w-56">{row.stat}</div>
                <code className="flex-1 text-xs font-mono text-zinc-200">{row.formula}</code>
                <span className="text-xs font-mono text-zinc-300 font-semibold">{row.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rune Cost Tables */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {RUNE_EXAMPLES.map(te => (
            <div key={te.tier} className="glass-card rounded-2xl p-5 border border-white/15">
              <div className="text-sm font-mono font-bold text-white mb-0.5">{te.label}</div>
              <div className="text-xs font-mono text-zinc-400 mb-3">{te.formula}</div>
              <div className="space-y-2">
                {te.examples.map(([lv, cost]) => (
                  <div key={lv} className="flex justify-between text-xs font-mono text-zinc-300">
                    <span>+{lv} → +{lv + 1}</span>
                    <span className="text-white font-medium">{cost.toLocaleString()} Runes</span>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-2 flex justify-between text-xs font-mono">
                  <span className="text-zinc-300 font-semibold">+0 → +10 Total</span>
                  <span className="text-amber-300 font-bold">{te.total.toLocaleString()} Runes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Upgrade Simulator */}
      <section className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-zinc-300 font-semibold">Interactive Smithy Tool</div>
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/15">
          <UpgradeSimulator />
        </div>
      </section>

    </div>
  );
}
