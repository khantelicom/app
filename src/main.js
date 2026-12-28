import '@fontsource/hind-siliguri/400.css';
import '@fontsource/hind-siliguri/500.css';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import '@fontsource/noto-sans-bengali/400.css';
import '@fontsource/noto-sans-bengali/600.css';
import '@fontsource/noto-sans-bengali/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import './styles.css';

import { icon, verified } from './icons.js';
import { screensA } from './screensA.js';
import { screensB } from './screensB.js';
import { adminLoginPhone, adminDash, adminLoginInner } from './admin.js';

/* -------------------------------------------------------------- spec blocks */
const dockPreview = () => {
  const it = (ic, lb, on = false) => `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:12px;font-weight:${on ? 700 : 600};color:${on ? '#1E6BFF' : '#8194AE'};position:relative">
      <span style="display:grid;place-items:center;width:54px;height:32px;border-radius:16px;color:${on ? '#1E6BFF' : '#7D90AB'};background:${on ? 'linear-gradient(180deg,rgba(30,107,255,.16),rgba(30,107,255,.05))' : 'transparent'};box-shadow:${on ? '0 0 20px 2px rgba(30,107,255,.36),inset 0 0 0 1px rgba(30,107,255,.22)' : 'none'}">${icon(ic, '', 22)}</span>
      <span>${lb}</span>
      ${on ? '<span style="position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);width:18px;height:3px;border-radius:3px;background:linear-gradient(90deg,#4A8BFF,#1E6BFF);box-shadow:0 0 10px 2px rgba(30,107,255,.8)"></span>' : ''}
    </div>`;
  return `
  <div style="position:relative;margin-top:18px">
    <div style="display:grid;grid-template-columns:repeat(5,1fr);align-items:center;height:84px;border-radius:27px;padding:0 6px;background:linear-gradient(160deg,rgba(255,255,255,.96),rgba(255,255,255,.74));box-shadow:0 30px 46px -22px rgba(0,0,0,.95),inset 0 2px 0 #fff">
      ${it('home', 'হোম', true)}
      ${it('grid', 'সার্ভিস')}
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;padding-bottom:9px;position:relative">
        <span style="position:absolute;top:-16px;left:50%;transform:translateX(-50%);width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#6AA4FF 0%,#1E6BFF 48%,#0F41B4 100%);box-shadow:0 16px 28px -8px rgba(30,107,255,.95),0 0 0 4px rgba(255,255,255,.96),0 0 28px 7px rgba(30,107,255,.5),inset 0 1px 0 rgba(255,255,255,.55)">${icon('deposit', '', 26)}</span>
        <span style="font-size:12px;font-weight:700;color:#1E6BFF">ডিপোজিট</span>
      </div>
      ${it('wallet', 'ওয়ালেট')}
      ${it('user', 'প্রোফাইল')}
    </div>
    <div style="display:flex;justify-content:space-between;margin-top:12px;font-family:var(--lat);font-size:10.5px;letter-spacing:1.6px;color:#7C93B8;font-weight:600;text-transform:uppercase">
      <span>Home</span><span>Services</span><span style="color:#8CB7FF">Deposit · Center FAB</span><span>Wallet</span><span>Profile</span>
    </div>
  </div>`;
};

const rule = (n, t) => `
<div style="display:flex;align-items:flex-start;gap:10px">
  <span style="width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;font-family:var(--lat);font-size:11.5px;font-weight:800;color:#1C1503;background:linear-gradient(140deg,#FBE9AE,#D4AF37);box-shadow:0 8px 14px -8px rgba(212,175,55,.9)">${n}</span>
  <span style="font-size:14px;color:#C7D5EC;line-height:1.5">${t}</span>
</div>`;

const flowChip = (t, last = false, gold = false) => `
<span class="chip" style="flex:none;box-shadow:none;font-size:12px;padding:6px 12px;${gold ? 'background:rgba(212,175,55,.16);border-color:rgba(212,175,55,.42);color:#F4E2A8' : 'background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);color:#C7D5EC'}">${t}</span>${last ? '' : `<span style="color:#5F779E;display:grid;place-items:center;flex:none">${icon('chevR', '', 14)}</span>`}`;

const flowBlock = (badge, badgeStyle, title, sub, chips) => `
<div style="border-radius:18px;padding:15px 16px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09)">
  <div style="display:flex;align-items:center;gap:9px">
    <span class="pill" style="${badgeStyle}">${badge}</span>
    <span style="font-size:15.5px;font-weight:700;color:#fff">${title}</span>
    <span style="margin-left:auto;font-size:12px;color:#8FA5C8">${sub}</span>
  </div>
  <div style="display:flex;align-items:center;gap:6px;margin-top:12px;flex-wrap:wrap">${chips}</div>
</div>`;

const dockPanel = `
<div class="apanel" style="padding:26px 28px;align-self:center">
  <div style="display:flex;align-items:center;gap:13px">
    <span style="width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:rgba(30,107,255,.22);color:#8CB7FF;flex:none">${icon('grid', '', 22)}</span>
    <div>
      <div class="adm-kick">CRITICAL UNIVERSAL RULE · IDENTICAL ON EVERY USER / MERCHANT SCREEN</div>
      <h3 style="margin:5px 0 0;font-size:23px;font-weight:700;line-height:1.2">ইউনিভার্সাল ৫-ট্যাব ফ্লোটিং গ্লাস ডক</h3>
    </div>
  </div>
  ${dockPreview()}
  <div style="height:1px;background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(255,255,255,0));margin:22px 0 18px"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px 22px">
    ${rule('১', '৫টি সমান ট্যাব — <b style="color:#fff">হোম · সার্ভিস · ডিপোজিট · ওয়ালেট · প্রোফাইল</b>')}
    ${rule('২', '<b style="color:#fff">ডিপোজিট</b> = সেন্টার রেইজড, গ্লোয়িং গ্রেডিয়েন্ট FAB (৫৫px)')}
    ${rule('৩', 'অ্যাক্টিভ ট্যাবে <b style="color:#fff">সফট গ্লোয়িং পিল</b> ইন্ডিকেটর + আন্ডারলাইন গ্লো')}
    ${rule('৪', 'নিচে <b style="color:#fff">safe-area বটম প্যাডিং</b> ও কনটেন্ট ফেড ওভারলে (১২২px)')}
    ${rule('৫', '<b style="color:#fff">ওয়ালেট</b> বা <b style="color:#fff">প্রোফাইল</b> কখনোই বাদ যাবে না — লগইন থেকে প্রোফাইল পর্যন্ত একই ডক')}
    ${rule('৬', 'গ্লাসমরফিজম: <b style="color:#fff">backdrop-blur(24px)</b> · সাদা ১px বর্ডার · মাল্টি-লেୟার শ্যাডো')}
  </div>
  <div style="margin-top:18px;display:flex;align-items:center;gap:9px;font-size:12.5px;color:#8FA5C8">
    ${icon('shield', '', 16)} <span>ডকের ৫টি ট্যাব ও কেন্দ্রের FAB প্রতিটি মোবাইল ফ্রেমে <b style="color:#F4E2A8">হুবহু একই</b> — শুধু অ্যাক্টিভ স্টেট স্ক্রিন অনুযায়ী বদলায়।</span>
  </div>
</div>`;

const flowPanel = `
<div class="apanel" style="padding:26px 28px;align-self:center">
  <div style="display:flex;align-items:center;gap:13px">
    <span style="width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:rgba(212,175,55,.22);color:#F4E2A8;flex:none">${icon('rocket', '', 22)}</span>
    <div>
      <div class="adm-kick">BUSINESS MODEL · DUAL SERVICE ENGINE</div>
      <h3 style="margin:5px 0 0;font-size:23px;font-weight:700;line-height:1.2">ডুয়াল সার্ভিস ফ্লো ও পেমেন্ট মডেল</h3>
    </div>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;margin-top:18px">
    ${flowBlock('ইনস্ট্যান্ট', 'background:rgba(32,196,108,.16);color:#7BEBAE;border:1px solid rgba(32,196,108,.4)', 'ইনস্ট্যান্ট ডেলিভারি', 'তাৎক্ষণিক ডাউনলোড / প্রিন্ট', `${flowChip('সার্ভিস সিলেক্ট')}${flowChip('ডকুমেন্ট প্রিভিউ')}${flowChip('পেমেন্ট')}${flowChip('ডাউনলোড / প্রিন্ট', true)}`)}
    ${flowBlock('আবেদন সেবা', 'background:rgba(30,107,255,.2);color:#92BCFF;border:1px solid rgba(30,107,255,.42)', 'আবেদন প্রসেসিং', 'যাচাই ও প্রসেসিং সাপেক্ষে', `${flowChip('ডায়নামিক ফরম')}${flowChip('ডকুমেন্ট আপলোড')}${flowChip('জমা')}${flowChip('যাচাই → প্রসেসিং')}${flowChip('প্রস্তুত', false, true)}${flowChip('ডেলিভারি সম্পন্ন', true)}`)}
  </div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px">
    <div style="border-radius:16px;padding:12px 13px;background:linear-gradient(160deg,rgba(30,107,255,.2),rgba(30,107,255,.05));border:1px solid rgba(30,107,255,.38)">
      <div style="display:flex;align-items:center;gap:8px;color:#8CB7FF">${icon('wallet', '', 18)}<span style="font-size:14.5px;font-weight:700;color:#fff">ওয়ালেট ব্যালেন্স</span></div>
      <div style="font-size:12.5px;color:#A9BCD8;line-height:1.45;margin-top:6px">ব্যালেন্স থাকলে এক ট্যাপে পেমেন্ট — সব সার্ভিস ও ডিপোজিটে প্রযোজ্য</div>
    </div>
    <div style="border-radius:16px;padding:12px 13px;background:linear-gradient(160deg,rgba(212,175,55,.2),rgba(212,175,55,.05));border:1px solid rgba(212,175,55,.4)">
      <div style="display:flex;align-items:center;gap:8px;color:#F4E2A8">${icon('deposit', '', 18)}<span style="font-size:14.5px;font-weight:700;color:#fff">সেন্ড মানি প্রি-লোড</span></div>
      <div style="font-size:12.5px;color:#C9B476;line-height:1.45;margin-top:6px">বিকাশ / নগদ / রকেট / ব্যাংক — প্রতিদিন ৫% পর্যন্ত বোনাস</div>
    </div>
    <div style="border-radius:16px;padding:12px 13px;background:linear-gradient(160deg,rgba(32,196,108,.16),rgba(32,196,108,.04));border:1px solid rgba(32,196,108,.36)">
      <div style="display:flex;align-items:center;gap:8px;color:#7BEBAE">${icon('cash', '', 18)}<span style="font-size:14.5px;font-weight:700;color:#fff">ক্যাশ অন ডেলিভারি</span></div>
      <div style="font-size:12.5px;color:#A9BCD8;line-height:1.45;margin-top:6px">ব্যালেন্স অপর্যাপ্ত হলে COD — ডেলিভারির সময় ক্যাশ কালেকশন</div>
    </div>
  </div>
</div>`;

/* ------------------------------------------------------ service catalog panel */
const cat = (ic, tone, name, rate, kind, edited = false) => `
<div style="display:flex;align-items:center;gap:10px;padding:8px 11px;border-radius:13px;background:${edited ? 'linear-gradient(100deg,rgba(30,107,255,.2),rgba(30,107,255,.04))' : 'rgba(255,255,255,.045)'};border:1px solid ${edited ? 'rgba(30,107,255,.34)' : 'rgba(255,255,255,.08)'}">
  <span style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(${tone},.18);color:rgba(${tone},1);flex:none">${icon(ic, '', 16)}</span>
  <div style="min-width:0;flex:1">
    <div style="font-size:13px;font-weight:700;color:#fff;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${name}</div>
    <div style="font-size:11px;color:${kind === 'instant' ? '#6FE0A4' : '#92BCFF'};margin-top:1px;font-weight:600">${kind === 'instant' ? 'ইনস্ট্যান্ট' : 'আবেদন সেবা'}</div>
  </div>
  <span class="editable" style="display:inline-flex;align-items:center;gap:5px;font-family:var(--lat);font-weight:700;font-size:13px;padding:4px 9px;border-radius:9px;background:rgba(212,175,55,.16);border:1px solid rgba(212,175,55,.42);color:#F4E2A8;flex:none">${icon('edit', '', 12)} ${rate}</span>
</div>`;

const catalogPanel = `
<div class="apanel" style="padding:26px 26px;align-self:center">
  <div style="display:flex;align-items:center;gap:13px">
    <span style="width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:rgba(30,107,255,.22);color:#8CB7FF;flex:none">${icon('report', '', 22)}</span>
    <div>
      <div class="adm-kick">12 SERVICES · ADMIN-EDITABLE RATES</div>
      <h3 style="margin:5px 0 0;font-size:22px;font-weight:700;line-height:1.2">সার্ভিস ক্যাটালগ ও রেট শিট</h3>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px">
    ${cat('id', '30,107,255', 'NID ফটোকপি', '৳২০', 'instant', true)}
    ${cat('copy', '30,107,255', 'NID সাইন কপি', '৳৩০', 'instant')}
    ${cat('file', '30,107,255', 'সার্ভার কপি', '৳৫০', 'instant')}
    ${cat('birth', '212,175,55', 'জন্ম নিবন্ধন', '৳১০০', 'apply')}
    ${cat('finger', '30,107,255', 'বায়োমেট্রিক (GP/BL/Air/Robi/TL)', '৳৮০', 'instant')}
    ${cat('wallet', '30,107,255', 'বিকাশ ইনফরমেশন', '৳৫০', 'instant')}
    ${cat('wallet', '30,107,255', 'নগদ ইনফরমেশন', '৳৫০', 'instant')}
    ${cat('pin', '30,107,255', 'লাইভ লোকেশন', '৳১০০', 'instant')}
    ${cat('chip', '30,107,255', 'আইএমইআই', '৳৫০', 'instant')}
    ${cat('medal', '212,175,55', 'হারানো টিন সার্টিফিকেট', '৳২০০', 'apply')}
    ${cat('receipt', '212,175,55', 'জিরো রিটার্ন দাখিল', '৳৩০০', 'apply')}
    ${cat('edit', '212,175,55', 'এনআইডি সংশোধন', '৳১৫০', 'apply')}
  </div>
  <div style="display:flex;align-items:center;gap:9px;margin-top:16px;padding:11px 13px;border-radius:14px;background:rgba(212,175,55,.1);border:1px solid rgba(212,175,55,.3)">
    ${icon('sliders', '', 16)} <span style="font-size:13px;color:#F1DC9C;line-height:1.45">রেট ও সার্ভিস <b>অ্যাডমিন প্যানেল থেকে আপডেটযোগ্য</b> — রেট, টাইপ ও ডায়নামিক ফর্ম ফিল্ড যেকোনো সময় পরিবর্তন করা যায়।</span>
  </div>
</div>`;

/* ------------------------------------------------------------- board header */
const sw = (hex, name) => `<div class="sw"><i style="background:${hex}"></i><b>${name}</b><span>${hex.toUpperCase()}</span></div>`;

const header = `
<header class="board-head">
  <div style="display:flex;gap:28px;align-items:flex-start">
    <div class="bh-logo"><img src="/logo.jpeg" alt="খান টেলিকম"></div>
    <div>
      <div class="bh-kicker">Khan Telecom · FinTech × E-commerce × Digital Service Platform</div>
      <div class="bh-title">খান টেলিকম ${verified('')} — সম্পূর্ণ অ্যাপ সিস্টেম ডিজাইন</div>
      <p class="bh-sub">লোকাল দোকানদার (মার্চেন্ট) ও সাধারণ ব্যবহারকারীদের জন্য এক জায়গায় অনলাইন ডিজিটাল সার্ভিস প্ল্যাটফর্ম — সার্ভিস অর্ডার, ডকুমেন্ট ডাউনলোড ও প্রিন্ট, সেন্ড মানি দিয়ে ওয়ালেট প্রি-লোড, ওয়ালেট পেমেন্ট অথবা ক্যাশ অন ডেলিভারি (COD); সাথে রেট, অর্ডার, পেমেন্ট মেথড, ডেলিভারি ও ইউজার নিয়ন্ত্রণের জন্য সম্পূর্ণ অ্যাডমিন প্যানেল। একটি ক্যানভাসে ১২টি হাই-ফিডেলিটি স্ক্রিনের সিস্টেম ব্লুপ্রিন্ট।</p>
      <div class="bh-tags">
        <span class="bh-tag"><b>১২</b> স্ক্রিন · ১০ মোবাইল + অ্যাডমিন</span>
        <span class="bh-tag"><b>৫-ট্যাব</b> ইউনিভার্সাল গ্লাস ডক</span>
        <span class="bh-tag"><b>ডুয়াল</b> ইনস্ট্যান্ট + আবেদন ফ্লো</span>
        <span class="bh-tag"><b>ওয়ালেট · সেন্ড মানি · COD</b> পেমেন্ট</span>
        <span class="bh-tag"><b>ফুল কন্ট্রোল</b> অ্যাডমিন প্যানেল</span>
        <span class="bh-tag"><b>Hind Siliguri</b> + Inter / Poppins</span>
      </div>
    </div>
  </div>
  <div class="bh-right">
    <div class="palette">
      ${sw('#0A1931', 'Deep Navy')}
      ${sw('#1E6BFF', 'Electric Blue')}
      ${sw('#D4AF37', 'Muted Gold')}
      ${sw('#EEF3FB', 'Soft White')}
      ${sw('#16345F', 'Navy Light')}
      ${sw('#07142A', 'Admin Ink')}
    </div>
    <div class="spec-strip">
      <div class="spec-box"><h4>Typography</h4><p>বাংলা: Hind Siliguri / Noto Sans Bengali</p><p class="en">Latin &amp; ৳ numerals · Inter / Poppins</p></div>
      <div class="spec-box"><h4>Frames</h4><p>Mobile 390 × 844 · 9:41 status bar</p><p class="en">Admin desktop 1908 × 1100 · Dark UI</p></div>
      <div class="spec-box"><h4>Surface</h4><p>Glassmorphism · multi-layer shadows</p><p class="en">Radii 14–26px · safe-area dock padding</p></div>
    </div>
  </div>
</header>`;

const rowlab = (no, bn, en) => `
<div class="rowlab"><span>${no}</span><b>${bn}</b><i></i><em>${en}</em></div>`;

/* -------------------------------------------------------------------- board */
const board = `
${header}

${rowlab('ROW 01', 'অ্যাক্সেস ও অনবোর্ডিং — লগইন / সাইন আপ', '01 — 02 · LOGIN & SIGN UP · UNIVERSAL DOCK')}
<div style="display:grid;grid-template-columns:438px 438px 1fr;gap:52px;align-items:center">
  ${screensA[0]}
  ${screensA[1]}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px">
    ${dockPanel}
    ${flowPanel}
  </div>
</div>

${rowlab('ROW 02', 'কোর ইউজার ফ্লো — হোম / সার্ভিস / ডায়নামিক আবেদন ফরম', '03 — 05 · HOME · SERVICES · APPLICATION FORM')}
<div style="display:grid;grid-template-columns:438px 438px 438px 1fr;gap:52px;align-items:center">
  ${screensA[2]}
  ${screensA[3]}
  ${screensA[4]}
  ${catalogPanel}
</div>

${rowlab('ROW 03', 'ফুলফিলমেন্ট ও ফিনটেক — ইনস্ট্যান্ট ডেলিভারি / ট্র্যাকিং / ওয়ালেট / ডিপোজিট / প্রোফাইল', '06 — 10 · DOWNLOAD · TRACKING · WALLET · DEPOSIT · PROFILE')}
<div class="grid5">
  ${screensB[0]}
  ${screensB[1]}
  ${screensB[2]}
  ${screensB[3]}
  ${screensB[4]}
</div>

${rowlab('ROW 04', 'অ্যাডমিন কন্ট্রোল প্যানেল — সিকিউর লগইন (/adminkhan) ও ফুল ড্যাশবোর্ড', '11 — 12 · ADMIN LOGIN + DARK CONTROL DASHBOARD')}
<div class="row3">
  ${adminLoginPhone}
  <figure class="pw" style="align-items:flex-start;max-width:1908px">
    ${adminDash}
    <figcaption class="pw-cap" style="width:1908px;margin-top:4px">
      <span class="pw-num">১২</span>
      <span>
        <span class="pw-nm">অ্যাডমিন ড্যাশবোর্ড — ফুল কন্ট্রোল প্যানেল</span>
        <span class="pw-en" style="display:block;margin-top:2px">Admin Dashboard · Desktop 1908 × 1100 · Deep Navy + Gold · 10 Control Modules</span>
      </span>
    </figcaption>
  </figure>
</div>

<div style="margin-top:64px;display:flex;align-items:center;justify-content:space-between;gap:30px;padding-top:26px;border-top:1px solid rgba(255,255,255,.1);font-size:15px;color:#8FA5C8">
  <span><b style="color:#fff">খান টেলিকম (Khan Telecom)</b> · Complete App System Blueprint · 12 Screens · One Presentation Canvas</span>
  <span style="font-family:var(--lat);letter-spacing:1.4px;font-size:12.5px">#0A1931 · #1E6BFF · #D4AF37 · GLASSMORPHISM · 9:41 STATUS BAR</span>
</div>`;

/* -------------------------------------------------------------------- render */
const boardEl = document.getElementById('board');
const viewportEl = document.getElementById('viewport');
const path = location.pathname.replace(/\/+$/, '') || '/';
const params = new URLSearchParams(location.search);

if (path === '/adminkhan') {
  document.body.classList.add('standalone');
  viewportEl.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:22px;width:100%">
      <div class="pw" style="gap:0">
        <div class="phone"><div class="scr dark">${document.querySelector('#statusbar-template')?.innerHTML || ''}${adminLoginInner}</div></div>
      </div>
      <a href="/" style="font-size:14px;color:#9FB6DC;text-decoration:none;border:1px solid rgba(255,255,255,.16);padding:10px 18px;border-radius:12px;background:rgba(255,255,255,.05)">← মেইন প্রেজেন্টেশন বোর্ডে ফিরে যান</a>
    </div>`;
  // status bar + canvas fx are injected from ui helper to keep the frame identical
  import('./ui.js').then(({ statusBar }) => {
    viewportEl.querySelector('.scr').insertAdjacentHTML('afterbegin', statusBar());
    viewportEl.querySelector('.scr').style.flexDirection = 'column';
  });
  if (params.has('export')) document.body.classList.add('export');
} else {
  boardEl.innerHTML = board;
  if (params.has('export')) {
    document.body.classList.add('export');
    viewportEl.style.height = 'auto';
  } else {
    const fit = () => {
      const s = Math.min(1, document.documentElement.clientWidth / 2560);
      boardEl.style.transform = `scale(${s})`;
      viewportEl.style.height = Math.ceil(boardEl.offsetHeight * s) + 'px';
    };
    fit();
    window.addEventListener('resize', fit);
    document.fonts.ready.then(fit);
    setTimeout(fit, 600);
  }
}
