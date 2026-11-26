const OG_IMAGE = 'https://ah-eisa.com/assets/images/ah-eisa-og.png';

const HEADER_HTML = `
  <div class="progress" id="progress" aria-hidden="true"></div>
  <div class="header-inner">
    <div class="brand">
      <a href="/" title="Ahmed Eisa - Home">
        <span class="brand-mark">AE</span>
        <div>
          <span class="name">Ahmed Eisa</span>
          <span class="role">Investment Portfolio &amp; Wealth</span>
        </div>
      </a>
    </div>
    <nav class="nav" aria-label="Primary">
      <a href="/">Home</a>
      <a href="/about">Profile</a>
      <a href="/experience">Experience</a>
      <a href="/projects">Selected Work</a>
      <a href="/certifications">Credentials</a>
      <a href="/insights">Insights</a>
      <a href="/contact">Contact</a>
      <a class="nav-cv" href="/assets/pdf/Ahmed_Eisa_CV.pdf" target="_blank" rel="noopener">Download CV</a>
      <button class="theme-toggle" id="themeToggle" aria-label="Toggle light and dark theme" title="Toggle theme">&#9680;</button>
    </nav>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">&#9776;</button>
  </div>
  <div class="mobile-menu" id="mobileMenu">
    <a href="/">Home</a>
    <a href="/about">Profile</a>
    <a href="/experience">Experience</a>
    <a href="/projects">Selected Work</a>
    <a href="/certifications">Credentials</a>
    <a href="/insights">Insights</a>
    <a href="/contact">Contact</a>
    <a class="m-cta" href="/assets/pdf/Ahmed_Eisa_CV.pdf" target="_blank" rel="noopener">Download CV</a>
    <button class="theme-toggle" id="themeToggleMobile" aria-label="Toggle light and dark theme">Toggle theme</button>
  </div>`;

const FOOTER_HTML = `
  <div class="footer-inner">
    <div class="footer-left">
      <div class="footer-brand-row">
        <span class="brand-mark footer-mark">AE</span>
        <div>
          <div class="footer-title">Ahmed Eisa</div>
          <div class="footer-sub">Investment Portfolio &amp; Wealth Management &middot; Abu Dhabi, UAE</div>
        </div>
      </div>
      <div class="footer-avail"><span class="avail-dot"></span>Abu Dhabi, UAE &middot; &copy; <span id="year"></span></div>
    </div>
    <div class="footer-links">
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="/disclaimer">Disclaimer</a>
      <a href="mailto:Ahmed.eisa.2009@gmail.com">Email</a>
      <a href="https://linkedin.com/in/ahmedeisa85" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </div>`;

(function initShell(){
  try { ['gh_token','netlify-cms-user'].forEach(key=>localStorage.removeItem(key)); } catch (_) {}

  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if (h) { h.className = 'site'; h.innerHTML = HEADER_HTML; }
  if (f) { f.className = 'site'; f.innerHTML = FOOTER_HTML; }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const cleanHref = href.replace(/\/$/, '') || '/';
    if (cleanHref === currentPath || (currentPath.startsWith('/insights') && cleanHref === '/insights')) {
      a.classList.add('active');
    }
  });

  function setMeta(prop, content, attr = 'property') {
    if (document.querySelector(`meta[${attr}="${prop}"]`)) return;
    const el = document.createElement('meta');
    el.setAttribute(attr, prop);
    el.setAttribute('content', content);
    document.head.appendChild(el);
  }
  const title = document.title;
  const desc = document.querySelector('meta[name="description"]')?.content || '';
  const canonicalUrl = document.querySelector('link[rel="canonical"]')?.href || window.location.origin + window.location.pathname;
  setMeta('og:title', title);
  setMeta('og:description', desc);
  setMeta('og:image', OG_IMAGE);
  setMeta('og:type', 'website');
  setMeta('og:url', canonicalUrl);
  setMeta('twitter:card', 'summary_large_image', 'name');
  setMeta('twitter:title', title, 'name');
  setMeta('twitter:description', desc, 'name');
  setMeta('twitter:image', OG_IMAGE, 'name');

  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('active');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  const applyTheme = t => {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (_) {}
  };
  applyTheme((() => { try { return localStorage.getItem('theme') || 'light'; } catch (_) { return 'light'; } })());
  const toggle = () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  document.getElementById('themeToggle')?.addEventListener('click', toggle);
  document.getElementById('themeToggleMobile')?.addEventListener('click', toggle);

  // Scroll progress bar & subtle scrolled header state
  const progress = document.getElementById('progress');
  const onScroll = () => {
    const sy = window.scrollY || document.documentElement.scrollTop;
    if (h) h.classList.toggle('scrolled', sy > 10);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, (sy / max) * 100) : 0) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
