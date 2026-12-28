(() => {
  const pages = [
    { key: 'home', label: '首页', title: 'lnzhou 的学习空间', path: '' },
    { key: 'engineering-drawing', label: '工程制图 3D', title: '工程制图 3D 交互浏览器', path: 'pages/engineering-drawing/' },
    { key: 'python-exam', label: 'Python 真题', title: 'Python 期末真题研习台', path: 'pages/python-exam/' }
  ];
  const script = document.currentScript;
  const current = script.dataset.page || '';
  const baseUrl = new URL('./', script.src).href;
  const stateKey = 'lnzhou_nav_menu_open';
  const readOpen = () => { try { return sessionStorage.getItem(stateKey) === '1'; } catch { return false; } };
  const writeOpen = open => { try { if (open) sessionStorage.setItem(stateKey, '1'); else sessionStorage.removeItem(stateKey); } catch {} };
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif;color:#183047;font-size:13px;line-height:1.4;--ink:#183047;--accent:#246b85;--bg:#eef6f7;--line:#c4d7e2;--muted:#577288}
    .nav-wrap{position:relative;display:flex;align-items:center}
    .nav-toggle{display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;background:rgba(238,246,247,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-family:inherit;font-size:13px;font-weight:600;box-shadow:0 4px 16px rgba(24,48,71,.14);user-select:none;white-space:nowrap}
    .nav-toggle:hover{border-color:var(--accent);color:var(--accent)}
    .nav-toggle:focus-visible{outline:2px solid #ebad36;outline-offset:2px}
    .nav-menu{display:none;position:absolute;right:0;bottom:44px;min-width:210px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 8px 28px rgba(24,48,71,.18);flex-direction:column;gap:2px}
    .nav-menu.open{display:flex}
    .nav-menu-title{font-size:12px;color:var(--muted);padding:6px 10px 4px;border-bottom:1px solid #e1edf0;margin-bottom:2px;font-weight:600}
    .nav-menu a{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:13.5px;font-weight:500}
    .nav-menu a:hover{background:var(--bg);color:var(--accent)}
    .nav-menu a[aria-current="page"]{background:#e1eff2;color:var(--accent);font-weight:650}
    .nav-menu a[aria-current="page"]::after{content:"当前";font-size:11px;font-weight:500;opacity:.85}
    .nav-menu a:focus-visible{outline:2px solid #ebad36;outline-offset:1px}
  </style><div class="nav-wrap"><button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav-menu"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/></svg>切换页面</button><nav id="site-nav-menu" class="nav-menu" aria-label="lnzhou 学习空间页面列表"><div class="nav-menu-title">lnzhou 学习空间</div>${pages.map(p => {
    const active = p.key === current;
    return `<a href="${baseUrl}${p.path}" data-target="${p.key}"${active ? ' aria-current="page"' : ''}><span>${p.title}</span></a>`;
  }).join('')}</nav></div>`;
  document.body.appendChild(host);
  const navToggle = root.querySelector('.nav-toggle');
  const navMenu = root.querySelector('.nav-menu');
  const setMenuOpen = open => {
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    writeOpen(open);
  };
  if (readOpen()) setMenuOpen(true);
  navToggle.addEventListener('click', event => {
    event.stopPropagation();
    setMenuOpen(!navMenu.classList.contains('open'));
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (link.dataset.target === 'home') writeOpen(false);
      else writeOpen(true);
    });
  });
  document.addEventListener('pointerdown', event => {
    if (!event.composedPath().includes(host) && navMenu.classList.contains('open')) {
      setMenuOpen(false);
    }
  }, true);
  document.addEventListener('focusin', event => {
    if (!event.composedPath().includes(host) && navMenu.classList.contains('open')) {
      setMenuOpen(false);
    }
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
})();
