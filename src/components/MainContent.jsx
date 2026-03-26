import React, { useRef } from 'react';
import BettingTable from "../components/BettingTable";
import TennisLive from "../components/TennisLive";
import SportsSection from "./SportsSection";
import CasinoProvider from "./CasinoProvider";
import CricketSection from "./CricketSection";
import FootballSection from "./FootballSection";
const row1Games = [
  { name: 'COCK FIGHT', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'MARBLE HIT',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'AVIATOR',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: 'HOT' },
  { name: 'BIKINI GAMES',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: 'NEW' },
  { name: 'SATTA MATKA', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'INSTANT LOTTERY', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'ROULETTE', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: 'LIVE' },
  { name: 'BATTLE CRICKET', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: 'NEW' },
  { name: 'MINI',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'DIAMOND',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'AUTO ROULETTE', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: 'LIVE' },
  { name: 'AUTO ROULETTE', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: 'LIVE' },
  { name: 'DRAGON TIGER', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'BACCARAT',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: '3 CARDS', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'MUGLI MATKA',image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'LOTTERY',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'T20 TEEN PATTI', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'ONE DAY TEEN PATTI', image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: 'ANDAR BAHAR',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: '32 CARDS',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
  { name: '3 PATTI',  image: "https://d1zntghqrw5743.cloudfront.net/clicksmal/RG-3CJ01.webp", badge: null },
];

// ── Row 2 game tiles ──────────────────────────────────────────────────────────
const row2Games = [
  { name: 'LIGHTNING',          bg: 'linear-gradient(135deg,#1a1000,#f57f17)', icon: '⚡', badge: 'HOT' },
  { name: 'SEXY',               bg: 'linear-gradient(135deg,#1a0010,#880e4f)', icon: '💃', badge: 'LIVE' },
  { name: 'STAIRS',             bg: 'linear-gradient(135deg,#0a0a1a,#283593)', icon: '🪜', badge: null },
  { name: 'CRIME EMPIRE',       bg: 'linear-gradient(135deg,#0d0d0d,#212121)', icon: '🏙️', badge: 'NEW' },
  { name: 'SUGAR DADDY',        bg: 'linear-gradient(135deg,#1a0010,#c2185b)', icon: '🍭', badge: 'NEW' },
  { name: 'QUICK 3D',           bg: 'linear-gradient(135deg,#001a08,#00695c)', icon: '🎰', badge: null },
  { name: 'CRICKET WHEEL',      bg: 'linear-gradient(135deg,#001a08,#33691e)', icon: '🏏', badge: null },
  { name: 'HIGHLOW',            bg: 'linear-gradient(135deg,#1a0500,#bf360c)', icon: '📈', badge: null },
  { name: 'ROULETTE',           bg: 'linear-gradient(135deg,#1a0010,#880e4f)', icon: '🎡', badge: 'LIVE' },
  { name: 'VIP',                bg: 'linear-gradient(135deg,#0d0020,#4a148c)', icon: '👑', badge: 'VIP' },
  { name: 'SPEED ROULETTE',     bg: 'linear-gradient(135deg,#001233,#0277bd)', icon: '🎡', badge: null },
  { name: '7 UP',               bg: 'linear-gradient(135deg,#1a0800,#e65100)', icon: '7️⃣', badge: null },
  { name: 'TEEN PATTI',         bg: 'linear-gradient(135deg,#001a08,#2e7d32)', icon: '🃏', badge: null },
  { name: 'CRICKET WAR',        bg: 'linear-gradient(135deg,#0d0d0d,#b71c1c)', icon: '⚔️', badge: null },
  { name: 'ANDAR BAHAR',        bg: 'linear-gradient(135deg,#1a0a2e,#4527a0)', icon: '🎴', badge: null },
  { name: 'CASINO WAR',         bg: 'linear-gradient(135deg,#0d0d0d,#37474f)', icon: '⚔️', badge: null },
  { name: 'BOLLYWOOD',          bg: 'linear-gradient(135deg,#1a0010,#880e4f)', icon: '🎬', badge: null },
  { name: '7 UP DOWN',          bg: 'linear-gradient(135deg,#1a0800,#bf360c)', icon: '7️⃣', badge: null },
  { name: 'DRAGON TIGER',       bg: 'linear-gradient(135deg,#1a0500,#c62828)', icon: '🐉', badge: null },
  { name: 'HI LOW',             bg: 'linear-gradient(135deg,#001233,#0277bd)', icon: '📊', badge: null },
  { name: 'ROULETTE',           bg: 'linear-gradient(135deg,#1a0010,#880e4f)', icon: '🎡', badge: null },
  { name: '3 PATTI',            bg: 'linear-gradient(135deg,#0d0020,#4a148c)', icon: '🃏', badge: null },
];

// ── New Launch cards ──────────────────────────────────────────────────────────
const newLaunchGames = [
  { name: 'DUCK RACING',          label: 'MARBLES',   bg: 'linear-gradient(135deg,#003300,#1b5e20)', icon: '🦆', accent: '#4caf50' },
  { name: 'STAIR PONG',           label: 'MARBLES',   bg: 'linear-gradient(135deg,#1a0a2e,#4527a0)', icon: '🎮', accent: '#7c4dff' },
  { name: 'SUGAR DADDY',          label: 'MORE SLOT', bg: 'linear-gradient(135deg,#4a0030,#c2185b)', icon: '🍭', accent: '#f06292' },
  { name: 'BATTLE CRICKET',       label: 'MORE SLOT', bg: 'linear-gradient(135deg,#001233,#0d47a1)', icon: '🏏', accent: '#42a5f5' },
  { name: 'SATTA MATKA EXPRESS',  label: 'MORE SLOT', bg: 'linear-gradient(135deg,#1a0800,#bf360c)', icon: '🎯', accent: '#ff7043' },
  { name: 'CRIME EMPIRE',         label: 'MORE SLOT', bg: 'linear-gradient(135deg,#0d0d0d,#212121)', icon: '🏙️', accent: '#90a4ae' },
];

// ── Live cricket matches ──────────────────────────────────────────────────────
const liveMatches = [
  {
    league: 'EXCLUSIVE LEAGUE',
    name: 'PAARL ROYALS SRL VS. PRETORIA CA',
    time: '25 Mar 9:30 AM',
    odds: { back1: null, lay1: null, backX: null, layX: null, back2: null, lay2: null },
  },
  {
    league: 'EXCLUSIVE LEAGUE',
    name: 'PESHAWAR ZALMI SRL VS. QUETTA G',
    time: '25 Mar 10:30 AM',
    odds: { back1: null, lay1: null, backX: null, layX: null, back2: null, lay2: null },
  },
  {
    league: 'INTERNATIONAL TWENTY20 MATCHES',
    name: 'NEW ZEALAND V SOUTH AFRICA',
    time: '25 Mar 11:45 AM',
    odds: { back1: '1.84', lay1: '1.85', backX: null, layX: null, back2: '2.16', lay2: '2.20' },
  },
  {
    league: 'INTERNATIONAL TWENTY20 MATCHES',
    name: 'INDIA V ENGLAND',
    time: '25 Mar 1:00 PM',
    odds: { back1: '1.92', lay1: '1.95', backX: null, layX: null, back2: '2.05', lay2: '2.10' },
  },
  {
    league: 'IPL 2024',
    name: 'MUMBAI INDIANS V CHENNAI SUPER KINGS',
    time: '25 Mar 3:30 PM',
    odds: { back1: '1.70', lay1: '1.72', backX: null, layX: null, back2: '2.30', lay2: '2.34' },
  },
];

// ── Badge config ──────────────────────────────────────────────────────────────
const BADGE = {
  HOT:  { bg: '#ff1744', color: '#fff' },
  NEW:  { bg: '#00c853', color: '#fff' },
  LIVE: { bg: '#ff1744', color: '#fff' },
  VIP:  { bg: '#ffd600', color: '#000' },
};

// ── Components ────────────────────────────────────────────────────────────────

const GameTile = ({ game }) => (
  <div
    style={{
      flexShrink: 0,
      width: 88,
      height: 112,
      borderRadius: 8,
      background: game.bg,
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.07)',
      cursor: 'pointer',
      position: 'relative',
      transition: 'transform 0.15s, filter 0.15s',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.filter = 'brightness(1.2)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)';    e.currentTarget.style.filter = 'brightness(1)'; }}
  >
    {/* Shine */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(155deg,rgba(255,255,255,0.14) 0%,transparent 55%)',
      pointerEvents: 'none',
    }} />

    {/* Badge */}
    {game.badge && (
      <div style={{
        position: 'absolute', top: 4, right: 4, zIndex: 3,
        background: BADGE[game.badge]?.bg,
        color: BADGE[game.badge]?.color,
        fontSize: 7, fontWeight: 800,
        padding: '1px 4px', borderRadius: 3,
        letterSpacing: '0.04em',
      }}>
        {game.badge}
      </div>
    )}

    {/* Icon */}
    <div style={{
      position: 'absolute', top: '44%', left: '50%',
      transform: 'translate(-50%, -55%)',
      fontSize: 28, lineHeight: 1,
      filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.7))',
      userSelect: 'none',
    }}>
      {game.icon}
    </div>

    {/* Name bar */}
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: 'rgba(0,0,0,0.78)',
      padding: '4px 3px 5px',
    }}>
      <div style={{
        color: '#fff', fontSize: 7.5, fontWeight: 700,
        textAlign: 'center', letterSpacing: '0.03em',
        lineHeight: 1.15, whiteSpace: 'nowrap',
        overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {game.name}
      </div>
    </div>
  </div>
);

const NewLaunchCard = ({ game }) => (
  <div
    style={{
      flexShrink: 0,
      width: 230,
      height: 155,
      borderRadius: 10,
      background: game.bg,
      overflow: 'hidden',
      border: `1px solid ${game.accent}55`,
      cursor: 'pointer',
      position: 'relative',
      transition: 'transform 0.15s, filter 0.15s',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.filter = 'brightness(1.15)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)';    e.currentTarget.style.filter = 'brightness(1)'; }}
  >
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(150deg,rgba(255,255,255,0.15) 0%,transparent 55%)',
      pointerEvents: 'none',
    }} />

    {/* Label */}
    <div style={{
      position: 'absolute', top: 8, left: 10,
      color: 'rgba(255,255,255,0.5)', fontSize: 9,
      fontWeight: 700, letterSpacing: '0.15em',
    }}>
      {game.label}
    </div>

    {/* Icon */}
    <div style={{
      position: 'absolute', top: '40%', left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: 52, lineHeight: 1,
      filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))',
      userSelect: 'none',
    }}>
      {game.icon}
    </div>

    {/* Name */}
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: 'rgba(0,0,0,0.75)',
      padding: '6px 8px 8px',
      backdropFilter: 'blur(3px)',
    }}>
      <div style={{
        color: '#fff', fontSize: 11, fontWeight: 800,
        textAlign: 'center', letterSpacing: '0.08em',
        textShadow: `0 0 12px ${game.accent}`,
      }}>
        {game.name}
      </div>
    </div>
  </div>
);

const OddsCell = ({ value, type }) => {
  const isBack = type === 'back';
  return (
    <td
      style={{
        textAlign: 'center',
        padding: '10px 4px',
        minWidth: 54,
        background: isBack ? '#a8d8f8' : '#f8c0d0',
        cursor: value ? 'pointer' : 'default',
        transition: 'filter 0.1s',
      }}
      onMouseEnter={e => { if (value) e.currentTarget.style.filter = 'brightness(0.92)'; }}
      onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; }}
    >
      {value
        ? <span style={{ color: '#1a1a1a', fontWeight: 700, fontSize: 13 }}>{value}</span>
        : <span style={{ color: '#999', fontSize: 14 }}>-</span>
      }
    </td>
  );
};

// ── Main export ───────────────────────────────────────────────────────────────

const MainContent = () => {
  const scrollRef = useRef(null);

  const scrollBy = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  return (
   <main
  className="flex-1 pb-20 lg:pb-0"
  style={{ background: '#e8e8e8' }}
>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 1 — Static 2-row game tile grid (horizontal scroll)
      ═══════════════════════════════════════════════════════════════ */}
      <div style={{ position: 'relative', paddingTop: 8, background: '#fff' }}>

        {/* ◀ Left arrow */}
        <button
          onClick={() => scrollBy(-1)}
          style={{
            position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, background: 'rgba(0,0,0,0.18)', color: '#333',
            border: 'none', width: 22, height: 56, cursor: 'pointer',
            fontSize: 12, borderRadius: '0 4px 4px 0', lineHeight: 1,
          }}
        >◀</button>

        {/* ▶ Right arrow */}
        <button
          onClick={() => scrollBy(1)}
          style={{
            position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, background: 'rgba(0,0,0,0.18)', color: '#333',
            border: 'none', width: 22, height: 56, cursor: 'pointer',
            fontSize: 12, borderRadius: '4px 0 0 4px', lineHeight: 1,
          }}
        >▶</button>

        {/* Scrollable 2-row block */}
        <div
          ref={scrollRef}
          style={{
            overflowX: 'auto',
            overflowY: 'hidden',
            paddingLeft: 26,
            paddingRight: 26,
            paddingBottom: 4,
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            background: '#fff',
          }}
        >
          {/* Row 1 */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 4, width: 'max-content' }}>
            {row1Games.map((g, i) => <GameTile key={i} game={g} />)}
          </div>
          {/* Row 2 */}
          <div style={{ display: 'flex', gap: 4, width: 'max-content' }}>
            {row2Games.map((g, i) => <GameTile key={i} game={g} />)}
          </div>
        </div>

        {/* Bottom scroll hint arrows */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          padding: '3px 26px', marginTop: 0,
          background: '#fff',
        }}>
          <button onClick={() => scrollBy(-1)} style={{ background: '#fff', border: 'none', color: '#bbb', cursor: 'pointer', fontSize: 11 }}>◀</button>
          <button onClick={() => scrollBy(1)}  style={{ background: '#fff', border: 'none', color: '#bbb', cursor: 'pointer', fontSize: 11 }}>▶</button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2 — NEW LAUNCH red strip + big game cards
      ═══════════════════════════════════════════════════════════════ */}
      <div style={{ marginTop: 6 }}>
        {/* Red header */}
        <div style={{
          background: 'linear-gradient(90deg,#b71c1c,#e53935,#b71c1c)',
          padding: '7px 18px',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 9, height: 9, borderRadius: '50%',
            background: '#fff', flexShrink: 0,
          }} />
          <span style={{
            color: '#fff', fontWeight: 900, fontSize: 12,
            letterSpacing: '0.28em', textTransform: 'uppercase',
          }}>
            NEW LAUNCH
          </span>
        </div>

        {/* Cards row */}
        <div style={{
          display: 'flex', gap: 8, padding: '10px 12px',
          overflowX: 'auto', overflowY: 'hidden',
          background: '#fff',
          scrollbarWidth: 'none',
        }}>
          {newLaunchGames.map((g, i) => <NewLaunchCard key={i} game={g} />)}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3 — Cricket betting table
      ═══════════════════════════════════════════════════════════════ */}
      <div style={{ marginTop: 10, marginBottom: 24 }}>

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', paddingRight: 6 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: '#c62828', padding: '6px 16px',
            borderRadius: '6px 6px 0 0',
          }}>
            <span style={{ fontSize: 13 }}>🏏</span>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 12, letterSpacing: '0.1em' }}>CRICKET</span>
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 5,
              border: '1px solid #ef5350', color: '#ef5350',
              background: 'transparent', fontSize: 11,
              padding: '3px 11px', borderRadius: 20, cursor: 'pointer', fontWeight: 600,
            }}>
              <span style={{ width: 6, height: 6, background: '#ef5350', borderRadius: '50%', display: 'inline-block' }} />
              + LIVE
            </button>
            <button style={{
              border: '1px solid #555', color: '#aaa',
              background: 'transparent', fontSize: 11,
              padding: '3px 11px', borderRadius: 20, cursor: 'pointer',
            }}>
              + VIRTUAL
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={{ background: '#fff', borderRadius: '0 6px 6px 6px', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ background: '#f5f5f5', borderBottom: '1px solid #e0e0e0' }}>
                <th style={{ textAlign: 'left', color: '#999', padding: '8px 14px', fontWeight: 500, width: '50%' }}></th>
                <th colSpan={2} style={{ textAlign: 'center', color: '#333', padding: '8px 4px', fontWeight: 700, fontSize: 13 }}>1</th>
                <th colSpan={2} style={{ textAlign: 'center', color: '#333', padding: '8px 4px', fontWeight: 700, fontSize: 13 }}>X</th>
                <th colSpan={2} style={{ textAlign: 'center', color: '#333', padding: '8px 4px', fontWeight: 700, fontSize: 13 }}>2</th>
              </tr>
            </thead>
            <tbody>
              {liveMatches.map((match, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: '1px solid #eeeeee', cursor: 'pointer', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9f9f9'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
                        <span style={{
                          color: '#4caf50', fontSize: 9, fontWeight: 800,
                          background: 'rgba(76,175,80,0.13)',
                          padding: '1px 5px', borderRadius: 3,
                        }}>
                          LIVE
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <span style={{ color: '#666', fontSize: 12 }}>📺</span>
                          <span style={{
                            background: '#c62828', color: '#fff',
                            fontSize: 7, fontWeight: 900,
                            padding: '1px 4px', borderRadius: 2,
                          }}>P</span>
                        </div>
                      </div>
                      <div>
                        <div style={{ color: '#222', fontSize: 12, fontWeight: 600, lineHeight: 1.4 }}>
                          {match.name}
                        </div>
                        <div style={{ color: '#999', fontSize: 10, marginTop: 1 }}>
                          ({match.league})
                        </div>
                        <div style={{ color: '#999', fontSize: 10 }}>{match.time}</div>
                      </div>
                    </div>
                  </td>
                  <OddsCell value={match.odds.back1} type="back" />
                  <OddsCell value={match.odds.lay1}  type="lay"  />
                  <OddsCell value={match.odds.backX} type="back" />
                  <OddsCell value={match.odds.layX}  type="lay"  />
                  <OddsCell value={match.odds.back2} type="back" />
                  <OddsCell value={match.odds.lay2}  type="lay"  />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
<BettingTable />
<TennisLive />
<SportsSection title="ICE HOCKEY" icon="🏒" />
<SportsSection title="BASEBALL" icon="⚾" />
<SportsSection title="BASKETBALL" icon="🏀" />
<CasinoProvider />
<CricketSection />

    </main>
  );
};

export default MainContent;