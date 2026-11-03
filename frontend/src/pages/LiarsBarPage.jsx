import React, { useState } from 'react';
import { Wine, AlertTriangle, ShieldAlert, Trophy, Skull, Users, Play, RotateCcw, Check, Sparkles, ChevronRight, Coins, Ticket } from 'lucide-react';
import Callout from '../components/ui/Callout';
import CommandBadge, { InlineCode } from '../components/ui/CommandBadge';
import CopyButton from '../components/CopyButton';
import { LIARS_BAR_DATA, CHARACTERS_DATA } from '../data/gameData';

const TABLE_RANKS = ['King (K)', 'Queen (Q)', 'Ace (A)'];

const SAMPLE_HAND = [
  { id: 1, rank: 'King', isJoker: false, code: 'K' },
  { id: 2, rank: 'Queen', isJoker: false, code: 'Q' },
  { id: 3, rank: 'Joker', isJoker: true, code: '★' },
  { id: 4, rank: 'Ace', isJoker: false, code: 'A' },
  { id: 5, rank: 'King', isJoker: false, code: 'K' }
];

export default function LiarsBarPage({ onNavigate }) {
  // Interactive Saloon Simulator State
  const [tableRank, setTableRank] = useState('King (K)');
  const [selectedCards, setSelectedCards] = useState([1]);
  const [chamberStatus, setChamberStatus] = useState(null); // 'safe' | 'bang' | null
  const [simStep, setSimStep] = useState('hand'); // 'hand' | 'played' | 'roulette' | 'outcome'
  const [bluffed, setBluffed] = useState(false);
  const [rouletteVictim, setRouletteVictim] = useState('bluffer');
  const [revealedCard, setRevealedCard] = useState(() => {
    return CHARACTERS_DATA && CHARACTERS_DATA.length > 0 ? CHARACTERS_DATA[0] : null;
  });

  const toggleSelectCard = (id) => {
    if (selectedCards.includes(id)) {
      if (selectedCards.length > 1) {
        setSelectedCards(selectedCards.filter(c => c !== id));
      }
    } else {
      if (selectedCards.length < 3) {
        setSelectedCards([...selectedCards, id]);
      }
    }
  };

  const handlePlayCards = (isBluff) => {
    setBluffed(isBluff);
    setSimStep('played');
  };

  const handleCallLiar = () => {
    if (bluffed) {
      setRouletteVictim('Bluffer (Liar Caught!)');
    } else {
      setRouletteVictim('Challenger (False Accusation!)');
    }
    setSimStep('roulette');
    setChamberStatus(null);
  };

  const pullTrigger = () => {
    // 1 chamber out of 4 is live (25%)
    const isLive = Math.random() < 0.25;
    if (isLive) {
      setChamberStatus('bang');
    } else {
      setChamberStatus('safe');
    }
    setSimStep('outcome');
  };

  const resetSim = () => {
    setSelectedCards([1]);
    setChamberStatus(null);
    setSimStep('hand');
    setBluffed(false);
    // Pick another sample champion card
    if (CHARACTERS_DATA && CHARACTERS_DATA.length > 0) {
      const randomIdx = Math.floor(Math.random() * Math.min(CHARACTERS_DATA.length, 30));
      setRevealedCard(CHARACTERS_DATA[randomIdx]);
    }
  };

  return (
    <div className="space-y-10 pb-16 animate-float-up">

      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/15 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl glass-badge flex items-center justify-center text-white border-white/20">
            <Wine className="w-5 h-5 text-amber-400" />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-300 font-semibold">Tavern Minigame</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Liar's Bar Saloon</h1>
        <p className="text-zinc-300 mt-2 text-sm sm:text-base max-w-2xl leading-relaxed">
          Step into the high-stakes saloon table. Bluff your cards, catch rival liars, and survive Russian Roulette with a 4-chamber revolver until you are the last player standing.
        </p>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
          <div className="glass-badge rounded-xl p-3 border-white/10">
            <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Table Size</div>
            <div className="text-base sm:text-lg font-bold font-mono text-white mt-0.5">2–4 Players</div>
          </div>
          <div className="glass-badge rounded-xl p-3 border-white/10">
            <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Starting Hand</div>
            <div className="text-base sm:text-lg font-bold font-mono text-white mt-0.5">5 Cards Each</div>
          </div>
          <div className="glass-badge rounded-xl p-3 border-white/10">
            <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">The Revolver</div>
            <div className="text-base sm:text-lg font-bold font-mono text-white mt-0.5">1 / 4 Live (25%)</div>
          </div>
          <div className="glass-badge rounded-xl p-3 border-white/10">
            <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Grand Reward</div>
            <div className="text-base sm:text-lg font-bold font-mono text-amber-300 mt-0.5">Card + Voucher</div>
          </div>
        </div>
      </div>

      {/* Rules of Play (Step by Step) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-zinc-400 font-mono text-sm">01.</span> Rules of Play & Table Flow
          </h2>
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-white font-mono text-xs font-semibold self-start sm:self-auto border border-white/15">
            4-Stage Loop
          </span>
        </div>

        <Callout variant="note" title="Core Objective & Saloon Stakes">
          Players take seats around a saloon table with 5 cards dealt face-down. You must play cards matching the declared table value or bluff. If called out, the loser pulls the trigger on a 4-chamber revolver!
        </Callout>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {LIARS_BAR_DATA.stages.map((st) => (
            <div key={st.step} className="glass-card rounded-2xl p-6 border border-white/15 space-y-2.5 hover:border-white/25 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-zinc-400">STAGE {st.step}</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/10 text-zinc-300">Phase {st.step}</span>
              </div>
              <h3 className="font-bold text-base text-white">{st.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Russian Roulette Mechanics */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">02.</span> The Saloon Revolver (Russian Roulette)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-white/15 space-y-2">
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">Chamber Capacity</div>
            <div className="text-2xl font-black font-mono text-white">4 Chambers</div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Exactly 1 chamber is loaded with a live bullet. The remaining 3 chambers are completely empty (*SAFE*).
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-emerald-500/30 bg-emerald-500/[0.04] space-y-2">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">Safe Trigger (Click)</div>
            <div className="text-2xl font-black font-mono text-emerald-300">75% Odds</div>
            <p className="text-xs text-zinc-200 leading-relaxed">
              If the hammer falls on an empty chamber, the player breathes a sigh of relief! The cylinder rotates, fresh 5-card hands are dealt, and play continues.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-rose-500/30 bg-rose-500/[0.04] space-y-2">
            <div className="text-xs font-mono text-rose-400 uppercase tracking-wider font-semibold">Lethal Trigger (BANG!)</div>
            <div className="text-2xl font-black font-mono text-rose-300">25% Odds</div>
            <p className="text-xs text-zinc-200 leading-relaxed">
              If the live round discharges: 💥 <strong>BANG!</strong> The unlucky player is instantly eliminated from the saloon table.
            </p>
          </div>
        </div>

        <Callout variant="tip" title="Joker Wild Cards Rule">
          <strong>Jokers (🃏) are always valid wild cards!</strong> A Joker legally matches whatever Table Value is currently active (King, Queen, or Ace). If an opponent calls you a liar when you played 2 Queens and 1 Joker on a Queen table, you played 100% honestly, and <em>they</em> must pull the trigger!
        </Callout>
      </section>

      {/* Interactive Saloon Simulator */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-zinc-400 font-mono text-sm">03.</span> Interactive Table Simulator
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-0.5">
              Experience turn mechanics, card commits, accusations, and the Russian Roulette trigger live.
            </p>
          </div>
          <button
            onClick={resetSim}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-badge border border-white/15 text-xs font-mono text-zinc-300 hover:text-white cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Table
          </button>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/15 space-y-6">
          {/* Active Table Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-semibold">Active Saloon Rank</div>
              <div className="text-2xl font-black font-mono text-amber-300 mt-0.5">{tableRank}</div>
              <div className="text-xs text-zinc-400 mt-1">All cards placed must claim to match this rank</div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-zinc-400 mr-1">Switch Rank:</span>
              {TABLE_RANKS.map(r => (
                <button
                  key={r}
                  onClick={() => setTableRank(r)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
                    tableRank === r
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                      : 'glass-badge border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {r.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* SIMULATOR STAGES */}
          {simStep === 'hand' && (
            <div className="space-y-5">
              <div>
                <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider font-semibold">Your Dealt Hand (Select 1 to 3 Cards to Play):</span>
                <p className="text-xs text-zinc-400 mt-0.5">Click cards to toggle selection for your turn.</p>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:gap-4 max-w-xl mx-auto">
                {SAMPLE_HAND.map(c => {
                  const isSelected = selectedCards.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => toggleSelectCard(c.id)}
                      className={`h-24 sm:h-32 rounded-2xl border text-center flex flex-col justify-between p-2.5 transition-all cursor-pointer select-none ${
                        isSelected
                          ? 'bg-white/20 border-white/50 -translate-y-2 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                          : 'glass-badge border-white/10 opacity-75 hover:opacity-100 hover:border-white/25'
                      }`}
                    >
                      <div className="text-xs font-mono font-bold text-zinc-400 text-left">{c.code}</div>
                      <div className={`text-xl sm:text-2xl font-black font-mono ${c.isJoker ? 'text-amber-400' : 'text-white'}`}>
                        {c.code}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-300 truncate">
                        {c.isJoker ? 'WILD' : c.rank}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => handlePlayCards(false)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl glass-btn text-xs font-mono font-bold text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/10 transition-all cursor-pointer"
                >
                  Play Legitimately ({selectedCards.length} Card{selectedCards.length > 1 ? 's' : ''})
                </button>
                <button
                  onClick={() => handlePlayCards(true)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl glass-btn text-xs font-mono font-bold text-amber-300 border border-amber-500/30 hover:bg-amber-500/10 transition-all cursor-pointer"
                >
                  Play as a Bluff ({selectedCards.length} Card{selectedCards.length > 1 ? 's' : ''})
                </button>
              </div>
            </div>
          )}

          {simStep === 'played' && (
            <div className="space-y-6 text-center py-4 animate-float-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white font-mono text-xs font-semibold border border-white/15">
                Cards Placed Face Down
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  You claimed: {selectedCards.length} × {tableRank.split(' ')[0]}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  The cards are resting on the felt. The next player is contemplating your honesty.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  onClick={handleCallLiar}
                  className="px-6 py-3 rounded-2xl bg-rose-500/20 text-rose-200 border border-rose-500/40 font-mono font-bold text-sm hover:bg-rose-500/30 transition-all cursor-pointer shadow-lg active:scale-95"
                >
                  🛑 Next Player Hits [CALL LIAR]
                </button>
                <button
                  onClick={() => {
                    setSimStep('hand');
                    alert('The next player believed your claim and played their own cards! Fresh turn begins.');
                  }}
                  className="px-6 py-3 rounded-2xl glass-btn text-zinc-300 font-mono text-xs hover:text-white transition-all cursor-pointer"
                >
                  Next Player Accepts & Plays Hand
                </button>
              </div>
            </div>
          )}

          {simStep === 'roulette' && (
            <div className="space-y-6 text-center py-4 animate-float-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/20 text-rose-200 font-mono text-xs font-bold border border-rose-500/30">
                Liar Called! Card Revealed
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Result: {bluffed ? 'Bluff Exposed! You Lied.' : 'Truth Revealed! You Were Honest.'}
                </h3>
                <p className="text-sm text-amber-300 font-mono font-bold mt-1">
                  Target for Revolver: {rouletteVictim}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  1 chamber contains a live round. 3 are empty.
                </p>
              </div>

              {/* 4-Chamber Visual */}
              <div className="flex items-center justify-center gap-3 py-2">
                {[1, 2, 3, 4].map(ch => (
                  <div
                    key={ch}
                    className="w-12 h-12 rounded-full border border-white/20 glass-badge flex items-center justify-center font-mono font-bold text-zinc-400"
                  >
                    #{ch}
                  </div>
                ))}
              </div>

              <button
                onClick={pullTrigger}
                className="px-8 py-3.5 rounded-2xl bg-white/20 text-white border border-white/40 font-mono font-black text-sm tracking-wide hover:bg-white/30 transition-all cursor-pointer shadow-xl active:scale-95"
              >
                Pull Revolver Trigger (Russian Roulette)
              </button>
            </div>
          )}

          {simStep === 'outcome' && (
            <div className="space-y-6 text-center py-4 animate-float-up">
              {chamberStatus === 'safe' ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center mx-auto text-2xl font-black">
                    ✓
                  </div>
                  <h3 className="text-2xl font-black text-emerald-300 font-mono">*CLICK* — SAFE!</h3>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                    The hammer fell on an empty chamber! The surviving player stays in the saloon. The cylinder rotates and fresh 5-card hands are dealt to everyone.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 flex items-center justify-center mx-auto text-2xl font-black">
                    💥
                  </div>
                  <h3 className="text-2xl font-black text-rose-400 font-mono">💥 BANG! ELIMINATED!</h3>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                    A live bullet was chambered! The eliminated player is ejected from the table. Surviving warriors duel onward until a champion is crowned!
                  </p>
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={resetSim}
                  className="px-6 py-2.5 rounded-xl glass-btn text-xs font-mono text-white transition-all cursor-pointer"
                >
                  Play Another Round in Simulator
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Match Rewards & Podium Distribution */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-zinc-400 font-mono text-sm">04.</span> Podium Placement Rewards
            </h2>
            <p className="text-xs text-zinc-300 font-mono mt-0.5">
              Generous prize pool distributed automatically upon match conclusion.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-200 font-mono text-xs font-semibold self-start sm:self-auto">
            Daily Cap: 5 Cards / Day
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIARS_BAR_DATA.podiumRewards.map((pod, i) => (
            <div
              key={pod.place}
              className={`glass-card rounded-2xl p-5 border space-y-3 ${
                pod.highlight
                  ? 'border-amber-500/40 bg-amber-500/[0.04] shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                  : 'border-white/15'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-zinc-400">Podium #{i + 1}</span>
                {i === 0 && <Trophy className="w-4 h-4 text-amber-400" />}
                {i === 1 && <span className="text-xs font-mono text-zinc-300 font-bold">Runner-Up</span>}
              </div>
              <div className="text-lg font-black text-white">{pod.place}</div>
              <p className="text-xs text-zinc-200 leading-relaxed font-mono">{pod.reward}</p>
            </div>
          ))}
        </div>

        {/* Dynamic Card Reveal Preview Callout */}
        {revealedCard && (
          <div className="glass-card rounded-2xl p-5 border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-20 rounded-xl overflow-hidden border border-white/20 flex-shrink-0 bg-black/40">
                <img
                  src={revealedCard.img_url}
                  alt={revealedCard.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-semibold">Champion Card Drop Simulation</div>
                <div className="text-base font-bold text-white">{revealedCard.name}</div>
                <div className="text-xs text-zinc-400 font-mono">{revealedCard.anime} · {revealedCard.rarity}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="glass-badge px-3 py-1.5 rounded-xl border-white/15 text-xs font-mono text-emerald-300">
                +1 Arena Voucher 🎫
              </div>
              <button
                onClick={() => onNavigate && onNavigate('cards')}
                className="px-3.5 py-1.5 rounded-xl glass-btn text-xs font-mono text-white transition-all cursor-pointer flex items-center gap-1"
              >
                View in Card Dex <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Saloon Commands Cheat Sheet */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-zinc-400 font-mono text-sm">05.</span> Liar's Bar Commands Cheat Sheet
        </h2>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/15">
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono min-w-[500px]">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.04]">
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Command</th>
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Permitted Role</th>
                  <th className="text-left px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Saloon Action</th>
                  <th className="text-right px-5 py-3.5 text-zinc-200 font-semibold uppercase tracking-wider text-[11px]">Quick Copy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {LIARS_BAR_DATA.commands.map(cmd => (
                  <tr key={cmd.cmd} className="hover:bg-white/[0.04] transition-colors">
                    <td className="px-5 py-4 font-bold text-white">
                      <CommandBadge cmd={cmd.cmd} />
                    </td>
                    <td className="px-5 py-4 text-amber-300 font-semibold">{cmd.role}</td>
                    <td className="px-5 py-4 text-zinc-300">{cmd.desc}</td>
                    <td className="px-5 py-4 text-right">
                      <CopyButton text={cmd.cmd} label="Copy" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Callout on forfeit penalty */}
        <Callout variant="warn" title="Forfeiting With /flee">
          Leaving an active table via <InlineCode>/flee</InlineCode> automatically forfeits <strong>50 Runes</strong> directly to the match winner to deter unsportsmanlike abandonment.
        </Callout>
      </section>

    </div>
  );
}
