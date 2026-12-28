(() => {
  const pages = [
    { key: 'home', label: '首页', title: 'lnzhou 的学习空间', path: '' },
    { key: 'engineering-drawing', label: '工程制图 3D', title: '工程制图 3D 交互浏览器', path: 'pages/engineering-drawing/' },
    { key: 'python-exam', label: 'Python 真题', title: 'Python 期末真题研习台', path: 'pages/python-exam/' }
  ];
  const script = document.currentScript;
  const current = script.dataset.page || '';
  const baseUrl = new URL('./', script.src).href;
  const navLinks = pages.map(p => {
    const active = p.key === current;
    return `<a href="${baseUrl}${p.path}"${active ? ' aria-current="page"' : ''} title="${p.title}">${p.label}</a>`;
  }).join('');
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif;color:#183047;font-size:13px;line-height:1.4;--ink:#183047;--accent:#246b85;--bg:#eef6f7;--line:#c4d7e2;--muted:#577288}
    .nav-wrap{position:relative;display:flex;align-items:center}
    .nav-bar{display:flex;align-items:center;gap:2px;background:rgba(238,246,247,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid var(--line);border-radius:999px;padding:3px 4px;box-shadow:0 4px 16px rgba(24,48,71,.14)}
    .nav-bar a{display:inline-flex;align-items:center;white-space:nowrap;padding:6px 12px;border-radius:999px;color:var(--ink);text-decoration:none;font-weight:500;transition:background-color .16s ease,color .16s ease}
    .nav-bar a:hover{background:rgba(36,107,133,.11);color:var(--accent)}
    .nav-bar a[aria-current="page"]{background:var(--accent);color:#fff;font-weight:600}
    .nav-bar a:focus-visible{outline:2px solid #ebad36;outline-offset:2px}
    .nav-sep{width:1px;height:16px;background:var(--line);margin:0 3px;flex-shrink:0}
    .collapse-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border:0;border-radius:999px;background:transparent;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:0;flex-shrink:0}
    .collapse-btn:hover{background:rgba(36,107,133,.11);color:var(--ink)}
    .collapse-btn:focus-visible{outline:2px solid #ebad36;outline-offset:1px}
    .nav-toggle{display:none;align-items:center;justify-content:center;gap:5px;cursor:pointer;background:rgba(238,246,247,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-family:inherit;font-size:13px;font-weight:600;box-shadow:0 4px 16px rgba(24,48,71,.14);user-select:none}
    .nav-toggle:hover{border-color:var(--accent);color:var(--accent)}
    .nav-toggle:focus-visible{outline:2px solid #ebad36;outline-offset:2px}
    .nav-wrap.collapsed .nav-bar{display:none}
    .nav-wrap.collapsed .nav-toggle{display:inline-flex}
    .nav-menu{display:none;position:absolute;right:0;bottom:44px;min-width:210px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 8px 28px rgba(24,48,71,.18);flex-direction:column;gap:2px}
    .nav-menu.open{display:flex}
    .nav-menu-title{font-size:12px;color:var(--muted);padding:6px 10px 4px;border-bottom:1px solid #e1edf0;margin-bottom:2px;font-weight:600}
    .nav-menu a{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:13.5px;font-weight:500}
    .nav-menu a:hover{background:var(--bg);color:var(--accent)}
    .nav-menu a[aria-current="page"]{background:#e1eff2;color:var(--accent);font-weight:650}
    .nav-menu a[aria-current="page"]::after{content:"当前";font-size:11px;font-weight:500;opacity:.85}
    .nav-menu a:focus-visible{outline:2px solid #ebad36;outline-offset:1px}
    @media(max-width:600px){
      .nav-bar{display:none!important}
      .nav-toggle{display:inline-flex!important}
    }
    @media(prefers-reduced-motion:reduce){
      .nav-bar a{transition:none}
    }
  </style><div class="nav-wrap"><nav class="nav-bar" aria-label="页面切换导航">${navLinks}<span class="nav-sep" aria-hidden="true"></span><button type="button" class="collapse-btn" title="收起导航条" aria-label="收起导航条">×</button></nav><button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav-menu"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/></svg>切换页面</button><nav id="site-nav-menu" class="nav-menu" aria-label="lnzhou 学习空间页面列表"><div class="nav-menu-title">lnzhou 学习空间</div>${pages.map(p => {
    const active = p.key === current;
    return `<a href="${baseUrl}${p.path}"${active ? ' aria-current="page"' : ''}><span>${p.title}</span></a>`;
  }).join('')}</nav></div>`;
  document.body.appendChild(host);
  const navWrap = root.querySelector('.nav-wrap');
  const navToggle = root.querySelector('.nav-toggle');
  const navMenu = root.querySelector('.nav-menu');
  const collapseBtn = root.querySelector('.collapse-btn');
  const closeMenu = () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };
  collapseBtn.addEventListener('click', () => {
    navWrap.classList.add('collapsed');
    navToggle.focus();
  });
  navToggle.addEventListener('click', event => {
    event.stopPropagation();
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', event => {
    if (!host.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
      navToggle.focus();
    }
  });
})();
