import { icon, verified } from './icons.js';

/* ------------------------------------------------------------ status bar */
export const statusBar = () => `
<div class="sbar">
  <span>9:41</span>
  <div class="island"></div>
  <div class="sicons">
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0.4" y="7.6" width="3" height="4" rx="1"/><rect x="4.9" y="5.1" width="3" height="6.5" rx="1"/><rect x="9.4" y="2.6" width="3" height="9" rx="1"/><rect x="13.9" y="0.4" width="3" height="11.2" rx="1"/></svg>
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M1.3 4.1a10.3 10.3 0 0 1 14.4 0"/><path d="M4.1 6.9a6.4 6.4 0 0 1 8.8 0"/><path d="M6.7 9.5a2.7 2.7 0 0 1 3.6 0"/></svg>
    <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0.7" y="0.7" width="20" height="10.6" rx="3.2" fill="none" stroke="currentColor" stroke-opacity=".42" stroke-width="1.2"/><rect x="2.6" y="2.6" width="14" height="6.8" rx="1.8" fill="currentColor"/><path d="M22.4 4.3c1.4.4 1.4 3 0 3.4z" fill="currentColor" fill-opacity=".5"/></svg>
  </div>
</div>`;

/* ------------------------------------------------- universal bottom dock */
export function dock(active = 'home') {
  const it = (key, ic, label) => `
    <div class="dock-item ${active === key ? 'on' : ''}">
      <span class="dwrap">${icon(ic)}</span>
      <span>${label}</span>
    </div>`;
  return `
  <div class="screen-fade"></div>
  <nav class="dock">
    ${it('home', 'home', 'হোম')}
    ${it('services', 'grid', 'সার্ভিস')}
    <div class="dock-item ${active === 'deposit' ? 'fab-on' : ''}">
      <span class="dock-fab">${icon('deposit')}</span>
      <span class="fab-label">ডিপোজিট</span>
    </div>
    ${it('wallet', 'wallet', 'ওয়ালেট')}
    ${it('profile', 'user', 'প্রোফাইল')}
  </nav>`;
}

/* ------------------------------------------------------------ phone frame */
export function phone({ no, nm, en, inner, active = 'home', dark = false, dockless = false, fade = true }) {
  return `
  <figure class="pw">
    <div class="phone">
      <div class="scr ${dark ? 'dark' : ''}">
        ${statusBar()}
        ${inner}
        ${!dockless && fade ? '<div class="screen-fade"></div>' : ''}
        ${dockless ? '' : dock(active)}
      </div>
    </div>
    <figcaption class="pw-cap">
      <span class="pw-num">${no}</span>
      <span>
        <span class="pw-nm">${nm}</span>
        <span class="pw-en" style="display:block;margin-top:2px">${en}</span>
      </span>
    </figcaption>
  </figure>`;
}

/* ----------------------------------------------------------------- appbar */
export const appbar = ({ back = false, title, sub = '', right = '' }) => `
<div class="appbar">
  ${back ? `<span class="roundbtn">${icon('arrowL')}</span>` : ''}
  <div class="flex-1 min-w-0">
    <h1>${title}</h1>
    ${sub ? `<div class="sub">${sub}</div>` : ''}
  </div>
  ${right}
</div>`;

/* ------------------------------------------------------- service list row */
export const typePill = (t) =>
  t === 'instant'
    ? `<span class="pill pill-instant">ইনস্ট্যান্ট</span>`
    : `<span class="pill pill-apply">আবেদন সেবা</span>`;

export const svcRow = ({ ic, tone = 't-blue', name, sub, rate, type = 'instant', go = true, goMute = false }) => `
<div class="srow">
  <span class="tile sm ${tone}">${icon(ic)}</span>
  <div class="min-w-0 flex-1">
    <div class="nm">${name}</div>
    <div class="sb">${sub}</div>
  </div>
  <div class="rt">
    <span class="pill pill-rate">৳${rate}</span>
    ${typePill(type)}
    ${go ? `<span class="go ${goMute ? 'mute' : ''}">${icon('chevR')}</span>` : ''}
  </div>
</div>`;

/* -------------------------------------------------------- brand lockup */
export const brandLock = (size = 30) => `
<span style="width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.3)}px;overflow:hidden;background:#fff;border:1px solid #E3EAF6;flex:none;display:block">
  <img src="/logo.jpeg" alt="খান টেলিকম" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block">
</span>`;

export const badgeV = (cls = '') => verified(cls);
