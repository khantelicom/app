import { icon, verified } from './icons.js';
import { phone } from './ui.js';

/* ------------------------------------------------------------------ helpers */
const dfield = (ic, val, ph = false, trail = '') => `
<div class="field" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.14);color:#EAF1FC;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)">
  <span style="color:#7FA8FF;display:grid;place-items:center">${icon(ic)}</span>
  <span class="val num" style="${ph ? 'color:#6F88AC;font-weight:500;letter-spacing:0' : ''}">${val}</span>${trail}
</div>`;

const dlab = (t, req = false) =>
  `<label class="lbl" style="color:#9DB2D3">${t}${req ? ' <span style="color:#FF7A8A">*</span>' : ''}</label>`;

const dkPill = (t, kind) => {
  const s = kind === 'instant'
    ? 'background:rgba(32,196,108,.16);color:#6FE0A4;border:1px solid rgba(32,196,108,.38)'
    : 'background:rgba(30,107,255,.2);color:#92BCFF;border:1px solid rgba(30,107,255,.42)';
  return `<span class="pill" style="${s}">${t}</span>`;
};

/* ======================================================== 11 · ADMIN LOGIN */
export const adminLoginInner = `
<div style="position:absolute;left:-70px;top:40px;width:250px;height:250px;border-radius:50%;background:radial-gradient(circle at 45% 45%,rgba(30,107,255,.45),transparent 68%);pointer-events:none"></div>
<div style="position:absolute;right:-80px;top:-50px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(212,175,55,.32),transparent 68%);pointer-events:none"></div>
<div style="position:absolute;left:30%;bottom:-70px;width:260px;height:200px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(30,107,255,.25),transparent 70%);pointer-events:none"></div>
<div class="al-login" style="position:relative;flex:1;display:flex;flex-direction:column;padding:4px 15px 8px">
  <!-- brand -->
  <div style="display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:6px">
    <span style="position:relative;width:56px;height:56px;border-radius:19px;overflow:hidden;background:#fff;border:2px solid rgba(212,175,55,.75);box-shadow:0 18px 34px -14px rgba(0,0,0,.9),0 0 26px rgba(212,175,55,.35);flex:none">
      <img src="/logo.jpeg" alt="খান টেলিকম" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block">
    </span>
    <div style="display:flex;align-items:center;gap:6px;margin-top:7px;font-size:21px;font-weight:700;color:#fff;line-height:1.1">খান টেলিকম ${verified('')}</div>
    <div style="font-family:var(--lat);font-size:9.5px;letter-spacing:2.4px;color:#F1DC9C;font-weight:600;margin-top:5px">ADMIN CONTROL PANEL</div>
    <span class="pill pill-code" style="margin-top:8px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:#B9CBE6">${icon('lock')} /adminkhan · secured route</span>
  </div>

  <!-- secure login card -->
  <div class="glass-dark" style="border-radius:22px;padding:10px 13px 10px;margin-top:10px;position:relative;box-shadow:0 26px 46px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.16)">
    <div style="display:flex;align-items:center;gap:9px;margin-bottom:9px">
      <span class="tile sm" style="width:32px;height:32px;border-radius:10px;background:rgba(212,175,55,.2);color:#F4E2A8;box-shadow:none">${icon('shield', '', 16)}</span>
      <div class="flex-1">
        <div style="font-size:13.5px;font-weight:700;line-height:1.2">অ্যাডমিন লগইন</div>
        <div style="font-family:var(--lat);font-size:8px;letter-spacing:1.5px;color:#8FA5C8;margin-top:2px">SECURE ADMIN SIGN-IN</div>
      </div>
      <span class="pill pill-gold" style="font-size:8.5px;padding:3px 8px">${icon('star')} SUPER ADMIN</span>
    </div>
    ${dlab('অ্যাডমিন ইউজারনেম', true)}
    <div style="margin-top:4px">${dfield('user', 'admin_khan', false, `<span style="color:#6FE0A4;display:grid;place-items:center">${icon('checkC', '', 16)}</span>`)}</div>
    ${dlab('পাসওয়ার্ড', true)}
    <div style="margin-top:4px">${dfield('lock', '••••••••••', true, `<span style="color:#8FA5C8;display:grid;place-items:center">${icon('eye', '', 16)}</span>`)}</div>
    <div class="btn" style="height:38px;margin-top:8px;font-size:13.5px;background:linear-gradient(120deg,#FBE9AE 0%,#D4AF37 45%,#A47E1B 100%);color:#1C1503;box-shadow:0 16px 28px -14px rgba(212,175,55,.95),inset 0 1px 0 rgba(255,255,255,.6)">${icon('lock')} অ্যাডমিন লগইন করুন</div>
    <div style="text-align:center;margin-top:7px;font-size:10px;color:#8FA5C8">পাসওয়ার্ড ভুলে গেছেন? <b style="color:#F1DC9C">রিকভারি কোড ব্যবহার করুন</b></div>
  </div>

  <!-- first-time setup -->
  <div style="display:flex;align-items:center;gap:9px;margin:7px 2px 5px">
    <span style="flex:1;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0),rgba(212,175,55,.5))"></span>
    <span style="font-size:9px;font-weight:700;color:#F1DC9C;letter-spacing:.4px">প্রথমবার? · FIRST-TIME SETUP</span>
    <span style="flex:1;height:1px;background:linear-gradient(90deg,rgba(212,175,55,.5),rgba(212,175,55,0))"></span>
  </div>
  <div style="border-radius:22px;padding:9px 12px 9px;background:linear-gradient(165deg,rgba(212,175,55,.17),rgba(255,255,255,.035));border:1px solid rgba(212,175,55,.42);box-shadow:0 24px 44px -28px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.2);position:relative">
    <div class="row" style="gap:8px">
      <span style="width:29px;height:29px;border-radius:10px;display:grid;place-items:center;background:rgba(212,175,55,.26);color:#F6E7B6;flex:none">${icon('gear', '', 16)}</span>
      <div>
        <div style="font-size:12.5px;font-weight:700;color:#F6E7B6;line-height:1.2">প্রথমবার অ্যাডমিন সেটআপ</div>
        <div style="font-family:var(--lat);font-size:8px;letter-spacing:1.4px;color:#C9B476;font-weight:600;margin-top:2px">ONE-TIME CREDENTIAL SETUP</div>
      </div>
    </div>
    <div style="font-size:11px;font-weight:600;color:#EAF1FC;margin:6px 0 5px;line-height:1.4">প্রথমবার অ্যাডমিন ইউজারনেম ও পাসওয়ার্ড সেট করুন</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px">
      <div>${dlab('ইউজারনেম', true)}<div style="margin-top:3px">${dfield('user', 'admin_khan')}</div></div>
      <div>${dlab('পাসওয়ার্ড', true)}<div style="margin-top:3px">${dfield('lock', '••••••••••', true)}</div></div>
    </div>
    <div style="margin-top:5px">${dlab('কনফার্ম পাসওয়ার্ড', true)}<div style="margin-top:3px">${dfield('check', '••••••••••', true, `<span style="color:#6FE0A4;display:grid;place-items:center">${icon('checkC', '', 16)}</span>`)}</div></div>
    <div class="btn" style="height:36px;margin-top:7px;font-size:13px;background:linear-gradient(120deg,#5E9BFF 0%,#1E6BFF 52%,#1247C2 100%);color:#fff;box-shadow:0 16px 28px -14px rgba(30,107,255,.95),inset 0 1px 0 rgba(255,255,255,.4)">${icon('checkC')} সেটআপ সম্পন্ন করুন</div>
    <div style="text-align:center;font-size:8.5px;color:#C9B476;margin-top:6px">সেটআপ শুধুমাত্র একবারই করা যাবে · এরপর শুধু লগইন</div>
  </div>

  <!-- security note -->
  <div style="margin-top:7px;display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)">
    <span style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(30,107,255,.18);color:#8CB7FF;flex:none">${icon('shield', '', 16)}</span>
    <div>
      <div style="font-size:11.5px;font-weight:700;color:#DDE8F8;line-height:1.2">শুধুমাত্র অনুমোদিত অ্যাডমিন প্রবেশ করবেন</div>
      <div style="font-size:9.5px;color:#8FA5C8;line-height:1.35;margin-top:2px">সব অ্যাডমিন অ্যাকশন লগ করা হয় · অননুমোদিত প্রবেশ নিষিদ্ধ</div>
    </div>
  </div>
  <div style="margin-top:auto;text-align:center;font-size:8.5px;color:#6E83A6;font-family:var(--lat);letter-spacing:.3px">Khan Telecom Admin · v1.0 · SSL Encrypted · © 2025</div>
</div>`;

export const adminLoginPhone = phone({
  no: '১১',
  nm: 'অ্যাডমিন লগইন',
  en: 'Admin Login · /adminkhan',
  inner: adminLoginInner,
  dark: true,
  dockless: true,
});

/* =================================================== 12 · ADMIN DASHBOARD */
const astat = (k, ic, v, d, dn, path) => `
<div class="astat">
  <div class="k"><span style="color:#7FB0FF;display:grid;place-items:center">${icon(ic, '', 16)}</span>${k}</div>
  <div class="v">${v}<span class="d ${dn ? 'dn' : ''}">${d}</span></div>
  <svg class="spark" width="92" height="30" viewBox="0 0 92 30" fill="none"><path d="${path}" stroke="${dn ? '#FF8B95' : '#4ADE9B'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
</div>`;

const menu = (ic, t, badge = '', on = false) => `
<div class="adm-menu ${on ? 'on' : ''}">${icon(ic)}<span>${t}</span>${badge ? `<small>${badge}</small>` : ''}</div>`;

const svcTr = (i, ic, name, type, rate, fields) => `
<tr class="${i === 0 ? 'hl' : ''}">
  <td><div class="svc"><span style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(30,107,255,.18);color:#8CB7FF;flex:none">${icon(ic, '', 16)}</span>${name}</div></td>
  <td>${dkPill(type === 'instant' ? 'ইনস্ট্যান্ট' : 'আবেদন সেবা', type)}</td>
  <td><span class="editable">${icon('edit')} ${rate}</span></td>
  <td><span style="display:inline-flex;align-items:center;gap:6px">${fields} ফিল্ড ${icon('sliders', '', 14)}</span></td>
  <td><span class="switch"></span></td>
  <td><div class="act"><span class="iconbtn warn">${icon('edit')}</span><span class="iconbtn">${icon('eye')}</span><span class="iconbtn dan">${icon('trash')}</span></div></td>
</tr>`;

const ordRow = (id, svc, who, amt, status, kind, extra = '') => `
<div class="dpanel-row">
  <span style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:rgba(255,255,255,.07);color:#9CB6DE;flex:none">${icon(kind, '', 17)}</span>
  <div style="min-width:0;flex:1">
    <div style="font-size:13.5px;font-weight:700;color:#fff;line-height:1.25;display:flex;align-items:center;gap:8px"><span style="font-family:var(--lat);color:#F4E2A8;font-size:12px">${id}</span> ${svc}</div>
    <div style="font-size:11.5px;color:#8FA5C8;margin-top:2px">${who}${extra ? ' · ' + extra : ''}</div>
  </div>
  <span style="font-family:var(--lat);font-size:14px;font-weight:700;color:#fff">${amt}</span>
  <span class="pill" style="${status === 'পেন্ডিং' ? 'background:rgba(212,175,55,.16);color:#F4E2A8;border:1px solid rgba(212,175,55,.4)' : status === 'ভেরিফাইং' ? 'background:rgba(30,107,255,.18);color:#92BCFF;border:1px solid rgba(30,107,255,.4)' : 'background:rgba(32,196,108,.16);color:#6FE0A4;border:1px solid rgba(32,196,108,.36)'};min-width:88px;justify-content:center">${status}</span>
  <span class="iconbtn" style="width:32px;height:32px;color:#6FE0A4;background:rgba(32,196,108,.12);border-color:rgba(32,196,108,.32)">${icon('check')}</span>
  <span class="iconbtn dan" style="width:32px;height:32px">${icon('trash')}</span>
</div>`;

const delRow = (ic, t, sub, on) => `
<div class="dpanel-row">
  <span style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.07);color:#8CB7FF;flex:none">${icon(ic, '', 15)}</span>
  <div style="min-width:0;flex:1"><div style="font-size:13px;font-weight:600;color:#EAF1FC;line-height:1.25">${t}</div><div style="font-size:11px;color:#8FA5C8">${sub}</div></div>
  <span class="switch ${on ? '' : 'off'}"></span>
</div>`;

const pmTile = (en, name, num, color, on = true) => `
<div class="pm-tile">
  <span class="pm-logo" style="background:${color}">${en}</span>
  <div style="min-width:0;flex:1">
    <div style="font-size:13px;font-weight:700;color:#fff;line-height:1.2">${name}</div>
    <div style="font-family:var(--lat);font-size:10.5px;color:#92A8CA;margin-top:1px;white-space:nowrap">${num}</div>
  </div>
  <span class="switch ${on ? '' : 'off'}"></span>
</div>`;

export const adminDash = `
<div class="adm" id="adminDash">
  <div class="adm-scr">
    <!-- ============ SIDEBAR ============ -->
    <aside class="adm-side">
      <div style="display:flex;align-items:center;gap:11px;padding:0 6px 16px">
        <span style="width:46px;height:46px;border-radius:15px;overflow:hidden;border:1.5px solid rgba(212,175,55,.6);background:#fff;flex:none;box-shadow:0 10px 20px -10px rgba(0,0,0,.8)"><img src="/logo.jpeg" alt="খান টেলিকম" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block"></span>
        <div>
          <div style="display:flex;align-items:center;gap:4px;font-size:18px;font-weight:700;line-height:1.1">খান টেলিকম ${verified('')}</div>
          <div style="font-family:var(--lat);font-size:9.5px;letter-spacing:2.4px;color:var(--gold-l);font-weight:600;margin-top:3px">ADMIN PANEL</div>
        </div>
      </div>
      <div style="font-family:var(--lat);font-size:9.5px;letter-spacing:1.7px;color:#7C93B8;padding:2px 12px 8px;font-weight:600">FULL CONTROL MODULES</div>
      ${menu('dash', 'ড্যাশবোর্ড', '', true)}
      ${menu('sliders', 'সার্ভিস ম্যানেজমেন্ট', '12')}
      ${menu('orders', 'অর্ডার ম্যানেজমেন্ট', '186')}
      ${menu('users', 'ইউজার ও মার্চেন্ট', '13,730')}
      ${menu('wallet', 'ওয়ালেট ও পেমেন্ট', '24')}
      ${menu('card', 'পেমেন্ট মেথড কন্ট্রোল', '4')}
      ${menu('truck', 'ডেলিভারি ম্যানেজমেন্ট', '186')}
      ${menu('tag', 'রেট ও প্রাইসিং', '12')}
      ${menu('report', 'রিপোর্ট ও লগ', '')}
      ${menu('gear', 'সেটিংস', '')}
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:16px;background:linear-gradient(140deg,rgba(30,107,255,.26),rgba(212,175,55,.1));border:1px solid rgba(255,255,255,.14)">
          <span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(140deg,#FBE9AE,#D4AF37);color:#1C1503;font-family:var(--lat);font-weight:800;font-size:13px;flex:none">AD</span>
          <div style="min-width:0;flex:1"><div style="font-size:13.5px;font-weight:700;line-height:1.2">অ্যাডমিন · সুপার অ্যাডমিন</div><div style="font-size:10.5px;color:#9FB3D4;margin-top:1px">admin_khan · ফুল অ্যাক্সেস</div></div>
        </div>
        <div class="adm-menu" style="color:#FF9AA4">${icon('logout')}<span>লগআউট</span></div>
      </div>
    </aside>

    <!-- ============ MAIN ============ -->
    <div class="adm-main">
      <div class="adm-top">
        <div>
          <div class="adm-kick">OVERVIEW · LIVE SNAPSHOT · 24 DEC 2025</div>
          <div class="adm-title">ড্যাশবোর্ড <span style="font-weight:600;font-size:13px;color:#8FA5C8">/ অ্যাডমিন কন্ট্রোল প্যানেল</span></div>
        </div>
        <div class="adm-search">${icon('search')} <span>সার্ভিস, অর্ডার, ইউজার, TrxID খুঁজুন...</span><span style="margin-left:auto;font-family:var(--lat);font-size:10.5px;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)">⌘K</span></div>
        <span class="iconbtn dot-badge" style="width:42px;height:42px;border-radius:13px">${icon('bell', '', 18)}</span>
        <div style="display:flex;align-items:center;gap:6px;padding:8px 13px;border-radius:13px;background:rgba(212,175,55,.13);border:1px solid rgba(212,175,55,.36);color:#F4E2A8;font-size:12px;font-weight:600;white-space:nowrap">${icon('clock', '', 14)} আজ, ২৪ ডিসেম্বর · রাত ৯:৪১</div>
      </div>

      <!-- stats -->
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:14px">
        ${astat('মোট ইউজার', 'users', '১২,৪৮০', '+৮.২%', false, 'M2 24 12 21 22 22 32 16 42 18 52 11 62 13 72 7 90 4')}
        ${astat('মোট মার্চেন্ট', 'shop', '১,২৫০', '+৩.১%', false, 'M2 25 12 23 22 18 32 20 42 14 52 15 62 10 72 11 90 6')}
        ${astat('মোট অর্ডার', 'orders', '৩৪,৮২০', '+১২.৪%', false, 'M2 26 12 22 22 24 32 17 42 19 52 12 62 14 72 8 90 3')}
        ${astat('পেন্ডিং অর্ডার', 'clock', '১৮৬', '-৪.০%', true, 'M2 6 12 9 22 8 32 13 42 12 52 17 62 16 72 21 90 24')}
        ${astat('আজকের আয়', 'report', '৳১৪,২৫০', '+৬.৮%', false, 'M2 24 12 19 22 21 32 15 42 17 52 10 62 12 72 6 90 4')}
        ${astat('মোট ডিপোজিট', 'deposit', '৳৮,৬৫,০০০', '+৯.৫%', false, 'M2 25 12 21 22 22 32 16 42 18 52 11 62 9 72 10 90 5')}
      </div>

      <!-- middle row: service management + order management -->
      <div style="display:grid;grid-template-columns:1.66fr 1fr;gap:16px;flex:1;min-height:0">
        <div class="apanel">
          <div class="apanel-h">
            <span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:rgba(30,107,255,.2);color:#8CB7FF;flex:none">${icon('sliders', '', 19)}</span>
            <div style="flex:1">
              <h3>সার্ভিস ম্যানেজমেন্ট</h3>
              <p>নতুন সার্ভিস অ্যাড · এডিট · ডিলিট · রেট আপডেট · ইনস্ট্যান্ট / আবেদন টাইপ · ডাইনামিক ফর্ম ফিল্ড কনফিগার</p>
            </div>
            <span class="pill" style="background:rgba(30,107,255,.2);color:#92BCFF;border:1px solid rgba(30,107,255,.42)">${icon('grid')} মোট ১২ সার্ভিস</span>
            <span class="btn btn-primary" style="height:38px;font-size:12.5px;border-radius:12px;flex:none">${icon('plus')} নতুন সার্ভিস অ্যাড</span>
          </div>
          <div class="apanel-b">
            <table class="atable">
              <thead><tr><th>সার্ভিস</th><th>টাইপ</th><th>রেট (এডিটযোগ্য)</th><th>ফর্ম ফিল্ড</th><th>স্ট্যাটাস</th><th>অ্যাকশন</th></tr></thead>
              <tbody>
                ${svcTr(0, 'id', 'NID ফটোকপি', 'instant', '৳২০', '৩')}
                ${svcTr(1, 'copy', 'NID সাইন কপি', 'instant', '৳৩০', '৩')}
                ${svcTr(2, 'file', 'সার্ভার কপি', 'instant', '৳৫০', '৪')}
                ${svcTr(3, 'birth', 'জন্ম নিবন্ধন', 'apply', '৳১০০', '৮')}
                ${svcTr(4, 'finger', 'বায়োমেট্রিক (GP/BL/Air/Robi/TL)', 'instant', '৳৮০', '৫')}
                ${svcTr(5, 'edit', 'এনআইডি সংশোধন', 'apply', '৳১৫০', '৯')}
              </tbody>
            </table>
            <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:11.5px;color:#8FA5C8">
              ${icon('shield', '', 15)} <span>রেট ও সার্ভিস অ্যাডমিন প্যানেল থেকে আপডেটযোগ্য — সব পরিবর্তন রিয়েল-টাইমে মোবাইল অ্যাপে প্রতিফলিত হয়।</span>
              <span style="margin-left:auto;color:#F4E2A8;font-weight:600">ইনস্ট্যান্ট ৮ · আবেদন সেবা ৪</span>
            </div>
          </div>
        </div>

        <div class="apanel">
          <div class="apanel-h">
            <span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:rgba(212,175,55,.2);color:#F4E2A8;flex:none">${icon('orders', '', 19)}</span>
            <div style="flex:1">
              <h3>অর্ডার ম্যানেজমেন্ট</h3>
              <p>স্ট্যাটাস আপডেট · ফাইল আপলোড · রিজেক্ট</p>
            </div>
            <div class="chiprow">
              <span class="chip on" style="background:linear-gradient(135deg,#4A8BFF,#1E6BFF);border-color:transparent;box-shadow:none">পেন্ডিং ২৪</span>
              <span class="chip" style="background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.12);color:#B9CBE6;box-shadow:none">ভেরিফাইং ১৮</span>
            </div>
          </div>
          <div class="apanel-b" style="display:flex;flex-direction:column;gap:8px">
            ${ordRow('#KT-20481', 'এনআইডি সংশোধন', 'রফিক হোসেন · রফিক টেলিকম স্টোর', '৳১৫০', 'পেন্ডিং', 'edit', 'CD')}
            ${ordRow('#KT-20479', 'জিরো রিটার্ন দাখিল', 'সাদিয়া আক্তার', '৳৩০০', 'ভেরিফাইং', 'receipt', 'Wallet')}
            ${ordRow('#KT-20474', 'NID ফটোকপি', 'রফিক টেলিকম স্টোর', '৳২০', 'প্রস্তুত', 'id', 'Instant')}
            ${ordRow('#KT-20466', 'সার্ভার কপি', 'মোঃ কামাল', '৳৫০', 'ডেলিভার্ড', 'file', 'COD')}
            <!-- flow strip -->
            <div style="margin-top:auto;border-radius:15px;padding:11px 13px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09)">
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#A9BCD8;font-weight:600">
                <span>পেন্ডিং <b style="color:#fff">২৪</b></span><i style="flex:1;height:1px;background:rgba(255,255,255,.16);margin:0 8px"></i>
                <span>ভেরিফাইং <b style="color:#fff">১৮</b></span><i style="flex:1;height:1px;background:rgba(255,255,255,.16);margin:0 8px"></i>
                <span>প্রসেসিং <b style="color:#fff">৩২</b></span><i style="flex:1;height:1px;background:rgba(255,255,255,.16);margin:0 8px"></i>
                <span>রেডি <b style="color:#fff">৪১</b></span><i style="flex:1;height:1px;background:rgba(255,255,255,.16);margin:0 8px"></i>
                <span>ডেলিভার্ড <b style="color:#6FE0A4">৩১,৯৮০</b></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- bottom row: delivery + payment methods + wallet/reports -->
      <div style="display:grid;grid-template-columns:1fr 1.18fr 0.9fr;gap:16px;height:300px">
        <div class="apanel">
          <div class="apanel-h" style="padding-bottom:10px">
            <span style="width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:rgba(32,196,108,.18);color:#6FE0A4;flex:none">${icon('truck', '', 18)}</span>
            <div style="flex:1"><h3 style="font-size:16px">ডেলিভারি ম্যানেজমেন্ট</h3><p>ডকুমেন্ট আপলোড · ডাউনলোড পারমিশন · COD</p></div>
          </div>
          <div class="apanel-b" style="display:flex;flex-direction:column;gap:7px">
            ${delRow('upload', 'ডকুমেন্ট আপলোড (ফাইনাল ফাইল)', 'রেডি স্ট্যাটাসে ইউজার ডাউনলোড পাবে', true)}
            ${delRow('download', 'ডাউনলোড পারমিশন', 'শুধুমাত্র প্রস্তুত অর্ডারে অনুমোদিত', true)}
            ${delRow('printer', 'প্রিন্ট / ডেলিভারি কনফার্ম', 'প্রিন্ট শপ ও হোম ডেলিভারি ট্র্যাকিং', true)}
            <div class="dpanel-row" style="background:rgba(212,175,55,.1);border-color:rgba(212,175,55,.32)">
              <span style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(212,175,55,.22);color:#F6E7B6;flex:none">${icon('cash', '', 15)}</span>
              <div style="flex:1"><div style="font-size:13px;font-weight:700;color:#F6E7B6">আজকের COD কালেকশন</div><div style="font-size:11px;color:#C9B476">১৮টি অর্ডার · কালেকশন কনফার্ম বাকি ৩টি</div></div>
              <span style="font-family:var(--lat);font-size:17px;font-weight:800;color:#fff">৳৮,৪৫০</span>
            </div>
          </div>
        </div>

        <div class="apanel">
          <div class="apanel-h" style="padding-bottom:10px">
            <span style="width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:rgba(30,107,255,.2);color:#8CB7FF;flex:none">${icon('card', '', 18)}</span>
            <div style="flex:1"><h3 style="font-size:16px">পেমেন্ট মেথড কন্ট্রোল</h3><p>নাম্বার অ্যাড / এডিট / ডিলিট · অ্যাক্টিভ-ডিঅ্যাক্টিভ</p></div>
            <span class="pill" style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#CFE0FA">${icon('plus', '', 13)} নতুন মেথড</span>
          </div>
          <div class="apanel-b" style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:9px">
            ${pmTile('bK', 'বিকাশ (bKash)', '01712 345 678 · পার্সোনাল', '#E2136E', true)}
            ${pmTile('N', 'নগদ (Nagad)', '01812 991 100 · পার্সোনাল', '#F6921E', true)}
            ${pmTile('R', 'রকেট (Rocket)', '01612 445 590 · মার্চেন্ট', '#8C3494', false)}
            ${pmTile('BK', 'ব্যাংক ট্রান্সফার', 'DBBL · 1234 5678 9012', '#1E6BFF', true)}
          </div>
        </div>

        <div class="apanel">
          <div class="apanel-h" style="padding-bottom:10px">
            <span style="width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:rgba(212,175,55,.2);color:#F4E2A8;flex:none">${icon('wallet', '', 18)}</span>
            <div style="flex:1"><h3 style="font-size:16px">ওয়ালেট ও রিপোর্ট</h3><p>ডিপোজিট · উইথড্র · সেন্ড মানি লগ</p></div>
          </div>
          <div class="apanel-b" style="display:flex;flex-direction:column;gap:8px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="dpanel-row" style="padding:9px 11px"><div><div style="font-size:11px;color:#9FB3D4">ডিপোজিট অ্যাপ্রুভ</div><div style="font-family:var(--lat);font-size:18px;font-weight:700;color:#6FE0A4;margin-top:2px">৪২</div></div></div>
              <div class="dpanel-row" style="padding:9px 11px"><div><div style="font-size:11px;color:#9FB3D4">উইথড্র অ্যাপ্রুভ</div><div style="font-family:var(--lat);font-size:18px;font-weight:700;color:#FFD08A;margin-top:2px">১৮</div></div></div>
            </div>
            <div class="dpanel-row" style="padding:10px 12px">
              <div style="flex:1"><div style="font-size:11px;color:#9FB3D4">সেন্ড মানি লগ (আজ)</div><div style="font-family:var(--lat);font-size:18px;font-weight:700;color:#fff;margin-top:2px">১,২৪০ <span style="font-size:11px;color:#92BCFF">· ৳১,৮৬,৫০০</span></div></div>
              <svg width="118" height="44" viewBox="0 0 118 44" fill="none">
                <rect x="2" y="24" width="12" height="20" rx="4" fill="rgba(30,107,255,.45)"/>
                <rect x="19" y="16" width="12" height="28" rx="4" fill="rgba(30,107,255,.6)"/>
                <rect x="36" y="20" width="12" height="24" rx="4" fill="rgba(30,107,255,.5)"/>
                <rect x="53" y="10" width="12" height="34" rx="4" fill="none" stroke="rgba(212,175,55,.9)" stroke-width="1.4"/>
                <rect x="70" y="14" width="12" height="30" rx="4" fill="none" stroke="rgba(212,175,55,.9)" stroke-width="1.4"/>
                <rect x="87" y="6" width="12" height="38" rx="4" fill="rgba(30,107,255,.75)"/>
                <rect x="104" y="2" width="12" height="42" rx="4" fill="rgba(30,107,255,.95)"/>
              </svg>
            </div>
            <div style="margin-top:auto;display:flex;align-items:center;gap:8px;font-size:10.5px;color:#8FA5C8;padding:0 3px">
              ${icon('shield', '', 14)} <span>সব লেনদেন ডাবল-এন্ট্রি লেজারে লগভুক্ত</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;
