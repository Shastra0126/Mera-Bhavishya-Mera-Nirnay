/* Local, people-free SVG illustrations. No external icon library or network request. */
(function () {
  'use strict';
  const A = {
    school: '<path d="M8 39V19l16-9 16 9v20M5 39h38M18 39V27h12v12M24 10V5h8M10 22h4M34 22h4M21 19h6"/>',
    flask: '<path d="M18 7h12M21 7v12L11 36a4 4 0 0 0 4 6h18a4 4 0 0 0 4-6L27 19V7M15 31c5-3 13 3 18 0"/><circle cx="22" cy="34" r="2"/><circle cx="29" cy="29" r="1.5"/><path d="M36 10l2-3M39 16l4-1"/>',
    chart: '<path d="M8 40V8M8 40h34M15 34v-9h6v9M25 34V17h6v17M35 34V10h6v24M13 14l7-5 8 2 10-6"/><circle cx="38" cy="5" r="2"/>',
    palette: '<path d="M24 6C13 6 5 14 5 25c0 10 8 17 17 17h3c3 0 4-3 2-5-2-3 0-5 3-5h4c6 0 10-5 9-11C41 12 34 6 24 6Z"/><circle cx="15" cy="20" r="2"/><circle cx="23" cy="13" r="2"/><circle cx="33" cy="17" r="2"/><circle cx="13" cy="30" r="2"/>',
    engineering: '<path d="M19 6h10l1 5 4 2 4-3 5 8-4 3 0 4 4 3-5 8-4-3-4 2-1 5H19l-1-5-4-2-4 3-5-8 4-3v-4l-4-3 5-8 4 3 4-2Z" transform="translate(1 -2) scale(.95)"/><circle cx="24" cy="24" r="6"/>',
    tools: '<path d="M30 7a10 10 0 0 0-12 12L7 30a4 4 0 0 0 6 6l11-11A10 10 0 0 0 36 13l-7 7-5-5 6-8Z"/><path d="M30 29l10 10M33 27l-5 5M39 37l2-2"/>',
    health: '<path d="M24 40S7 30 7 18c0-6 4-10 10-10 4 0 6 2 7 5 1-3 3-5 7-5 6 0 10 4 10 10 0 12-17 22-17 22Z"/><path d="M20 20h8M24 16v8M14 31l4-4 4 5 5-8 4 5h5"/>',
    digital: '<rect x="7" y="9" width="34" height="25" rx="3"/><path d="M4 40h40M20 40l2-6h4l2 6M13 15l4 4-4 4M21 25h8"/><circle cx="37" cy="8" r="3"/>',
    govt: '<path d="M5 18 24 7l19 11H5ZM8 40h32M11 21v15M19 21v15M29 21v15M37 21v15M5 36h38M24 7V3h10"/>',
    shield: '<path d="M24 5 39 11v12c0 10-6 16-15 21C15 39 9 33 9 23V11l15-6Z"/><path d="m17 24 5 5 10-11"/>',
    certificate: '<circle cx="24" cy="20" r="13"/><path d="m17 31-2 12 9-5 9 5-2-12M18 20l4 4 8-9"/>',
    store: '<path d="M8 18h32l-3-9H11l-3 9ZM7 19c0 5 6 6 9 2 2 4 6 4 8 0 2 4 6 4 8 0 3 4 9 3 9-2M10 25v15h28V25M18 40V29h10v11M33 30h3"/>',
    leaf: '<path d="M39 7C20 6 8 14 9 27c1 10 10 14 18 10 8-4 12-14 12-30Z"/><path d="M8 42c4-13 13-22 25-29M15 30l-1-9M23 22l10 2"/>',
    drone: '<rect x="17" y="17" width="14" height="14" rx="4"/><path d="M18 19 11 12M30 19l7-7M18 29l-7 7M30 29l7 7M20 33l-3 8h14l-3-8"/><circle cx="9" cy="10" r="5"/><circle cx="39" cy="10" r="5"/><circle cx="9" cy="38" r="5"/><circle cx="39" cy="38" r="5"/><path d="M5 10h8M35 10h8M5 38h8M35 38h8"/>',
    design: '<path d="M24 5 9 20l5 21h20l5-21L24 5ZM9 20h30M24 5v30"/><circle cx="24" cy="29" r="5"/>',
    ai: '<rect x="11" y="11" width="26" height="26" rx="5"/><rect x="18" y="18" width="12" height="12" rx="3"/><path d="M17 5v6M24 5v6M31 5v6M17 37v6M24 37v6M31 37v6M5 17h6M5 24h6M5 31h6M37 17h6M37 24h6M37 31h6"/>',
    research: '<path d="M18 7h10M21 7v12l-9 15h24l-9-15V7M15 29h18M8 41h32M34 7a9 9 0 0 1 0 18M34 11v10"/><circle cx="25" cy="25" r="2"/>',
    space: '<path d="M19 31c-2-11 3-21 17-27 1 13-3 23-14 27l-3 0ZM20 20l-9 2-3 10 12-2M29 23l1 10 10-5-2-11M14 33l-4 7 7-4"/><circle cx="28" cy="15" r="3"/>',
    architecture: '<path d="M8 41V18l12-8 12 8v23M4 41h40M15 22v6h5v-6M23 22v6h5v-6M15 33v8M23 33v8M34 41V12l6-6 5 6M37 15v21M24 5V1h9"/>',
    calculator: '<rect x="11" y="5" width="26" height="38" rx="4"/><rect x="16" y="10" width="16" height="7" rx="1"/><path d="M17 23h3M24 23h3M31 23h1M17 29h3M24 29h3M31 29h1M17 35h3M24 35h3M31 35h1"/>',
    bank: '<path d="m5 17 19-11 19 11H5ZM8 41h32M11 21v15M19 21v15M29 21v15M37 21v15M5 36h38M24 6V2h9"/>',
    briefcase: '<rect x="5" y="14" width="38" height="26" rx="4"/><path d="M17 14V8h14v6M5 25c10 5 28 5 38 0M21 25v5h6v-5"/>',
    hotel: '<path d="M7 35h34M5 39h38M10 32a14 14 0 0 1 28 0M24 18v-4M21 9h6M13 28h22"/><circle cx="24" cy="10" r="2"/>',
    law: '<path d="M24 5v36M13 41h22M9 12h30M12 12 5 28h14l-7-16ZM36 12l-7 16h14l-7-16ZM5 28c2 6 12 6 14 0M29 28c2 6 12 6 14 0"/>',
    book: '<path d="M24 12c-6-5-13-5-19-3v30c6-2 13-2 19 3 6-5 13-5 19-3V9c-6-2-13-2-19 3ZM24 12v30M11 17h7M11 23h7M30 17h7M30 23h7"/>',
    media: '<rect x="17" y="5" width="14" height="24" rx="7"/><path d="M11 23a13 13 0 0 0 26 0M24 36v7M16 43h16M20 12h8M20 17h8"/>',
    psychology: '<path d="M25 42V29M25 29c-7 1-14-3-14-10 0-4 2-6 4-7-1-5 3-9 8-8 3-3 9-2 11 2 5 0 8 4 7 8 3 2 3 7 1 10-3 4-9 5-13 4"/><path d="M17 14c4 0 5 3 3 6M25 8c-1 4 0 7 3 8M34 15c-4 1-5 4-3 7M16 25c3-3 6-3 9 1M28 25c2-3 5-3 8-1"/>',
    nursing: '<path d="M9 18 13 8h22l4 10-15 7-15-7ZM13 28v13h22V28M18 18h12M24 13v10M14 35h20"/><circle cx="24" cy="6" r="3"/>',
    sports: '<path d="M15 6h18v8c0 9-4 15-9 15s-9-6-9-15V6ZM15 10H6v5c0 6 4 9 10 9M33 10h9v5c0 6-4 9-10 9M24 29v9M16 42h16M20 38h8"/><path d="m20 15 3 3 6-7"/>',
    cyber: '<path d="M24 5 40 11v12c0 10-7 17-16 21C15 40 8 33 8 23V11l16-6Z"/><rect x="16" y="21" width="16" height="13" rx="3"/><path d="M19 21v-4a5 5 0 0 1 10 0v4M24 26v4"/>',
    pharma: '<path d="M12 9h24l-3 30H15L12 9ZM10 9h28M19 5h10M17 18h14M17 24h14M19 30h10"/><circle cx="24" cy="25" r="2"/>',
    astronomy: '<circle cx="24" cy="24" r="8"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(-25 24 24)"/><circle cx="39" cy="10" r="2"/><path d="M7 8h4M9 6v4M39 37h4M41 35v4"/>',
    default: '<rect x="8" y="7" width="32" height="34" rx="5"/><path d="M16 15h16M16 23h16M16 31h9"/><circle cx="35" cy="33" r="4"/>'
  };
  const aliases = { engineering: 'engineering', health: 'health', govt: 'govt', police: 'shield', army: 'shield' };
  function safeName(name) { return aliases[name] || name || 'default'; }
  function icon(name, className) {
    const key = safeName(name);
    return '<svg class="tree-line-icon ' + (className || '') + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (A[key] || A.default) + '</svg>';
  }
  function art(name, color, label) {
    const key = safeName(name);
    const c = color || '#771d1d';
    return '<svg class="tree-art" viewBox="0 0 72 72" role="img" aria-label="' + (label || '') + '" style="--art-color:' + c + ';--art-soft:' + c + '18" focusable="false">' +
      '<circle cx="36" cy="36" r="31" fill="var(--art-soft)"/><circle cx="36" cy="36" r="25" fill="#fff" stroke="var(--art-color)" stroke-opacity=".18"/>' +
      '<g transform="translate(12 12)" fill="none" stroke="var(--art-color)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (A[key] || A.default) + '</g>' +
      '<circle cx="61" cy="13" r="3" fill="#ff9f08"/><path d="M7 48v6M4 51h6M59 54v6M56 57h6" stroke="#ff9f08" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  window.TreeVisuals = { icon: icon, art: art };
})();
