// ============================================================
// Navbar.js — Top navigation bar
// ============================================================
import { t, getLang, setLang } from '../utils/i18n.js';

const links = [
  { route: '/', icon: '🗺️', key: 'nav.dashboard' },
  { route: '/ruang-ahli', icon: '🎓', key: 'nav.ruangahli' },
  { route: '/hotline', icon: '📞', key: 'nav.hotline', badge: 12 },
  { route: '/modul', icon: '📚', key: 'nav.modul' },
  { route: '/bantuan', icon: '💰', key: 'nav.bantuan' },
];

export function renderNavbar(activeRoute) {
  const lang = getLang();

  const linksHtml = links.map(link => {
    const isActive = (activeRoute || '/') === link.route;
    const badge = link.badge ? `<span class="badge" style="background:var(--status-danger);color:white;font-size:0.6rem;padding:2px 6px;border-radius:10px;margin-left:4px;font-weight:bold;">${link.badge}</span>` : '';
    return `
        <a class="nav-link ${isActive ? 'active' : ''}" data-route="${link.route}" href="#${link.route}">
          <span>${t(link.key)}</span>
          ${badge}
        </a>
        `;
  }).join('');

  return `
  <nav class="navbar" id="navbar">
    <div class="navbar-brand">
      <button class="hamburger-btn" id="hamburger-btn" aria-label="Menu">☰</button>
      <div class="navbar-logo-text">SIGAB</div>
      <div style="margin-left:8px;" class="navbar-brand-text">
        <div class="navbar-title" style="display:none;">${t('app.title')}</div>
        <div class="navbar-subtitle">${t('app.subtitle')}</div>
      </div>
    </div>
      <div class="navbar-links">
        ${linksHtml}
      </div>
      <div class="navbar-actions">
        <button class="btn btn-orange d-none-mobile" style="border-radius: 20px; padding: 8px 20px; margin-right: 12px;">Daftar Sekarang</button>
        <div class="lang-toggle" style="display:none;">
          <button class="lang-btn ${lang === 'id' ? 'active' : ''}" data-lang="id">ID</button>
          <button class="lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        </div>
        <button class="notification-btn" aria-label="Notifications" style="display:none;">
          🔔
          <span class="notification-badge"></span>
        </button>
      </div>
    </nav>
  `;
}

export function initNavbar() {
  // Language toggle
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.lang);
    });
  });

  // Hamburger toggle
  const hamburger = document.getElementById('hamburger-btn');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const sidebar = document.querySelector('.sidebar');
      const backdrop = document.querySelector('.sidebar-backdrop');
      sidebar?.classList.toggle('open');
      backdrop?.classList.toggle('active');
    });
  }
}
