/* Local Lucide-style SVG icon renderer. No CDN or network required. */
(() => {
  const icons = {
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    x:'<path d="m18 6-12 12M6 6l12 12"/>',
    'gamepad-2':'<path d="M6 11h4m-2-2v4m7-1h.01M18 10h.01"/><path d="M ಧ"/><path d="M6.5 7h11a4.5 4.5 0 0 1 4.4 5.4l-1.1 5.1a2.5 2.5 0 0 1-4.2 1.2l-2.1-2.1h-5l-2.1 2.1a2.5 2.5 0 0 1-4.2-1.2l-1.1-5.1A4.5 4.5 0 0 1 6.5 7Z"/>',
    package:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.3 7.6 7.7 4.3 7.7-4.3M12 12v9M8 5.2l8 4.4"/>',
    'settings-2':'<path d="M20 7h-9M14 17H5M20 17h-2M8 7H4"/><circle cx="7" cy="7" r="3"/><circle cx="16" cy="17" r="3"/>',
    'lock-keyhole':'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
    'shield-check':'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    'message-circle':'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
    'shopping-cart':'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    house:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z"/>',
    'user-round':'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    'arrow-left':'<path d="m12 19-7-7 7-7M5 12h14"/>',
    'arrow-up':'<path d="m5 12 7-7 7 7M12 19V5"/>' ,
    'layout-dashboard':'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    images:'<rect x="3" y="3" width="15" height="15" rx="2"/><path d="m7 14 3-3 3 3 2-2 3 3M7 21h12a2 2 0 0 0 2-2V7"/>',
    type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    palette:'<path d="M12 22a10 10 0 1 1 10-10c0 1.7-1.3 3-3 3h-1.5a1.5 1.5 0 0 0-1.2 2.4 1.5 1.5 0 0 1-1.2 2.6Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="6.5" r="1"/><circle cx="16" cy="7.5" r="1"/>',
    link:'<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
    'external-link':'<path d="M15 3h6v6m-11 5L21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
    save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>'
  };
  const render = () => document.querySelectorAll('[data-lucide]').forEach(el => {
    const name = el.getAttribute('data-lucide');
    if (!icons[name]) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('width','20'); svg.setAttribute('height','20');
    svg.setAttribute('fill','none'); svg.setAttribute('stroke','currentColor'); svg.setAttribute('stroke-width','1.8');
    svg.setAttribute('stroke-linecap','round'); svg.setAttribute('stroke-linejoin','round'); svg.setAttribute('aria-hidden','true');
    svg.innerHTML = icons[name]; el.replaceWith(svg);
    svg.classList.add('lucide-icon');
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',render); else render();
})();
