// Duotone icon system — every glyph uses a soft 18% fill layer + 1.7px stroke layer.
const dup = (d) =>
  `<path d="${d}" fill="currentColor" stroke="none" opacity=".18"/><path d="${d}"/>`;

const P = {
  home: dup('M3.6 10.7 12 3.8l8.4 6.9V19a1.6 1.6 0 0 1-1.6 1.6h-3.3v-5.2H8.5v5.2H5.2A1.6 1.6 0 0 1 3.6 19z'),
  grid:
    `<rect x="3.4" y="3.4" width="7.6" height="7.6" rx="2.3" fill="currentColor" stroke="none" opacity=".18"/><rect x="3.4" y="3.4" width="7.6" height="7.6" rx="2.3"/><rect x="13" y="3.4" width="7.6" height="7.6" rx="2.3"/><rect x="3.4" y="13" width="7.6" height="7.6" rx="2.3"/><rect x="13" y="13" width="7.6" height="7.6" rx="2.3" fill="currentColor" stroke="none" opacity=".18"/><rect x="13" y="13" width="7.6" height="7.6" rx="2.3"/>`,
  deposit: `<path d="M12 5.2v9.4"/><path d="M8.1 11.1 12 15l3.9-3.9"/><path d="M5 18.9h14"/>`,
  wallet:
    `<path d="M4 7.6A2.6 2.6 0 0 1 6.6 5h10.8A2.6 2.6 0 0 1 20 7.6v8.8a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 16.4z" fill="currentColor" stroke="none" opacity=".18"/><path d="M4 7.6A2.6 2.6 0 0 1 6.6 5h10.8A2.6 2.6 0 0 1 20 7.6v8.8a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 16.4z"/><path d="M4 9.6h16"/><circle cx="16.4" cy="14.1" r="1.35" fill="currentColor" stroke="none"/>`,
  user:
    `<circle cx="12" cy="8.1" r="3.7" fill="currentColor" stroke="none" opacity=".18"/><circle cx="12" cy="8.1" r="3.6"/><path d="M4.9 19.6c.5-3.4 3.3-5.4 7.1-5.4s6.6 2 7.1 5.4"/>`,
  id: `<rect x="3" y="4.9" width="18" height="14.2" rx="3.2" fill="currentColor" stroke="none" opacity=".18"/><rect x="3" y="4.9" width="18" height="14.2" rx="3.2"/><circle cx="8.6" cy="11.3" r="1.8"/><path d="M6.3 15.6c.4-1.2 1.3-1.8 2.3-1.8s1.9.6 2.3 1.8"/><path d="M14 10.3h4.4M14 13.6h3"/>`,
  copy: `<rect x="8" y="7.8" width="12" height="12.2" rx="2.7" fill="currentColor" stroke="none" opacity=".18"/><rect x="8" y="7.8" width="12" height="12.2" rx="2.7"/><path d="M16 7.8V6.3A2.4 2.4 0 0 0 13.6 3.9H6.4A2.4 2.4 0 0 0 4 6.3v7.3a2.4 2.4 0 0 0 2.4 2.4H8"/>`,
  file: `<path d="M7 3.4h6.2l5.4 5.4V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5.4a2 2 0 0 1 2-2z" fill="currentColor" stroke="none" opacity=".18"/><path d="M7 3.4h6.2l5.4 5.4V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5.4a2 2 0 0 1 2-2z"/><path d="M13.2 3.4V8.8h5.4"/><path d="M8.5 13.2h7M8.5 16.6h4.6"/>`,
  birth:
    `<rect x="3.4" y="4.4" width="17.2" height="13.2" rx="3" fill="currentColor" stroke="none" opacity=".18"/><rect x="3.4" y="4.4" width="17.2" height="13.2" rx="3"/><path d="M7 9h6.2M7 12.4h4.4"/><circle cx="15.7" cy="15.9" r="2.3"/><path d="M14.5 17.7 14 21l1.7-1 1.7 1-.5-3.3"/>`,
  finger:
    `<path d="M4.4 9.6c1.5-3.3 4.6-5.2 8-5 2.6.2 4.8 1.4 6.2 3.4"/><path d="M6.4 12.7c1-2.3 3-3.7 5.8-3.8 2.2-.1 4.1.8 5.4 2.5"/><path d="M8.5 15.7c.7-1.6 2-2.5 3.8-2.6 1.5-.1 2.9.5 3.8 1.7"/><path d="M11 18.8c.4-.9 1-1.4 1.9-1.5 1 0 1.8.5 2.2 1.4"/><path d="M4.6 15.9c1.6 2.5 4.4 4 7.8 3.9"/>`,
  mobile:
    `<rect x="6.2" y="2.6" width="11.6" height="18.8" rx="3.2" fill="currentColor" stroke="none" opacity=".18"/><rect x="6.2" y="2.6" width="11.6" height="18.8" rx="3.2"/><path d="M9.6 17.8h4.8"/><circle cx="12" cy="10.6" r="2.6"/>`,
  wallet2:
    `<path d="M4 8.4A3.4 3.4 0 0 1 7.4 5h9.2A3.4 3.4 0 0 1 20 8.4v7.2a3.4 3.4 0 0 1-3.4 3.4H7.4A3.4 3.4 0 0 1 4 15.6z" fill="currentColor" stroke="none" opacity=".18"/><path d="M4 8.4A3.4 3.4 0 0 1 7.4 5h9.2A3.4 3.4 0 0 1 20 8.4v7.2a3.4 3.4 0 0 1-3.4 3.4H7.4A3.4 3.4 0 0 1 4 15.6z"/><path d="M4 8.6c2.6 1.6 5.3 2.4 8.4 2.4 3.1 0 5.4-.7 7.6-2.1"/><circle cx="15.6" cy="13.4" r="1.5"/>`,
  pin: dup('M12 21.2c4.2-4.7 6.8-7.9 6.8-11.4A6.8 6.8 0 0 0 12 3 6.8 6.8 0 0 0 5.2 9.8c0 3.5 2.6 6.7 6.8 11.4z') + '<circle cx="12" cy="9.9" r="2.4"/>',
  chip: `<rect x="6.2" y="6.2" width="11.6" height="11.6" rx="2.7"/><path d="M9.6 3.2v3M14.4 3.2v3M9.6 18v3M14.4 18v3M3.2 9.6h3M3.2 14.4h3M18 9.6h3M18 14.4h3"/><rect x="9.2" y="9.2" width="5.6" height="5.6" rx="1.3" fill="currentColor" stroke="none" opacity=".22"/>`,
  medal:
    `<circle cx="12" cy="9.4" r="5.6" fill="currentColor" stroke="none" opacity=".18"/><circle cx="12" cy="9.4" r="5.6"/><path d="M9.3 14.4 8 21l4-2 4 2-1.3-6.6"/>`,
  receipt: dup('M6 3.5h12v17.3l-2.4-1.6-2.4 1.6-2.4-1.6-2.4 1.6L6 19.2z') + '<path d="M9 8.1h6M9 11.5h6M9 14.9h3.6"/>',
  edit: dup('M4.6 19.4h4L19 8.8a2.25 2.25 0 0 0-3.2-3.2L4.6 17.1z') + '<path d="M14 7.4l2.5 2.5"/>',
  search: `<circle cx="11" cy="11" r="6.3" fill="currentColor" stroke="none" opacity=".14"/><circle cx="11" cy="11" r="6.2"/><path d="M15.8 15.8 20.2 20.2"/>`,
  headset:
    `<path d="M4.6 14.1v-2.3a7.4 7.4 0 0 1 14.8 0v2.3"/><rect x="3.4" y="13.4" width="4.2" height="6.2" rx="1.9" fill="currentColor" stroke="none" opacity=".18"/><rect x="3.4" y="13.4" width="4.2" height="6.2" rx="1.9"/><rect x="16.4" y="13.4" width="4.2" height="6.2" rx="1.9" fill="currentColor" stroke="none" opacity=".18"/><rect x="16.4" y="13.4" width="4.2" height="6.2" rx="1.9"/><path d="M18.5 19.6c0 1.1-1.4 1.7-3.3 1.7"/>`,
  bell: dup('M6.3 16.4V11a5.7 5.7 0 0 1 11.4 0v5.4l1.7 1.7H4.6z') + '<path d="M10 19.7a2.2 2.2 0 0 0 4 0"/>',
  menu: '<path d="M4.6 7.2h14.8M4.6 12h14.8M4.6 16.8h9.4"/>',
  chevR: '<path d="M9.4 6.8 14.6 12l-5.2 5.2"/>',
  arrowR: '<path d="M4.8 12h13.6M13 6.4 18.6 12 13 17.6"/>',
  arrowL: '<path d="M19.2 12H5.6M11 6.4 5.4 12 11 17.6"/>',
  chevD: '<path d="M6.8 9.4 12 14.6l5.2-5.2"/>',
  shield: dup('M12 3.2 18.9 5.8v5.9c0 4-2.8 7.3-6.9 9.1-4.1-1.8-6.9-5.1-6.9-9.1V5.8z') + '<path d="M8.9 11.8 11 13.9l4.1-4.2"/>',
  lock: '<rect x="5" y="10.6" width="14" height="9.7" rx="2.9" fill="currentColor" stroke="none" opacity=".18"/><rect x="5" y="10.6" width="14" height="9.7" rx="2.9"/><path d="M8.2 10.6V8.4a3.8 3.8 0 0 1 7.6 0v2.2"/><circle cx="12" cy="15.2" r="1.3" fill="currentColor" stroke="none"/>',
  download: '<path d="M12 3.8v10.6"/><path d="M8 10.6 12 14.6l4-4"/><path d="M5.2 17.4v1.2A1.7 1.7 0 0 0 6.9 20.3h10.2a1.7 1.7 0 0 0 1.7-1.7v-1.2"/>',
  printer: '<path d="M7 8.6V3.9h10v4.7"/><rect x="3.6" y="8.6" width="16.8" height="8.3" rx="2.5" fill="currentColor" stroke="none" opacity=".18"/><rect x="3.6" y="8.6" width="16.8" height="8.3" rx="2.5"/><rect x="7" y="14" width="10" height="5.6" rx="1.5" fill="currentColor" stroke="none" opacity=".18"/><rect x="7" y="14" width="10" height="5.6" rx="1.5"/>',
  upload: '<path d="M12 16.6V6.2"/><path d="M8 10.2 12 6.2l4 4"/><path d="M5.2 16.6v1.2a1.8 1.8 0 0 0 1.8 1.8h10a1.8 1.8 0 0 0 1.8-1.8v-1.2"/>',
  check: '<path d="M5 12.4 9.5 17 19 7.2"/>',
  checkC: '<circle cx="12" cy="12" r="8.6" fill="currentColor" stroke="none" opacity=".18"/><circle cx="12" cy="12" r="8.6"/><path d="M8.4 12.3 11 15l4.6-6"/>',
  clock: '<circle cx="12" cy="12" r="8.6" fill="currentColor" stroke="none" opacity=".14"/><circle cx="12" cy="12" r="8.6"/><path d="M12 7.3V12l3.3 2"/>',
  truck: dup('M2.8 7.3h10.4v9.3H2.8z') + '<path d="M13.2 10h3.4l3.4 3.1v3.5h-6.8z"/><circle cx="6.8" cy="17.7" r="1.9"/><circle cx="16.5" cy="17.7" r="1.9"/>',
  cash: '<rect x="2.8" y="5.9" width="18.4" height="12.2" rx="3.1" fill="currentColor" stroke="none" opacity=".18"/><rect x="2.8" y="5.9" width="18.4" height="12.2" rx="3.1"/><circle cx="12" cy="12" r="2.8"/><path d="M6.3 9.5v5M17.7 9.5v5"/>',
  send: dup('M20.6 3.8 3.6 10.5l6 2.4 2.4 6z') + '<path d="M20.6 3.8 9.6 12.9"/>',
  whatsapp:
    dup('M20 11.8a8 8 0 0 1-11.8 6.9L3.6 20.1l1.5-4.3A8 8 0 1 1 20 11.8z') +
    '<path d="M9.1 8.5c0 3 2.4 5.5 5.4 5.8.8 0 1.4-.6 1.4-1.4l-1.8-.8-.9.8c-1-.4-1.8-1.2-2.2-2.2l.8-.9-.8-1.8c-.8 0-1.9.4-1.9 1.3z"/>',
  gear: '<circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" opacity=".18"/><circle cx="12" cy="12" r="3.2"/><path d="M12 2.9v2.6M12 18.5v2.6M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.9 12h2.6M18.5 12h2.6M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  eye: '<path d="M2.8 12S6.4 6 12 6s9.2 6 9.2 6-3.6 6-9.2 6S2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>',
  trash: dup('M5.5 7h13l-1 12.2A2 2 0 0 1 15.5 21h-7a2 2 0 0 1-2-1.8z') + '<path d="M4 7h16M9.5 7V4.6h5V7M10 11v6M14 11v6"/>',
  star: dup('M12 3.4l2.7 5.5 6 .9-4.3 4.2 1 5.9-5.4-2.8-5.4 2.8 1-5.9L3.3 9.8l6-.9z'),
  dash:
    '<rect x="3.5" y="3.5" width="7" height="8.4" rx="2.1" fill="currentColor" stroke="none" opacity=".18"/><rect x="3.5" y="3.5" width="7" height="8.4" rx="2.1"/><rect x="13.5" y="3.5" width="7" height="5" rx="2.1"/><rect x="3.5" y="14.5" width="7" height="6" rx="2.1"/><rect x="13.5" y="11.5" width="7" height="9" rx="2.1" fill="currentColor" stroke="none" opacity=".18"/><rect x="13.5" y="11.5" width="7" height="9" rx="2.1"/>',
  users: '<circle cx="9.1" cy="8.2" r="3.3" fill="currentColor" stroke="none" opacity=".18"/><circle cx="9.1" cy="8.2" r="3.2"/><path d="M3 19.2c.5-3 2.9-4.8 6.1-4.8s5.6 1.8 6.1 4.8"/><path d="M15.9 5.8a3.3 3.3 0 0 1 0 6.2M17.7 14.9c1.7.6 2.7 2 3 4.1"/>',
  orders: '<rect x="5" y="4.6" width="14" height="16.4" rx="2.9" fill="currentColor" stroke="none" opacity=".18"/><rect x="5" y="4.6" width="14" height="16.4" rx="2.9"/><path d="M9 4.6V3.5h6v1.1M8.6 10.4h6.8M8.6 14h6.8M8.6 17.6h4"/>',
  card: '<rect x="3" y="6" width="18" height="12.4" rx="3.1" fill="currentColor" stroke="none" opacity=".18"/><rect x="3" y="6" width="18" height="12.4" rx="3.1"/><path d="M3 10.3h18M6.8 15h3.4"/>',
  report: '<rect x="4" y="13" width="3.6" height="7" rx="1.2" fill="currentColor" stroke="none" opacity=".18"/><rect x="4" y="13" width="3.6" height="7" rx="1.2"/><rect x="10.2" y="9" width="3.6" height="11" rx="1.2" fill="currentColor" stroke="none" opacity=".18"/><rect x="10.2" y="9" width="3.6" height="11" rx="1.2"/><rect x="16.4" y="5" width="3.6" height="15" rx="1.2" fill="currentColor" stroke="none" opacity=".18"/><rect x="16.4" y="5" width="3.6" height="15" rx="1.2"/>',
  sliders: '<path d="M4.6 7.4h14.8M4.6 12h14.8M4.6 16.6h14.8"/><circle cx="9" cy="7.4" r="2.1"/><circle cx="15" cy="12" r="2.1"/><circle cx="8" cy="16.6" r="2.1"/>',
  logout: '<path d="M10 4.6H6.7A1.7 1.7 0 0 0 5 6.3v11.4a1.7 1.7 0 0 0 1.7 1.7H10"/><path d="M20 12H9.4M16.4 8.2 20.2 12l-3.8 3.8"/>',
  plus: '<path d="M12 5.4v13.2M5.4 12h13.2"/>',
  bank: dup('M3.4 9.6 12 4.1l8.6 5.5z') + '<path d="M5.6 10.5v7.2M9.6 10.5v7.2M14.4 10.5v7.2M18.4 10.5v7.2M3.6 19.7h16.8"/>',
  rocket: dup('M14.6 3.6c2.6-.8 5-.6 5.8.2.8.8 1 3.2.2 5.8-1 3.2-4 6.2-7.4 7.8l-4.6-4.6c1.6-3.4 4.6-6.4 6-9.2z') + '<path d="M8.6 12.8 5 14l1.2-3.6M11.2 15.4 10 19l3.6-1.2"/><circle cx="15.6" cy="8.4" r="1.5"/>',
  shop: dup('M4 9.6 5.4 4.6h13.2L20 9.6v1.4a3 3 0 0 1-6 0 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-2-.4z') + '<path d="M5.4 12.4V19.4h13.2v-7"/><path d="M9.6 19.4v-4.2h4.8v4.2"/>',
  filter: '<path d="M4.6 6.4h14.8l-5.6 6.6v5l-3.6-1.8v-3.2z"/>',
  rotate: '<path d="M4.8 12a7.2 7.2 0 0 1 12.4-5"/><path d="M17.6 3.4v3.8h-3.8"/><path d="M19.2 12a7.2 7.2 0 0 1-12.4 5"/><path d="M6.4 20.6v-3.8h3.8"/>',
  bolt: dup('M13.4 2.8 5.6 13.2h5l-1 8 8-10.6h-5z'),
  tag: dup('M4 6.2A2.2 2.2 0 0 1 6.2 4h5.4l8.2 8.2-7.4 7.4L4 11.4z') + '<circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" stroke="none"/>',
  photo: '<rect x="3.2" y="4.6" width="17.6" height="14.8" rx="3.2" fill="currentColor" stroke="none" opacity=".18"/><rect x="3.2" y="4.6" width="17.6" height="14.8" rx="3.2"/><circle cx="8.6" cy="9.6" r="1.7"/><path d="M4.4 17.6 9.6 12.8l3.2 2.8 2.6-2.2 3.8 3.6"/>',
};

export function icon(name, cls = '') {
  const body = P[name] || P.file;
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
}

export function verified(cls = '') {
  return `<svg class="vf ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.1l2.7 1.7 3.2-.1 1.1 3.1 2.7 1.8-.5 3.1 1 3-2 2.3-.8 3.1-3.1.4-2.2 2.2-2.9-1.2-3 .8-1.5-2.8-2.8-1.5.5-3.1-1-2.8 2.3-2 .7-3.1 3-.3z"/><path fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M8.6 12.2 11 14.6l4.4-4.8"/></svg>`;
}

export const banglaDigits = (str) =>
  String(str).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
