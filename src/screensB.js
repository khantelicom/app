import { icon, verified } from './icons.js';
import { appbar, svcRow, phone } from './ui.js';

/* ================================================ 06 · INSTANT DOWNLOAD / PRINT */
const instantScreen = `
${appbar({
  back: true,
  title: 'ইনস্ট্যান্ট ডেলিভারি',
  sub: 'NID ফটোকপি · অর্ডার #KT-20481',
  right: `<span class="pill pill-instant">${icon('bolt')} ইনস্ট্যান্ট</span>`,
})}
<div class="body" style="padding-top:0">
  <div style="margin-top:6px;display:flex;align-items:center;gap:9px;padding:6px 10px;border-radius:15px;background:#fff;border:1px solid #EAF0FA;box-shadow:var(--sh1)">
    <span class="tile sm t-blue">${icon('id')}</span>
    <div class="min-w-0 flex-1">
      <div style="font-size:12px;font-weight:700;line-height:1.25">NID ফটোকপি</div>
      <div style="font-size:9.5px;color:var(--muted)">ইনস্ট্যান্ট ডেলিভারি · A4 প্রিন্ট · ১ পৃষ্ঠা</div>
    </div>
    <span class="pill pill-rate">৳২০</span>
  </div>

  <!-- document preview card -->
  <div style="position:relative;height:216px;margin-top:9px;border-radius:20px;overflow:hidden;background:linear-gradient(150deg,#EAF2FF,#D9E7FB 56%,#C7DAF7);border:1px solid #D7E5FA;box-shadow:var(--sh1)">
    <span style="position:absolute;inset:0;background-image:radial-gradient(rgba(30,107,255,.16) 1px,transparent 1px);background-size:14px 14px"></span>
    <div style="position:absolute;left:50%;top:22px;transform:translateX(-50%) rotate(-1.8deg);width:124px;height:158px;border-radius:12px;background:#fff;box-shadow:0 22px 34px -16px rgba(10,25,49,.55);padding:9px 9px 8px;overflow:hidden">
      <div style="display:flex;align-items:center;gap:4px">
        <span style="width:13px;height:13px;border-radius:5px;background:linear-gradient(140deg,#4A8BFF,#1E6BFF)"></span>
        <span style="font-family:var(--lat);font-size:6.5px;font-weight:800;color:#0A1931;letter-spacing:.3px">NID PHOTOCOPY</span>
      </div>
      <div style="margin-top:6px;height:48px;border-radius:8px;background:linear-gradient(140deg,#EEF4FF,#D9E6FB);border:1px solid #DCE8FA;display:flex;align-items:flex-end;justify-content:center">
        <span style="width:22px;height:22px;border-radius:50%;background:#B7CCEC;margin-bottom:6px"></span>
      </div>
      <span style="display:block;height:5px;width:84%;border-radius:3px;background:#DCE6F5;margin-top:7px"></span>
      <span style="display:block;height:5px;width:64%;border-radius:3px;background:#E4ECF8;margin-top:5px"></span>
      <span style="display:block;height:5px;width:74%;border-radius:3px;background:#E4ECF8;margin-top:5px"></span>
      <span style="display:block;height:5px;width:46%;border-radius:3px;background:#E4ECF8;margin-top:5px"></span>
      <div style="position:absolute;right:8px;bottom:7px;font-family:var(--lat);font-size:6px;font-weight:700;color:#C3D0E4;letter-spacing:.4px">A4 · 1 PAGE</div>
    </div>
    <span class="pill pill-code" style="position:absolute;left:10px;top:10px;background:rgba(10,25,49,.78);color:#fff">প্রিভিউ</span>
    <span class="pill pill-green" style="position:absolute;right:10px;top:10px;background:rgba(255,255,255,.9)">${icon('checkC')} প্রস্তুত</span>
    <div style="position:absolute;left:9px;right:9px;bottom:9px;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:14px;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid #fff;box-shadow:0 10px 20px -14px rgba(10,25,49,.5)">
      <span class="tile sm t-navy" style="width:28px;height:28px;border-radius:9px">${icon('file', '', 15)}</span>
      <div class="min-w-0 flex-1">
        <div style="font-family:var(--lat);font-size:10.5px;font-weight:700;color:#0A1931">nid-fotokopi-rafiq.pdf</div>
        <div style="font-size:9px;color:var(--muted)">A4 · ১ পৃষ্ঠা · 420 KB · PDF</div>
      </div>
      <span class="pill pill-navy pill-code">PDF</span>
    </div>
  </div>

  <div style="display:flex;gap:8px;margin-top:10px">
    <div class="btn btn-navy" style="flex:1;height:44px;font-size:13px">${icon('download')} ডাউনলোড করুন</div>
    <div class="btn btn-ghost" style="flex:1;height:44px;font-size:13px;border-color:#E6D6A4;color:#7A5F16;background:linear-gradient(150deg,#FFFBF0,#FDF3D9)">${icon('printer')} প্রিন্ট করুন</div>
  </div>

  <!-- price summary -->
  <div class="card" style="margin-top:10px;padding:11px 13px">
    <div class="kv"><span>সার্ভিস মূল্য (NID ফটোকপি)</span><b class="num">৳২০.০০</b></div>
    <div class="kv" style="margin-top:6px"><span>প্রসেসিং ফি</span><b class="num" style="color:#0B7F45">৳০.০০</b></div>
    <div class="kv" style="margin-top:6px"><span>ডেলিভারি চার্জ</span><b class="num" style="color:#0B7F45">৳০.০০</b></div>
    <div class="hr" style="margin:9px 0"></div>
    <div class="kv" style="font-size:13px"><b>মোট প্রদেয়</b><b class="num" style="font-size:19px;color:#1247C2">৳২০.০০</b></div>
  </div>

  <div style="font-size:10.5px;font-weight:600;color:#5E6E88;margin:10px 0 5px">পেমেন্ট অপশন নির্বাচন করুন</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px">
    <div class="opt on" style="padding:8px 8px;flex-direction:column;align-items:flex-start;gap:3px">
      <span class="row" style="gap:5px">${icon('wallet')}<span class="tt">ওয়ালেট</span></span>
      <span class="st">ব্যালেন্স ৳১২,৫০০</span>
    </div>
    <div class="opt" style="padding:8px 8px;flex-direction:column;align-items:flex-start;gap:3px">
      <span class="row" style="gap:5px">${icon('send')}<span class="tt">সেন্ড মানি</span></span>
      <span class="st">bKash / Nagad</span>
    </div>
    <div class="opt" style="padding:8px 8px;flex-direction:column;align-items:flex-start;gap:3px">
      <span class="row" style="gap:5px">${icon('cash')}<span class="tt">COD</span></span>
      <span class="st">ক্যাশ অন ডেলিভারি</span>
    </div>
  </div>
  <div style="margin-top:7px;display:flex;align-items:center;gap:6px;font-size:9.5px;color:#7A89A2;padding:0 2px">
    ${icon('shield', '', 13)} <span>ব্যালেন্স অপর্যাপ্ত হলে <b style="color:#0A1931">ক্যাশ অন ডেলিভারি (COD)</b> বেছে নিন — ডেলিভারির সময় পেমেন্ট।</span>
  </div>

  <div class="btn btn-primary" style="height:44px;margin-top:10px">${icon('checkC')} অর্ডার নিশ্চিত করুন</div>
</div>`;

/* ================================================ 07 · ORDER TRACKING */
const tl = (state, title, desc, ic) => `
<div class="tl-item ${state}">
  <span class="tl-dot">${state === 'pending' ? `<span style="width:7px;height:7px;border-radius:50%;background:#C3CFE2"></span>` : icon(ic)}</span>
  <h5>${title}</h5>
  <p>${desc}</p>
</div>`;

const trackingScreen = `
${appbar({
  back: true,
  title: 'অর্ডার ট্র্যাকিং',
  sub: 'অর্ডার #KT-20481 · এনআইডি সংশোধন',
  right: `<span class="pill" style="background:#FFF3E0;color:#B26A00;border:1px solid #FFE0B2">${icon('cash')} COD</span>`,
})}
<div class="body" style="padding-top:0">
  <div class="card" style="margin-top:6px;padding:10px 12px;display:flex;align-items:center;gap:10px">
    <span class="tile md t-purple">${icon('edit')}</span>
    <div class="min-w-0 flex-1">
      <div style="font-size:12.5px;font-weight:700">এনআইডি সংশোধন</div>
      <div style="font-size:9.5px;color:var(--muted);margin-top:1px">আবেদনকারী: রফিক হোসেন · জমা: ২৪ ডিসেম্বর, ১০:১৫ AM</div>
      <div style="display:flex;gap:5px;margin-top:6px">
        <span class="pill pill-amber">${icon('clock')} প্রসেসিং</span>
        <span class="pill pill-navy">হোম ডেলিভারি</span>
        <span class="pill pill-amber">${icon('cash')} ক্যাশ অন ডেলিভারি</span>
      </div>
    </div>
    <div style="text-align:right;flex:none">
      <div class="num" style="font-size:16px;font-weight:700;color:#1247C2">৳১৫০</div>
      <div style="font-size:8.5px;color:var(--muted)">মোট</div>
    </div>
  </div>

  <div class="section-h" style="margin:11px 0 8px"><h3>অর্ডার স্ট্যাটাস</h3><a>হেল্প ${icon('chevR')}</a></div>

  <div class="card" style="padding:12px 12px 6px">
    <div class="tl">
      ${tl('done', 'জমা হয়েছে', '১০:১৫ AM · আবেদন ও ডকুমেন্ট গৃহীত', 'check')}
      ${tl('done', 'যাচাই চলছে', '১০:৪২ AM · ডকুমেন্ট যাচাই সম্পন্ন', 'check')}
      ${tl('now', 'প্রসেসিং', '১১:২০ AM · অ্যাডমিন প্রসেস করছেন', 'rotate')}
      ${tl('pending', 'প্রস্তুত', 'অপেক্ষমাণ · স্ট্যাটাস Ready হলে ডাউনলোড/প্রিন্ট চালু হবে', '')}
      ${tl('pending', 'ডেলিভারি সম্পন্ন', 'হোম ডেলিভারি · COD কালেকশন ৳১৫০', '')}
    </div>
  </div>

  <div style="margin-top:9px;border-radius:16px;padding:9px 11px;display:flex;gap:8px;background:linear-gradient(120deg,#FFF9EA,#FDF0D2);border:1px solid #F0DDA8">
    <span class="tile sm t-gold" style="width:28px;height:28px;border-radius:9px">${icon('headset', '', 15)}</span>
    <div>
      <div style="font-size:10.5px;font-weight:700;color:#7A5F16">অ্যাডমিন নোট</div>
      <div style="font-size:9.5px;color:#7A5F16;line-height:1.45;margin-top:2px">আপনার আপলোড করা NID কপি যাচাই করা হয়েছে। সংশোধনের জন্য জন্ম নিবন্ধন সনদ অতিরিক্ত প্রয়োজন হতে পারে।</div>
      <div style="font-family:var(--lat);font-size:8.5px;color:#A47E1B;margin-top:3px">আপডেট · ১১:২০ AM</div>
    </div>
  </div>

  <div style="display:flex;gap:8px;margin-top:10px">
    <div class="btn btn-disabled" style="flex:1;height:42px;font-size:12.5px">${icon('download')} ডাউনলোড</div>
    <div class="btn btn-disabled" style="flex:1;height:42px;font-size:12.5px">${icon('printer')} প্রিন্ট</div>
  </div>
  <div style="text-align:center;font-size:9px;color:#8394AD;margin-top:6px">স্ট্যাটাস <b>প্রস্তুত (Ready)</b> হলে ডাউনলোড ও প্রিন্ট বাটন চালু হবে</div>
</div>`;

/* ================================================ 08 · WALLET */
const tx = (ic, tone, title, sub, amount, amountColor, tag) => `
<div style="display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:15px;background:#fff;border:1px solid #EEF3FB;box-shadow:0 1px 2px rgba(10,25,49,.04)">
  <span class="tile sm ${tone}">${icon(ic)}</span>
  <div class="min-w-0 flex-1">
    <div style="font-size:11.5px;font-weight:700;line-height:1.25">${title}</div>
    <div style="font-size:9px;color:var(--muted);line-height:1.3">${sub}</div>
  </div>
  <div style="text-align:right;flex:none">
    <div class="num" style="font-size:12.5px;font-weight:700;color:${amountColor}">${amount}</div>
    <div style="font-size:8px;color:var(--muted)">${tag}</div>
  </div>
</div>`;

const walletScreen = `
${appbar({
  title: 'ওয়ালেট',
  right: `<span class="roundbtn">${icon('report')}</span><span class="roundbtn">${icon('gear')}</span>`,
})}
<div class="body" style="padding-top:2px">
  <!-- glass balance card -->
  <div style="position:relative;border-radius:24px;padding:15px 16px 14px;overflow:hidden;background:linear-gradient(140deg,#123C86 0%,#0F2547 42%,#0A1931 100%);box-shadow:0 26px 46px -22px rgba(10,25,49,.95),inset 0 1px 0 rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.1)">
    <span style="position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 40% 40%,rgba(30,107,255,.62),transparent 68%)"></span>
    <span style="position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 50% 40%,rgba(212,175,55,.34),transparent 70%)"></span>
    <span style="position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,0) 34%,rgba(255,255,255,0) 66%,rgba(255,255,255,.08) 100%)"></span>
    <div style="position:relative;display:flex;align-items:flex-start;justify-content:space-between">
      <div>
        <div style="font-size:10.5px;color:#A8BEE2;font-weight:500">মোট ব্যালেন্স</div>
        <div class="balance-amt" style="color:#fff;margin-top:5px">৳১২,৫০০<small style="font-size:15px;color:#B9C8E0;font-weight:600"> .০০</small></div>
      </div>
      <span class="pill pill-gold" style="font-size:9px;padding:4px 9px">${icon('star')} প্রিমিয়াম অ্যাকাউন্ট</span>
    </div>
    <div style="position:relative;display:flex;align-items:center;gap:9px;margin-top:12px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(10px)">
      <span style="width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:rgba(212,175,55,.2);color:#F1DC9C">${icon('wallet', '', 15)}</span>
      <div>
        <div style="font-size:9px;color:#A8BEE2">উত্তোলনযোগ্য ব্যালেন্স</div>
        <div class="num" style="font-size:14px;font-weight:700;color:#F6E7B6">৳১০,০০০.০০</div>
      </div>
      <span class="pill pill-white" style="margin-left:auto">${icon('checkC')} ভেরিফাইড</span>
    </div>
    <div style="position:relative;display:flex;gap:9px;margin-top:12px">
      <div class="btn btn-gold" style="flex:1;height:42px;font-size:13px">${icon('deposit')} ডিপোজিট</div>
      <div class="btn" style="flex:1;height:42px;font-size:13px;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(10px)">${icon('arrowR')} উইথড্র</div>
    </div>
  </div>

  <!-- quick stats -->
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">
    <div class="card" style="padding:9px 9px 8px;text-align:center">
      <span class="tile sm t-green" style="margin:0 auto">${icon('report')}</span>
      <div class="num" style="font-size:13.5px;font-weight:700;margin-top:6px">৳১,২৫০</div>
      <div style="font-size:9px;color:var(--muted);line-height:1.3;margin-top:1px">আজকের আয়</div>
    </div>
    <div class="card" style="padding:9px 9px 8px;text-align:center">
      <span class="tile sm t-blue" style="margin:0 auto">${icon('deposit')}</span>
      <div class="num" style="font-size:13.5px;font-weight:700;margin-top:6px">৳২৫,০০০</div>
      <div style="font-size:9px;color:var(--muted);line-height:1.3;margin-top:1px">মোট ডিপোজিট</div>
    </div>
    <div class="card" style="padding:9px 9px 8px;text-align:center">
      <span class="tile sm t-red" style="margin:0 auto">${icon('cash')}</span>
      <div class="num" style="font-size:13.5px;font-weight:700;margin-top:6px">৳১২,৫০০</div>
      <div style="font-size:9px;color:var(--muted);line-height:1.3;margin-top:1px">মোট উত্তোলন</div>
    </div>
  </div>

  <div class="section-h" style="margin:11px 0 7px"><h3>সাম্প্রতিক লেনদেন</h3><a>সব দেখুন ${icon('chevR')}</a></div>
  <div style="display:flex;flex-direction:column;gap:5px">
    ${tx('deposit', 't-green', 'ডিপোজিট · বিকাশ', 'আজ, ১০:২২ AM · TrxID 9F7X2K1', '+৳১,০০০.০০', '#0B7F45', 'সফল')}
    ${tx('id', 't-red', 'NID ফটোকপি অর্ডার', 'আজ, ০৯:৫৪ AM · অর্ডার #KT-20481', '-৳২০.০০', '#D93A4A', 'পেন্ডিং ডেলিভারি')}
    ${tx('send', 't-blue', 'সেন্ড মানি · নগদ', 'আজ, ০৮:৪০ AM · 01812 554 221', '+৳৫০০.০০', '#0B7F45', 'সফল')}
    ${tx('cash', 't-red', 'উইথড্র · বিকাশ', 'গতকাল, ৭:১৫ PM · 01712 345 678', '-৳২,০০০.০০', '#D93A4A', 'অ্যাপ্রুভড')}
    ${tx('shop', 't-gold', 'মার্চেন্ট কমিশন', 'গতকাল, ৬:০২ PM · অর্ডার #KT-20477', '+৳১৪০.০০', '#0B7F45', 'সফল')}
  </div>
</div>`;

/* ================================================ 09 · DEPOSIT */
const pm = (name, en, color, on) => `
<div style="position:relative;border-radius:16px;padding:8px 6px 7px;display:flex;flex-direction:column;align-items:center;gap:5px;background:${on ? 'linear-gradient(160deg,#F2F7FF,#E7F0FF)' : '#fff'};border:1.5px solid ${on ? '#1E6BFF' : '#E7EDF7'};box-shadow:${on ? '0 12px 22px -14px rgba(30,107,255,.9)' : '0 1px 2px rgba(10,25,49,.04)'};overflow:hidden">
  ${on ? `<span style="position:absolute;right:0;top:0;font-size:7px;font-weight:700;color:#fff;background:linear-gradient(135deg,#4A8BFF,#1E6BFF);padding:2px 7px;border-radius:0 0 0 9px">SELECTED</span>` : ''}
  <span style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-family:var(--lat);font-weight:800;font-size:13px;color:#fff;background:${color};box-shadow:0 8px 16px -10px ${color}">${en}</span>
  <span style="font-size:9.5px;font-weight:700;color:${on ? '#1247C2' : '#38475F'};line-height:1.2">${name}</span>
</div>`;

const depositScreen = `
${appbar({
  back: true,
  title: 'ডিপোজিট',
  sub: 'ওয়ালেট ব্যালেন্স রিচার্জ · Send Money',
  right: `<span class="roundbtn">${icon('clock')}</span>`,
})}
<div class="body" style="padding-top:0">
  <!-- gold offer banner -->
  <div style="position:relative;margin-top:6px;border-radius:20px;padding:11px 13px;overflow:hidden;background:linear-gradient(120deg,#FDF1CE 0%,#F3DC9A 44%,#D4AF37 100%);box-shadow:0 18px 32px -18px rgba(212,175,55,.95),inset 0 1px 0 rgba(255,255,255,.7)">
    <span style="position:absolute;right:-24px;top:-30px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle at 40% 40%,rgba(255,255,255,.65),transparent 70%)"></span>
    <div style="position:relative;display:flex;align-items:center;gap:10px">
      <span class="tile sm" style="background:rgba(10,25,49,.86);color:#F6E7B6;box-shadow:0 10px 18px -10px rgba(0,0,0,.7)">${icon('star')}</span>
      <div>
        <div style="font-size:15px;font-weight:700;color:#2E2202;line-height:1.2">প্রতিদিন ৫% পর্যন্ত বোনাস!</div>
        <div style="font-size:9.5px;color:#6A5410;font-weight:600;margin-top:2px">নির্বাচিত পেমেন্ট মেথডে ডিপোজিট করুন · বোনাস সাথে সাথে যোগ হবে</div>
      </div>
    </div>
  </div>

  <div class="section-h" style="margin:11px 0 6px"><h3>পেমেন্ট মেথড</h3><a>${icon('shield')} অ্যাডমিন কন্ট্রোলড</a></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px">
    ${pm('বিকাশ', 'bK', '#E2136E', true)}
    ${pm('নগদ', 'N', '#F6921E', false)}
    ${pm('রকেট', 'R', '#8C3494', false)}
    ${pm('ব্যাংক', 'BK', '#0F2547', false)}
  </div>

  <div style="margin-top:10px;display:grid;grid-template-columns:repeat(2,1fr);gap:8px">
    <div>
      <label class="lbl">টাকার পরিমাণ (৳) <span style="color:#D93A4A">*</span></label>
      <div class="field" style="background:#fff;border-color:#CFE0FA">${icon('cash')}<span class="val num" style="font-size:14px">৫০০</span><span class="trail">${icon('checkC')}</span></div>
    </div>
    <div>
      <label class="lbl">প্রচার কোড / প্রোমো কোড <em>(ঐচ্ছিক)</em></label>
      <div class="field">${icon('tag')}<span class="val num">KHAN5</span></div>
    </div>
    <div class="col-span-2">
      <div class="col-span-2"></div>
    </div>
  </div>
  <div style="display:flex;gap:6px;margin-top:7px">
    <span class="chip on" style="flex:1;text-align:center">৳৫০০</span>
    <span class="chip" style="flex:1;text-align:center">৳১,০০০</span>
    <span class="chip" style="flex:1;text-align:center">৳২,০০০</span>
    <span class="chip" style="flex:1;text-align:center">৳৫,০০০</span>
  </div>

  <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:9px">
    <div>
      <label class="lbl">সেন্ডার নম্বর <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('mobile')}<span class="val num">01712 345 678</span></div>
    </div>
    <div>
      <label class="lbl">TrxID <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('receipt')}<span class="val num">9F7X2K1QP</span></div>
    </div>
  </div>

  <div class="card" style="margin-top:10px;padding:10px 12px;background:linear-gradient(150deg,#FFFFFF,#F6FAFF)">
    <div class="kv"><span>ডিপোজিট</span><b class="num">৳৫০০.০০</b></div>
    <div class="kv" style="margin-top:6px"><span>বোনাস (৫%)</span><b class="num" style="color:#0B7F45">+৳২৫.০০</b></div>
    <div class="hr" style="margin:8px 0"></div>
    <div class="kv"><b style="font-size:12.5px">মোট যোগ হবে</b><b class="num" style="font-size:19px;color:#8A6A12">৳৫২৫.০০</b></div>
  </div>

  <div class="btn btn-primary" style="height:44px;margin-top:10px">${icon('shield')} ডিপোজিট নিশ্চিত করুন</div>
  <div style="margin-top:8px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:9.5px;color:#0B7F45;font-weight:600">
    ${icon('lock', '', 13)} ১০০% নিরাপদ ও এনক্রিপ্টেড · SSL সুরক্ষিত লেনদেন
  </div>
</div>`;

/* ================================================ 10 · MERCHANT / PROFILE */
const orderRow = (ic, tone, title, id, status, statusCls, right) => `
<div style="display:flex;align-items:center;gap:9px;padding:6px 9px;border-radius:14px;background:#fff;border:1px solid #EEF3FB">
  <span class="tile sm ${tone}" style="width:30px;height:30px;border-radius:10px">${icon(ic)}</span>
  <div class="min-w-0 flex-1">
    <div style="font-size:11px;font-weight:700;line-height:1.25">${title}</div>
    <div style="font-size:8.5px;color:var(--muted);line-height:1.3;font-family:var(--lat)">${id}</div>
  </div>
  <span class="pill ${statusCls}">${status}</span>
  <span class="num" style="font-size:11px;font-weight:700;color:#0A1931">${right}</span>
</div>`;

const setRow = (ic, tone, title) => `
<div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:14px;background:#fff;border:1px solid #EEF3FB">
  <span class="tile sm ${tone}" style="width:28px;height:28px;border-radius:9px">${icon(ic, '', 15)}</span>
  <span style="font-size:11.5px;font-weight:600;flex:1">${title}</span>
  <span style="color:#9AA9C0;display:grid;place-items:center">${icon('chevR', '', 15)}</span>
</div>`;

const profileScreen = `
${appbar({
  title: 'প্রোফাইল',
  right: `<span class="roundbtn">${icon('gear')}</span><span class="roundbtn">${icon('logout')}</span>`,
})}
<div class="body" style="padding-top:2px">
  <!-- shop profile card -->
  <div style="border-radius:22px;padding:12px 13px;background:linear-gradient(140deg,#123C86 0%,#0F2547 46%,#0A1931 100%);box-shadow:0 24px 42px -22px rgba(10,25,49,.95),inset 0 1px 0 rgba(255,255,255,.2);position:relative;overflow:hidden">
    <span style="position:absolute;right:-40px;top:-46px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 40% 40%,rgba(30,107,255,.55),transparent 68%)"></span>
    <div style="position:relative;display:flex;align-items:center;gap:10px">
      <span style="width:50px;height:50px;border-radius:16px;overflow:hidden;background:#fff;border:2px solid rgba(255,255,255,.6);flex:none">
        <img src="/logo.jpeg" alt="রফিক টেলিকম স্টোর" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block">
      </span>
      <div class="min-w-0 flex-1">
        <div style="display:flex;align-items:center;gap:5px;font-size:14.5px;font-weight:700;color:#fff;line-height:1.2">রফিক টেলিকম স্টোর ${verified('')}</div>
        <div style="font-size:9.5px;color:#A8BEE2;margin-top:3px">মার্চেন্ট আইডি <span class="num" style="color:#F6E7B6;font-weight:700">KT-M-1042</span></div>
        <div style="display:flex;gap:5px;margin-top:6px">
          <span class="pill pill-white">${icon('shop')} দোকানদার (Merchant)</span>
          <span class="pill" style="background:rgba(32,196,108,.22);color:#8CF0B7;border:1px solid rgba(32,196,108,.45)">COD চালু</span>
        </div>
      </div>
    </div>
    <div style="position:relative;display:flex;align-items:center;gap:9px;margin-top:11px;padding:9px 11px;border-radius:16px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(10px)">
      <div>
        <div style="font-size:9px;color:#A8BEE2">ওয়ালেট ব্যালেন্স</div>
        <div class="num" style="font-size:18px;font-weight:700;color:#fff;line-height:1.2">৳১২,৫০০.০০</div>
      </div>
      <span style="margin-left:auto" class="pill pill-gold">${icon('star')} প্রিমিয়াম</span>
    </div>
  </div>

  <!-- quick actions -->
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:9px">
    <div style="border-radius:16px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;background:linear-gradient(150deg,#F2F7FF,#E4EEFF);border:1px solid #D5E5FD">
      <span class="tile sm t-solid" style="width:30px;height:30px;border-radius:10px">${icon('send', '', 15)}</span>
      <span style="font-size:9.5px;font-weight:700;color:#1247C2">সেন্ড মানি</span>
    </div>
    <div style="border-radius:16px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border:1px solid #E9EFF9">
      <span class="tile sm t-gold" style="width:30px;height:30px;border-radius:10px">${icon('download', '', 15)}</span>
      <span style="font-size:9.5px;font-weight:700;color:#38475F">ডাউনলোড হিস্ট্রি</span>
    </div>
    <div style="border-radius:16px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border:1px solid #E9EFF9">
      <span class="tile sm t-navy" style="width:30px;height:30px;border-radius:10px">${icon('printer', '', 15)}</span>
      <span style="font-size:9.5px;font-weight:700;color:#38475F">প্রিন্ট হিস্ট্রি</span>
    </div>
  </div>

  <div class="section-h" style="margin:10px 0 6px"><h3>অর্ডার হিস্ট্রি</h3><a>সব দেখুন ${icon('chevR')}</a></div>
  <div style="display:flex;flex-direction:column;gap:5px">
    ${orderRow('edit', 't-purple', 'এনআইডি সংশোধন', '#KT-20481', 'প্রসেসিং', 'pill-amber', '৳১৫০')}
    ${orderRow('id', 't-blue', 'NID ফটোকপি · প্রিন্ট', '#KT-20474', 'ডেলিভারি সম্পন্ন', 'pill-green', '৳২০')}
    ${orderRow('receipt', 't-teal', 'জিরো রিটার্ন দাখিল', '#KT-20466', 'প্রস্তুত', 'pill-blue', '৳৩০০')}
  </div>

  <div class="section-h" style="margin:10px 0 6px"><h3>অ্যাকাউন্ট সেটিংস</h3></div>
  <div style="display:flex;flex-direction:column;gap:5px">
    ${setRow('user', 't-blue', 'প্রোফাইল এডিট করুন')}
    ${setRow('lock', 't-navy', 'পাসওয়ার্ড পরিবর্তন')}
    ${setRow('bell', 't-orange', 'নোটিফিকেশন ও অ্যালার্ট')}
    ${setRow('headset', 't-green', 'সাপোর্ট ও হেল্প সেন্টার')}
  </div>
  <div class="btn btn-xs" style="margin-top:9px;height:38px;border-radius:13px;color:#C4303F;background:#FFF1F2;border:1px solid #FFD5DA;font-size:12px">${icon('logout')} লগআউট করুন</div>
</div>`;

export const screensB = [
  phone({ no: '০৬', nm: 'ইনস্ট্যান্ট ডাউনলোড / প্রিন্ট', en: 'Instant Download · Print', inner: instantScreen, active: 'services' }),
  phone({ no: '০৭', nm: 'অর্ডার ট্র্যাকিং / স্ট্যাটাস', en: 'Order Tracking Timeline', inner: trackingScreen, active: 'profile' }),
  phone({ no: '০৮', nm: 'ওয়ালেট', en: 'Wallet · Balance & Ledger', inner: walletScreen, active: 'wallet' }),
  phone({ no: '০৯', nm: 'ডিপোজিট', en: 'Deposit · Send Money Bonus', inner: depositScreen, active: 'deposit' }),
  phone({ no: '১০', nm: 'মার্চেন্ট / প্রোফাইল', en: 'Merchant Profile · History', inner: profileScreen, active: 'profile' }),
];
