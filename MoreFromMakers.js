'use client';
import { useState, useEffect } from 'react';
import fallback from './projects.json';
const APP_VERSION = '1.0.0'; // use your project's real version, e.g. from package.json

// Shared style: https://github.com/ZeroTouchAI/More-from-the-makers (change it there first, then copy it here).
// The list is read live from that repo, so a new project shows up without a deploy. The copy in this
// project (projects.json) is what visitors see if GitHub can't be reached.
const SOURCE = 'your-project-id'; // this project's id in projects.json; it is left out of its own list
const LIST_URL = 'https://raw.githubusercontent.com/ZeroTouchAI/More-from-the-makers/main/projects.json';

const usable = list => (Array.isArray(list) ? list : []).filter(p => p?.id && p.id !== SOURCE && p.name && /^https:\/\//.test(p.url));
let live = null; // one request per visit, shared by every footer
function useProjects() {
  const [list, setList] = useState(() => usable(fallback));
  useEffect(() => {
    let on = true;
    live = live || fetch(LIST_URL).then(r => (r.ok ? r.json() : [])).then(usable).catch(() => []);
    live.then(l => { if (on && l.length) setList(l); });
    return () => { on = false; };
  }, []);
  return list;
}

const linkStyle = { textDecoration: 'none', color: 'inherit', lineHeight: 1.4, display: 'block' };

function Grid({ columns = 3 }) {
  const projects = useProjects();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: '10px 22px', maxWidth: 960, margin: '0 auto', textAlign: 'left' }}>
      {projects.map(({ id, name, url, about }) => (
        <a key={id} href={`${url}?utm_source=${SOURCE}&utm_medium=referral`} target="_blank" rel="noreferrer" style={linkStyle}>
          <b style={{ display: 'block', color: '#9d97be', textDecoration: 'underline', textUnderlineOffset: 2 }}>{name}</b>
          <span style={{ display: 'block', fontSize: 11, opacity: 0.85 }}>{about}</span>
        </a>
      ))}
    </div>
  );
}

/** "Powered by ZeroTouchAI.com vX" with the version badge. */
export function PoweredBy({ color = '#6b6489', link = '#7c72aa', size = 12 }) {
  return (
    <span style={{ fontSize: size, color }}>
      Powered by{' '}
      <a href="https://www.zerotouchai.com" target="_blank" rel="noreferrer" style={{ color: link, fontWeight: 600, textDecoration: 'none' }}>ZeroTouchAI.com</a>
      <span style={{ marginLeft: 8, padding: '1px 7px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', fontSize: size - 1 }}>v{APP_VERSION}</span>
    </span>
  );
}

/** Pages that scroll: Powered by, a gap, then the full project list. */
export function MakersFooterBlock({ isMobile }) {
  return (
    <div style={{ textAlign: 'center', color: '#6b6489', fontSize: 12 }}>
      <PoweredBy />
      <div style={{ margin: '16px 0 10px', fontWeight: 600, color: '#9d97be' }}>More from the makers</div>
      <Grid columns={isMobile ? 1 : 3} />
    </div>
  );
}

/** Fixed footer bars: a "More from the makers" link that opens the list above the bar. */
export function MakersPopupLink({ color = '#7c72aa', size = 12, isMobile }) {
  const [open, setOpen] = useState(false);
  return (
    <span style={{ position: 'relative' }}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color, fontSize: size, fontWeight: 600, fontFamily: 'inherit' }}>
        More from the makers {open ? '▾' : '▴'}
      </button>
      {open && (
        <div role="dialog" aria-label="More from the makers"
          style={{ position: 'fixed', left: 16, right: 16, bottom: 58, zIndex: 100, maxWidth: 980, maxHeight: '70vh', overflowY: 'auto', margin: '0 auto', padding: '16px 18px', borderRadius: 14, background: 'rgba(8,9,22,0.97)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', color: '#a7a1c8', fontSize: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <b style={{ color: '#fff' }}>More from the makers</b>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" style={{ background: 'none', border: 0, color: '#fff', cursor: 'pointer', fontSize: 16 }}>✕</button>
          </div>
          <Grid columns={isMobile ? 1 : 3} />
        </div>
      )}
    </span>
  );
}
