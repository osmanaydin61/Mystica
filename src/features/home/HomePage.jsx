// src/features/home/HomePage.jsx
import { useState, useRef, useEffect, useCallback } from 'react';
import { useApp } from '../../shared/context/AppContext';
import { LIFE_FOCUS } from '../../shared/constants';
import { baseCard, baseBadge, fonts, colors } from '../../shared/styles/theme';
import { Button } from '../../shared/components';

const MENU_ITEMS = [
  { icon: '🃏', label: 'Tarot', page: 'tarot', color: '#ffd700' },
  { icon: '☕', label: 'Kahve', page: 'coffee', color: '#cd853f' },
  { icon: '💧', label: 'Su Falı', page: 'water', color: '#4a90d9' },
  { icon: '⭐', label: 'Burçlar', page: 'zodiac', color: '#e8a0ff' },
  { icon: '🪐', label: 'Gezegenler', page: 'planets', color: '#ff7b54' },
  { icon: '👤', label: 'Profilim', page: 'profile', color: '#54d9c0' },
];

const RADIUS = 140, CENTER = 190, STEP = (2 * Math.PI) / 6;

function Orbital({ onNavigate }) {
  const boxRef = useRef(null);
  const rotRef = useRef(0);
  const velRef = useRef(0);
  const dragRef = useRef(false);
  const didDragRef = useRef(false);
  const startXYRef = useRef([0, 0]);
  const startAngleRef = useRef(0);
  const rotStartRef = useRef(0);
  const lastRef = useRef({ t: 0, a: 0 });
  const autoRef = useRef(null);
  const momRef = useRef(null);
  const [, tick] = useState(0);
  const [hov, setHov] = useState(null);
  const [pulse, setPulse] = useState(0);
  const render = useCallback(() => tick(n => n + 1), []);

  const getAngle = useCallback((x, y) => {
    const r = boxRef.current?.getBoundingClientRect();
    return r ? Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) : 0;
  }, []);

  // Pulse
  useEffect(() => {
    let f;
    const go = () => { setPulse(p => p + 0.02); f = requestAnimationFrame(go); };
    f = requestAnimationFrame(go);
    return () => cancelAnimationFrame(f);
  }, []);

  // Auto-rotate
  const startAuto = useCallback(() => {
    if (autoRef.current) cancelAnimationFrame(autoRef.current);
    const go = () => {
      if (!dragRef.current) { rotRef.current += 0.003; render(); }
      autoRef.current = requestAnimationFrame(go);
    };
    autoRef.current = requestAnimationFrame(go);
  }, [render]);

  useEffect(() => {
    startAuto();
    return () => { if (autoRef.current) cancelAnimationFrame(autoRef.current); };
  }, [startAuto]);

  // Drag start (background only)
  const onBgDown = useCallback((x, y) => {
    if (autoRef.current) cancelAnimationFrame(autoRef.current);
    if (momRef.current) cancelAnimationFrame(momRef.current);
    dragRef.current = true;
    didDragRef.current = false;
    startXYRef.current = [x, y];
    startAngleRef.current = getAngle(x, y);
    rotStartRef.current = rotRef.current;
    velRef.current = 0;
    lastRef.current = { t: Date.now(), a: startAngleRef.current };
  }, [getAngle]);

  // Drag move
  const onMove = useCallback((x, y) => {
    if (!dragRef.current) return;
    const dx = x - startXYRef.current[0], dy = y - startXYRef.current[1];
    if (Math.sqrt(dx * dx + dy * dy) > 5) didDragRef.current = true;
    const a = getAngle(x, y);
    rotRef.current = rotStartRef.current + (a - startAngleRef.current);
    render();
    const now = Date.now(), dt = now - lastRef.current.t;
    if (dt > 0) velRef.current = (a - lastRef.current.a) / dt * 16;
    lastRef.current = { t: now, a };
  }, [getAngle, render]);

  // Drag end
  const onUp = useCallback(() => {
    if (!dragRef.current) return;
    dragRef.current = false;
    if (Math.abs(velRef.current) > 0.001) {
      const decel = () => {
        velRef.current *= 0.93;
        if (Math.abs(velRef.current) < 0.0005) { velRef.current = 0; startAuto(); return; }
        rotRef.current += velRef.current; render();
        momRef.current = requestAnimationFrame(decel);
      };
      momRef.current = requestAnimationFrame(decel);
    } else {
      startAuto();
    }
    setTimeout(() => { didDragRef.current = false; }, 50);
  }, [render, startAuto]);

  // Global listeners
  useEffect(() => {
    const mm = e => onMove(e.clientX, e.clientY);
    const mu = () => onUp();
    const tm = e => { if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY); };
    window.addEventListener('mousemove', mm);
    window.addEventListener('mouseup', mu);
    window.addEventListener('touchmove', tm, { passive: false });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', mm);
      window.removeEventListener('mouseup', mu);
      window.removeEventListener('touchmove', tm);
      window.removeEventListener('touchend', onUp);
    };
  }, [onMove, onUp]);

  const onPlanetClick = useCallback((pg) => {
    if (didDragRef.current) return;
    onNavigate(pg);
  }, [onNavigate]);

  const rot = rotRef.current;
  const sS = 1 + Math.sin(pulse) * 0.05;
  const sG = 20 + Math.sin(pulse * 1.3) * 10;

  return (
    <div ref={boxRef}
      onMouseDown={e => { e.preventDefault(); onBgDown(e.clientX, e.clientY); }}
      onTouchStart={e => { if (e.touches[0]) onBgDown(e.touches[0].clientX, e.touches[0].clientY); }}
      style={{ position: 'relative', width: CENTER * 2, height: CENTER * 2, margin: '10px auto 20px', cursor: 'grab', userSelect: 'none', touchAction: 'none' }}
    >
      {/* Orbit ring */}
      <div style={{ position: 'absolute', top: CENTER - RADIUS, left: CENTER - RADIUS, width: RADIUS * 2, height: RADIUS * 2, borderRadius: '50%', border: '1px solid #ffffff08', boxShadow: 'inset 0 0 30px #c9a0ff06', pointerEvents: 'none' }} />

      {/* Orbit dots */}
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i / 36) * Math.PI * 2;
        return <div key={`od${i}`} style={{ position: 'absolute', left: CENTER + Math.cos(a) * RADIUS - 1, top: CENTER + Math.sin(a) * RADIUS - 1, width: 2, height: 2, borderRadius: '50%', background: i % 3 === 0 ? '#ffffff18' : '#ffffff08', pointerEvents: 'none' }} />;
      })}

      {/* Sun rays */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + pulse * 0.3;
        return <div key={`sr${i}`} style={{ position: 'absolute', left: CENTER, top: CENTER, width: 1, height: 58 + Math.sin(pulse + i) * 8, background: 'linear-gradient(to bottom, #ffd70033, transparent)', transformOrigin: '0 0', transform: `rotate(${a}rad)`, opacity: 0.4 + Math.sin(pulse + i * 0.5) * 0.3, pointerEvents: 'none' }} />;
      })}

      {/* Central Sun */}
      <div style={{ position: 'absolute', left: CENTER - 48, top: CENTER - 48, width: 96, height: 96, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #ffd700, #ff8c00, #ff4500)', boxShadow: `0 0 ${sG}px #ffd70088, 0 0 ${sG * 2}px #ff8c0044, inset 0 0 20px #ffffff33`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${sS})`, zIndex: 10, pointerEvents: 'none' }}>
        <div style={{ fontSize: 28, filter: 'drop-shadow(0 0 8px #ffd700)' }}>🔮</div>
        <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: 2, color: '#fff', fontFamily: fonts.body, marginTop: 2 }}>MYSTİCA</div>
      </div>

      {/* Trails */}
      {MENU_ITEMS.map((it, i) => {
        const a = rot + i * STEP - 0.15;
        return <div key={`tr${i}`} style={{ position: 'absolute', left: CENTER + Math.cos(a) * RADIUS - 3, top: CENTER + Math.sin(a) * RADIUS - 3, width: 6, height: 6, borderRadius: '50%', background: it.color, opacity: 0.15, filter: 'blur(3px)', pointerEvents: 'none' }} />;
      })}

      {/* Planets — onClick with didDrag check */}
      {MENU_ITEMS.map((it, i) => {
        const a = rot + i * STEP;
        const px = CENTER + Math.cos(a) * RADIUS - 36;
        const py = CENTER + Math.sin(a) * RADIUS - 36;
        const h = hov === i;
        const norm = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const dep = Math.sin(norm), sc = 0.85 + dep * 0.2;

        return (
          <div key={it.page}
            onClick={e => { e.stopPropagation(); onPlanetClick(it.page); }}
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(null)}
            style={{
              position: 'absolute', left: px, top: py, width: 72, height: 72, borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, ${it.color}44, ${colors.bg.card})`,
              border: `2px solid ${h ? it.color : it.color + '55'}`,
              boxShadow: h ? `0 0 20px ${it.color}44, 0 0 40px ${it.color}22` : `0 0 10px ${it.color}33`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transform: `scale(${h ? sc * 1.15 : sc})`,
              opacity: 0.7 + dep * 0.3, zIndex: Math.round(dep * 10) + 15,
              transition: 'transform 0.3s, box-shadow 0.3s, border-color 0.3s, opacity 0.3s',
            }}
          >
            <span style={{ fontSize: h ? 26 : 22, filter: `drop-shadow(0 0 4px ${it.color}88)`, transition: 'font-size 0.3s', pointerEvents: 'none' }}>{it.icon}</span>
            <span style={{ fontSize: 8, fontWeight: 600, letterSpacing: 0.5, color: h ? '#fff' : it.color, fontFamily: fonts.body, marginTop: 2, textShadow: '0 1px 3px #00000088', pointerEvents: 'none' }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function DragHint() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 5000); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return (
    <div style={{ textAlign: 'center', marginBottom: 16, animation: 'fadeHint 5s forwards', fontFamily: fonts.body, fontSize: 12, color: colors.text.muted, letterSpacing: 1 }}>
      <span style={{ display: 'inline-block', animation: 'swipeIcon 2s infinite', fontSize: 16 }}>↻</span>
      {' '}Döndürmek için sürükle • Seçmek için dokun
      <style>{`
        @keyframes fadeHint { 0%{opacity:0} 10%{opacity:1} 75%{opacity:1} 100%{opacity:0} }
        @keyframes swipeIcon { 0%,100%{transform:rotate(0)} 50%{transform:rotate(180deg)} }
      `}</style>
    </div>
  );
}

export function HomePage() {
  const { state, actions } = useApp();
  const { profileSaved, userSign, profile } = state;

  return (
    <>
      <div style={{ textAlign: 'center', padding: '30px 0 0' }}>
        <h1 style={{ fontSize: 32, fontWeight: 300, letterSpacing: 6, background: 'linear-gradient(135deg, #c9a0ff, #ffd700, #c9a0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>MYSTİCA</h1>
        <p style={{ fontSize: 13, color: '#8a7aaa', letterSpacing: 4, textTransform: 'uppercase' }}>Yıldızların Rehberliğinde</p>
      </div>

      <Orbital onNavigate={(page) => actions.setPage(page)} />
      <DragHint />

      {profileSaved && userSign && (
        <div style={{ ...baseCard, textAlign: 'center', marginBottom: 16, border: '1px solid #3a2a6a', background: 'linear-gradient(135deg, #1a104088, #0f0a2588)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <div style={{ fontSize: 36 }}>{userSign.symbol}</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 18, color: colors.accent.purpleLight }}>{profile.name}</div>
              <div style={{ fontSize: 13, color: colors.accent.purple, fontFamily: fonts.body }}>{userSign.name} Burcu</div>
            </div>
          </div>
          {profile.lifeFocus.length > 0 && (
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
              {profile.lifeFocus.slice(0, 3).map(f => { const item = LIFE_FOCUS.find(l => l.id === f); return item ? <span key={f} style={{ ...baseBadge, marginBottom: 0 }}>{item.icon} {item.label}</span> : null; })}
            </div>
          )}
        </div>
      )}

      {!profileSaved && (
        <div style={{ ...baseCard, textAlign: 'center', border: '1px dashed #7c3aed44', background: 'linear-gradient(135deg, #1a104066, #0f0a2566)' }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>✨</div>
          <div style={{ fontSize: 14, color: colors.accent.purple, fontFamily: fonts.body, marginBottom: 4 }}>Kişiselleştirilmiş yorumlar için</div>
          <div style={{ fontSize: 13, color: colors.text.secondary, fontFamily: fonts.body }}>Profilini oluştur, tüm yorumlar sana özel olsun!</div>
          <Button variant="secondary" onClick={() => actions.setPage('profile')}>Profilimi Oluştur →</Button>
        </div>
      )}

      <div style={{ textAlign: 'center', padding: '16px 0', marginTop: 8 }}>
        <span style={{ display: 'inline-block', padding: '8px 20px', borderRadius: 20, background: 'linear-gradient(135deg, #7c3aed15, #ffd70010)', border: '1px solid #7c3aed22', fontSize: 11, color: colors.text.muted, fontFamily: fonts.body, letterSpacing: 1 }}>
          🤖 Yapay Zeka Destekli Fal & Astroloji
        </span>
      </div>
    </>
  );
}
