import { icon, verified } from './icons.js';
import { appbar, svcRow, brandLock, phone } from './ui.js';

/* ============================================================ 01 · LOGIN */
const loginScreen = `
<div class="scr-bgfx" style="background:
  radial-gradient(420px 300px at 86% -6%, rgba(30,107,255,.55), transparent 64%),
  radial-gradient(320px 260px at 2% 10%, rgba(212,175,55,.26), transparent 62%),
  linear-gradient(180deg,#0C1F3E 0%,#0A1931 40%,#0E2549 58%,#EEF3FB 58.4%,#EEF3FB 100%)"></div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;position:relative;z-index:2">
  <!-- hero -->
  <div style="padding:16px 24px 0;display:flex;flex-direction:column;align-items:center;text-align:center">
    <div style="width:86px;height:86px;border-radius:28px;overflow:hidden;background:#fff;border:2px solid rgba(255,255,255,.6);box-shadow:0 26px 44px -20px rgba(0,0,0,.9),0 0 0 8px rgba(255,255,255,.07)">
      <img src="/logo.jpeg" alt="খান টেলিকম" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block">
    </div>
    <div style="display:flex;align-items:center;gap:6px;margin-top:13px">
      <span style="font-size:29px;font-weight:700;color:#fff;line-height:1.1">খান টেলিকম</span>
      ${verified('')}
    </div>
    <div style="margin-top:8px;display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:999px;background:linear-gradient(135deg,rgba(212,175,55,.26),rgba(212,175,55,.08));border:1px solid rgba(212,175,55,.5);color:#F6E7B6;font-size:11.5px;font-weight:600;letter-spacing:.2px">
      ${icon('star', '', 12)} <span style="letter-spacing:.6px">Premium Digital Service</span>
    </div>
    <p style="margin:11px 0 0;font-size:11.5px;color:#9FB6D8;line-height:1.5">বাংলাদেশের বিশ্বস্ত ডিজিটাল সার্ভিস ও গ্যাজেট প্ল্যাটফর্ম<br><span style="font-family:var(--lat);font-size:11px;letter-spacing:.5px;color:#7E97BC">ISSUE · VERIFY · DELIVER — ALL IN ONE APP</span></p>
  </div>

  <!-- login sheet -->
  <div style="margin-top:18px;flex:1;background:linear-gradient(180deg,#FBFCFF, #EEF3FB);border-radius:32px 32px 0 0;box-shadow:0 -14px 40px -18px rgba(0,0,0,.55);padding:16px 20px 0;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:center;gap:5px;margin-bottom:12px">
      <span style="width:22px;height:4px;border-radius:4px;background:#1E6BFF"></span>
      <span style="width:8px;height:4px;border-radius:4px;background:#D6E0EF"></span>
      <span style="width:8px;height:4px;border-radius:4px;background:#D6E0EF"></span>
    </div>
    <div style="font-size:15px;font-weight:700">লগইন করুন</div>
    <div style="font-size:10.5px;color:var(--muted);margin-top:2px">আপনার অ্যাকাউন্টে প্রবেশ করে সার্ভিস নিন</div>

    <div class="seg grid-cols-2" style="margin-top:11px">
      <div>${icon('user')} ইউজার</div>
      <div class="on">${icon('shop')} দোকানদার (Merchant)</div>
    </div>

    <div style="margin-top:12px">
      <label class="lbl">মোবাইল / ইউজারনেম</label>
      <div class="field">${icon('mobile')}<span class="val num">01712 345 678</span></div>
    </div>
    <div style="margin-top:9px">
      <label class="lbl">পাসওয়ার্ড</label>
      <div class="field">${icon('lock')}<span class="val" style="letter-spacing:3px">••••••••</span><span class="trail">${icon('eye')}</span></div>
    </div>
    <div style="display:flex;justify-content:flex-end;margin-top:8px">
      <span style="font-size:10.5px;font-weight:600;color:var(--blue)">পাসওয়ার্ড ভুলে গেছেন?</span>
    </div>

    <div class="btn btn-primary" style="margin-top:10px">${icon('shield')} লগইন করুন</div>

    <div style="display:flex;align-items:center;gap:10px;margin:13px 0 11px">
      <span class="hr" style="flex:1"></span>
      <span style="font-size:10px;color:var(--muted);font-weight:600">অথবা</span>
      <span class="hr" style="flex:1"></span>
    </div>
    <div class="btn btn-ghost" style="height:44px;font-size:13px;border-color:#CFE0FA;color:#1247C2">${icon('user')} নতুন অ্যাকাউন্ট তৈরি করুন (সাইন আপ)</div>
  </div>
</div>`;

/* ============================================================ 02 · SIGN UP */
const signupScreen = `
${appbar({
  back: true,
  title: 'নতুন অ্যাকাউন্ট',
  sub: 'রেজিস্ট্রেশন করুন — ধাপ ১/২',
  right: `<span class="pill pill-blue">${icon('bolt')} ইনস্ট্যান্ট ভেরিফিকেশন</span>`,
})}
<div class="body" style="padding-top:2px">
  <div style="font-size:10.5px;font-weight:600;color:#5E6E88;margin-bottom:5px">অ্যাকাউন্টের ধরন নির্বাচন করুন</div>
  <div class="grid grid-cols-2 gap-[8px]">
    <div class="opt"><span class="tile sm t-blue">${icon('user')}</span>
      <span><span class="tt" style="display:block">সাধারণ ইউজার</span><span class="st">সার্ভিস ওর্ডার</span></span>
      <span class="radio"></span>
    </div>
    <div class="opt on"><span class="tile sm t-gold">${icon('shop')}</span>
      <span><span class="tt" style="display:block">দোকানদার</span><span class="st">Merchant · কমিশন</span></span>
      <span class="radio"></span>
    </div>
  </div>

  <div class="grid grid-cols-2 gap-x-[8px] gap-y-[9px]" style="margin-top:11px">
    <div><label class="lbl">নাম <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('user')}<span class="val">রফিক হোসেন</span></div></div>
    <div><label class="lbl">মোবাইল নম্বর <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('mobile')}<span class="val num">01712 345 678</span></div></div>

    <div class="col-span-2"><label class="lbl">ইমেইল <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('send')}<span class="val">rafiq.telecom@gmail.com</span></div></div>

    <div><label class="lbl">দোকানের নাম <em>(ঐচ্ছিক)</em></label>
      <div class="field">${icon('shop')}<span class="val">রফিক টেলিকম স্টোর</span></div></div>
    <div><label class="lbl">রেফারেল কোড <em>(ঐচ্ছিক)</em></label>
      <div class="field">${icon('tag')}<span class="ph num">KT-7841</span></div></div>

    <div class="col-span-2"><label class="lbl">ঠিকানা <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('pin')}<span class="val">বাজার রোড, কিশোরগঞ্জ সদর, ঢাকা</span></div></div>

    <div><label class="lbl">পাসওয়ার্ড <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('lock')}<span class="val" style="letter-spacing:3px">••••••••</span></div></div>
    <div><label class="lbl">কনফার্ম পাসওয়ার্ড <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('lock')}<span class="val" style="letter-spacing:3px">••••••••</span><span class="trail">${icon('checkC')}</span></div></div>
  </div>

  <div style="display:flex;align-items:flex-start;gap:8px;margin-top:11px">
    <span style="width:16px;height:16px;border-radius:5px;background:linear-gradient(150deg,#4A8BFF,#1E6BFF);display:grid;place-items:center;color:#fff;flex:none;margin-top:1px">${icon('check', '', 11)}</span>
    <span style="font-size:10px;color:#5E6E88;line-height:1.5">আমি <b style="color:var(--blue)">শর্তাবলী</b> ও <b style="color:var(--blue)">প্রাইভেসি পলিসি</b> পড়েছি এবং সম্মত আছি। প্রদত্ত তথ্য যাচাই সাপেক্ষে।</span>
  </div>

  <div class="btn btn-primary" style="margin-top:11px">${icon('checkC')} রেজিস্ট্রেশন করুন</div>
  <div style="text-align:center;margin-top:10px;font-size:10.5px;color:var(--muted)">আগে থেকেই অ্যাকাউন্ট আছে? <b style="color:var(--blue)">লগইন করুন</b></div>
</div>`;

/* ============================================================ 03 · HOME */
const quickItem = (ic, tone, name) => `
<div style="display:flex;flex-direction:column;align-items:center;gap:5px">
  <span class="tile ${tone}" style="width:46px;height:46px;border-radius:15px">${icon(ic)}</span>
  <span style="font-size:9.5px;font-weight:600;color:#38475F;text-align:center;line-height:1.2">${name}</span>
</div>`;

const homeScreen = `
<div style="height:52px;flex:none;display:flex;align-items:center;gap:8px;padding:0 13px;position:relative;z-index:12;background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.74));backdrop-filter:blur(18px);border-bottom:1px solid #EAF0FA">
  ${brandLock(30)}
  <div style="display:flex;align-items:center;gap:4px;font-size:14.5px;font-weight:700;line-height:1">খান টেলিকম ${verified('')}</div>
  <div style="margin-left:auto;display:flex;align-items:center;gap:6px">
    <span class="roundbtn" style="width:33px;height:33px;border-radius:12px">${icon('search')}</span>
    <span class="roundbtn" style="width:33px;height:33px;border-radius:12px">${icon('headset')}</span>
    <span class="roundbtn dot-badge" style="width:33px;height:33px;border-radius:12px">${icon('bell')}</span>
    <span class="roundbtn" style="width:33px;height:33px;border-radius:12px">${icon('menu')}</span>
  </div>
</div>
<div class="body" style="padding-top:10px">
  <div style="display:flex;align-items:center;justify-content:space-between">
    <div>
      <div style="font-size:10.5px;color:var(--muted)">স্বাগতম, শুভ সকাল</div>
      <div style="font-size:14px;font-weight:700;line-height:1.25">রফিক হোসেন <span style="font-weight:500;font-size:10px;color:#0B7F45">● অনলাইন</span></div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;padding:6px 10px 6px 8px;border-radius:14px;background:linear-gradient(150deg,#0F2547,#0A1931);border:1px solid rgba(212,175,55,.4);box-shadow:0 12px 22px -14px rgba(10,25,49,.9)">
      <span style="width:24px;height:24px;border-radius:9px;display:grid;place-items:center;background:rgba(212,175,55,.2);color:#F1DC9C">${icon('wallet', '', 14)}</span>
      <span style="font-family:var(--lat);font-size:12.5px;font-weight:700;color:#F6E7B6">৳১২,৫০০<small style="font-size:9px;color:#B9C8E0;font-weight:600"> .০০</small></span>
    </div>
  </div>

  <!-- hero promo carousel -->
  <div style="margin-top:11px;border-radius:22px;overflow:hidden;position:relative;height:124px;background:linear-gradient(120deg,#0A1931 0%,#123C86 46%,#1E6BFF 100%);box-shadow:0 22px 38px -20px rgba(10,25,49,.9),inset 0 1px 0 rgba(255,255,255,.22)">
    <span style="position:absolute;right:-26px;top:-30px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(212,175,55,.5),rgba(212,175,55,0) 68%)"></span>
    <span style="position:absolute;right:16px;bottom:-22px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle at 40% 30%,rgba(255,255,255,.28),rgba(255,255,255,0) 70%)"></span>
    <div style="position:relative;padding:14px 16px;height:100%;display:flex;flex-direction:column;justify-content:space-between">
      <div>
        <span class="pill pill-gold" style="font-size:9px">${icon('bolt')} আজকের অফার</span>
        <div style="font-size:16px;font-weight:700;color:#fff;line-height:1.3;margin-top:7px;max-width:220px">সব ডিজিটাল সার্ভিস<br>একটাই অ্যাপে</div>
        <div style="font-size:10px;color:#BBD1F5;margin-top:3px">ইনস্ট্যান্ট NID ফটোকপি মাত্র <b style="color:#F6E7B6">৳২০</b></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <span style="display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;color:#0A1931;background:linear-gradient(135deg,#FBE9AE,#D4AF37);padding:6px 12px;border-radius:999px;box-shadow:0 10px 18px -10px rgba(212,175,55,.9)">এখনই অর্ডার করুন ${icon('arrowR', '', 12)}</span>
        <span style="display:flex;gap:4px;align-items:center">
          <i style="display:block;width:16px;height:4px;border-radius:4px;background:#fff"></i>
          <i style="display:block;width:5px;height:4px;border-radius:4px;background:rgba(255,255,255,.45)"></i>
          <i style="display:block;width:5px;height:4px;border-radius:4px;background:rgba(255,255,255,.45)"></i>
        </span>
      </div>
    </div>
  </div>

  <!-- quick grid -->
  <div class="section-h" style="margin-top:12px"><h3>দ্রুত সার্ভিস</h3><a>সব সার্ভিস ${icon('chevR')}</a></div>
  <div class="card" style="padding:11px 6px 9px;display:grid;grid-template-columns:repeat(4,1fr);row-gap:10px">
    ${quickItem('id', 't-blue', 'NID ফটোকপি')}
    ${quickItem('file', 't-navy', 'সার্ভার কপি')}
    ${quickItem('birth', 't-green', 'জন্ম নিবন্ধন')}
    ${quickItem('finger', 't-purple', 'বায়োমেট্রিক')}
    ${quickItem('mobile', 't-orange', 'বিকাশ ইনফো')}
    ${quickItem('pin', 't-red', 'লাইভ লোকেশন')}
    ${quickItem('receipt', 't-teal', 'জিরো রিটার্ন')}
    ${quickItem('grid', 't-gold', 'সব সার্ভিস')}
  </div>

  <!-- premium best services -->
  <div class="section-h" style="margin-top:10px"><h3>প্রিমিয়াম বেস্ট সার্ভিস</h3><a>সব দেখুন ${icon('chevR')}</a></div>
  <div style="display:flex;flex-direction:column;gap:5px">
    ${svcRow({ ic: 'id', tone: 't-blue', name: 'NID ফটোকপি', sub: 'ইনস্ট্যান্ট ডেলিভারি · A4 প্রিন্ট', rate: '২০', type: 'instant' })}
    ${svcRow({ ic: 'edit', tone: 't-purple', name: 'এনআইডি সংশোধন', sub: 'আবেদন সেবা · যাচাই সহ', rate: '১৫০', type: 'apply' })}
    ${svcRow({ ic: 'receipt', tone: 't-teal', name: 'জিরো রিটার্ন দাখিল', sub: 'আবেদন সেবা · ট্যাক্স', rate: '৩০০', type: 'apply' })}
  </div>

  <!-- support CTA -->
  <div style="margin-top:11px;border-radius:20px;padding:11px 13px;display:flex;align-items:center;gap:10px;background:linear-gradient(120deg,#0F2547,#0A1931 62%);box-shadow:0 18px 32px -20px rgba(10,25,49,.95);border:1px solid rgba(255,255,255,.08);position:relative;overflow:hidden">
    <span style="position:absolute;right:-30px;top:-32px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(30,107,255,.5),transparent 70%)"></span>
    <span class="tile sm" style="background:rgba(255,255,255,.1);color:#F1DC9C;border:1px solid rgba(255,255,255,.16)">${icon('headset')}</span>
    <div style="position:relative;min-width:0">
      <div style="font-size:11px;font-weight:700;color:#fff">২৪/৭ সাপোর্ট সেন্টার</div>
      <div style="font-size:9.5px;color:#9FB6D8;margin-top:1px">যেকোনো সমস্যায় সরাসরি কল করুন</div>
      <div style="font-family:var(--lat);font-size:11.5px;font-weight:700;color:#F6E7B6;letter-spacing:.2px;margin-top:3px">+880 1234 567890</div>
    </div>
    <div style="margin-left:auto;display:flex;gap:6px;position:relative">
      <span style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(140deg,#3ED66F,#0FA958);color:#fff;box-shadow:0 10px 18px -10px rgba(32,196,108,.95)">${icon('whatsapp', '', 16)}</span>
      <span style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.24)">${icon('mobile', '', 16)}</span>
    </div>
  </div>
</div>`;

/* ============================================================ 04 · SERVICES */
const services = [
  ['id', 't-blue', 'NID ফটোকপি', 'ইনস্ট্যান্ট ডেলিভারি · A4', '২০', 'instant'],
  ['id', 't-navy', 'NID সাইন কপি', 'ইনস্ট্যান্ট ডেলিভারি', '৩০', 'instant'],
  ['file', 't-navy', 'সার্ভার কপি', 'ইনস্ট্যান্ট ডেলিভারি', '৫০', 'instant'],
  ['birth', 't-green', 'জন্ম নিবন্ধন', 'আবেদন সেবা · যাচাই সহ', '১০০', 'apply'],
  ['finger', 't-purple', 'বায়োমেট্রিক', 'GP / BL / Air / Robi / TL', '৮০', 'instant'],
  ['mobile', 't-orange', 'বিকাশ ইনফরমেশন', 'ইনস্ট্যান্ট · মোবাইল ইনফো', '৫০', 'instant'],
  ['wallet', 't-teal', 'নগদ ইনফরমেশন', 'ইনস্ট্যান্ট · মোবাইল ইনফো', '৫০', 'instant'],
  ['pin', 't-red', 'লাইভ লোকেশন', 'ইনস্ট্যান্ট · মোবাইল ইনফো', '১০০', 'instant'],
  ['chip', 't-blue', 'আইএমইআই', 'ইনস্ট্যান্ট · ডিভাইস ইনফো', '৫০', 'instant'],
  ['medal', 't-gold', 'হারানো টিন সার্টিফিকেট', 'আবেদন সেবা · ট্যাক্স', '২০০', 'apply'],
  ['receipt', 't-teal', 'জিরো রিটার্ন দাখিল', 'আবেদন সেবা · ট্যাক্স', '৩০০', 'apply'],
  ['edit', 't-purple', 'এনআইডি সংশোধন', 'আবেদন সেবা · আইডি ও সনদ', '১৫০', 'apply'],
];

const servicesScreen = `
${appbar({
  title: 'সার্ভিস',
  right: `<span class="pill pill-navy">${icon('grid')} ১২টি সার্ভিস</span><span class="roundbtn">${icon('filter')}</span>`,
})}
<div class="body" style="padding-top:0">
  <div class="field" style="height:38px">${icon('search')}<span class="ph">সার্ভিস খুঁজুন...</span><span class="trail">${icon('sliders')}</span></div>
  <div class="chiprow" style="margin-top:6px">
    <span class="chip on">সব</span>
    <span class="chip">ইনস্ট্যান্ট</span>
    <span class="chip">আবেদন সেবা</span>
    <span class="chip">আইডি ও সনদ</span>
    <span class="chip">মোবাইল ইনফো</span>
    <span class="chip">ট্যাক্স</span>
    <span class="chip">ডকুমেন্ট</span>
  </div>
  <div style="font-size:9px;color:#8394AD;margin:5px 2px 5px;display:flex;align-items:center;gap:5px">${icon('rotate', '', 11)} রেট ও সার্ভিস অ্যাডমিন প্যানেল থেকে আপডেটযোগ্য</div>
  <div class="svc-tight" style="display:flex;flex-direction:column;gap:3px">
    ${services.map(([ic, tone, name, sub, rate, type]) => svcRow({ ic, tone, name, sub, rate, type })).join('')}
  </div>
</div>`;

/* ===================================================== 05 · APPLICATION FORM */
const applicationScreen = `
${appbar({
  back: true,
  title: 'আবেদন ফরম',
  sub: 'এনআইডি সংশোধন · আবেদন সেবা',
  right: `<span class="pill pill-rate" style="font-size:11px">৳১৫০</span>`,
})}
<div class="body tight" style="padding-top:0">
  <div class="card" style="padding:6px 10px;display:flex;align-items:center;gap:9px;border-radius:16px;background:linear-gradient(120deg,#F3F8FF,#EAF2FF);border-color:#DAE7FB">
    <span class="tile sm t-purple">${icon('edit')}</span>
    <div style="min-width:0">
      <div style="font-size:11.5px;font-weight:700">এনআইডি সংশোধন <span class="pill pill-apply" style="margin-left:3px">আবেদন সেবা</span></div>
      <div style="font-size:9px;color:var(--muted)">ডাইনামিক ফর্ম · অ্যাডমিন কনফিগারযোগ্য ফিল্ড</div>
    </div>
  </div>

  <div class="grid grid-cols-2 gap-x-[7px] gap-y-[4px]" style="margin-top:6px">
    <div><label class="lbl">আবেদনকারীর নাম (বাংলা) <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('user')}<span class="val">রফিক হোসেন</span></div></div>
    <div><label class="lbl">Applicant Name (English) <span style="color:#D93A4A">*</span></label>
      <div class="field"><span class="val" style="font-family:var(--lat);font-size:11px">RAFIQ HOSSAIN</span></div></div>

    <div><label class="lbl">NID নম্বর <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('id')}<span class="val num">1990 1234 567 890</span></div></div>
    <div><label class="lbl">মোবাইল নম্বর <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('mobile')}<span class="val num">01712 345 678</span></div></div>

    <div class="col-span-2"><label class="lbl">সংশোধনের ধরন (Correction Type) <span style="color:#D93A4A">*</span></label>
      <div class="field select">${icon('sliders')}<span class="val">নাম সংশোধন (Name Correction)</span><span class="trail">${icon('chevD')}</span></div></div>

    <div><label class="lbl">বর্তমান তথ্য <span style="color:#D93A4A">*</span></label>
      <div class="field"><span class="val">রফিক হোসেন</span></div></div>
    <div><label class="lbl">সঠিক তথ্য <span style="color:#D93A4A">*</span></label>
      <div class="field"><span class="val">রফিকুল হোসেন</span></div></div>

    <div class="col-span-2"><label class="lbl">বিস্তারিত কারণ (Detailed Reason) <span style="color:#D93A4A">*</span></label>
      <div class="field area">${icon('file')}<span class="val" style="font-weight:500;font-size:11px;line-height:1.4">সার্ভার কপি ও জন্ম নিবন্ধনের সাথে নামের বানান মিলছে না, তাই সংশোধন প্রয়োজন।</span></div></div>
  </div>

  <label class="lbl" style="margin-top:4px">ডকুমেন্ট আপলোড (একাধিক) <span style="color:#D93A4A">*</span></label>
  <div style="border-radius:15px;border:1.5px dashed #B9CFF2;background:linear-gradient(150deg,#F7FAFF,#EDF4FF);padding:6px 10px;display:flex;align-items:center;gap:9px">
    <span class="tile sm t-solid">${icon('upload')}</span>
    <div style="flex:1;min-width:0">
      <div style="font-size:10.5px;font-weight:700">ফাইল আপলোড করুন <span style="font-weight:500;color:var(--muted)">(JPG/PNG/PDF)</span></div>
      <div style="display:flex;gap:5px;margin-top:5px">
        <span class="pill pill-navy pill-code" style="background:#fff;border:1px solid #D5E3F8">nid_front.jpg ✕</span>
        <span class="pill pill-navy pill-code" style="background:#fff;border:1px solid #D5E3F8">server_copy.pdf ✕</span>
        <span class="pill pill-blue pill-code">+ আরও</span>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-2 gap-x-[8px]" style="margin-top:4px">
    <div class="col-span-2"><label class="lbl">ঠিকানা (Address) <span style="color:#D93A4A">*</span></label>
      <div class="field">${icon('pin')}<span class="val">বাজার রোড, কিশোরগঞ্জ সদর, ঢাকা</span></div></div>
  </div>

  <label class="lbl" style="margin-top:4px">ডেলিভারি অপশন</label>
  <div class="seg grid-cols-3">
    <div>${icon('download')} ডাউনলোড</div>
    <div>${icon('printer')} প্রিন্ট</div>
    <div class="on">${icon('truck')} হোম ডেলিভারি</div>
  </div>

  <label class="lbl" style="margin-top:4px">পেমেন্ট অপশন</label>
  <div class="seg grid-cols-3">
    <div>${icon('wallet')} ওয়ালেট</div>
    <div>${icon('send')} সেন্ড মানি</div>
    <div class="on">${icon('cash')} ক্যাশ অন ডেলিভারি</div>
  </div>

  <div class="btn btn-primary" style="height:38px;margin-top:7px;font-size:13.5px">${icon('checkC')} আবেদন জমা দিন</div>

  <div style="margin-top:5px;border-radius:13px;padding:5px 10px;display:flex;gap:7px;background:linear-gradient(120deg,#FFF8E7,#FDF0CF);border:1px solid #F0DDA8">
    <span style="color:#A47E1B;flex:none;display:block">${icon('clock', '', 15)}</span>
    <span style="font-size:9.5px;color:#7A5F16;line-height:1.45;font-weight:600">যাচাই ও প্রসেসিংয়ে কয়েক ঘণ্টা থেকে কয়েক দিন সময় লাগতে পারে; সাথে সাথে ডেলিভারি নয়।</span>
  </div>
</div>`;

export const screensA = [
  phone({ no: '০১', nm: 'স্প্ল্যাশ / লগইন', en: 'Splash · Login', inner: loginScreen, active: 'home' }),
  phone({ no: '০২', nm: 'সাইন আপ (ইউজার / মার্চেন্ট)', en: 'Sign Up', inner: signupScreen, active: 'profile' }),
  phone({ no: '০৩', nm: 'হোম', en: 'Home Dashboard', inner: homeScreen, active: 'home' }),
  phone({ no: '০৪', nm: 'সার্ভিস', en: 'Services · Rate List', inner: servicesScreen, active: 'services' }),
  phone({ no: '০৫', nm: 'ডায়নামিক আবেদন ফরম', en: 'Dynamic Application Form', inner: applicationScreen, active: 'services' }),
];
