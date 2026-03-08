// ============================================================
// Sidebar.js — Left sidebar navigation
// ============================================================
import { t } from '../utils/i18n.js';

const links = [
    { route: '/', icon: '🗺️', key: 'nav.dashboard' },
    { route: '/ruang-ahli', icon: '🎓', key: 'nav.ruangahli' },
    { route: '/hotline', icon: '📞', key: 'nav.hotline', badge: 12 },
    { route: '/modul', icon: '📚', key: 'nav.modul' },
    { route: '/bantuan', icon: '💰', key: 'nav.bantuan' },
];

export function renderSidebar(activeRoute) {
    const linksHtml = links.map(link => {
        const isActive = (activeRoute || '/') === link.route;
        const badge = link.badge ? `<span class="badge">${link.badge}</span>` : '';
        return `
      <a class="sidebar-link ${isActive ? 'active' : ''}" data-route="${link.route}" href="#${link.route}">
        <span class="icon">${link.icon}</span>
        <span class="label">${t(link.key)}</span>
        ${badge}
      </a>
    `;
    }).join('');

    return `
    <aside class="sidebar" id="sidebar">
      ${linksHtml}
      <div class="sidebar-footer">
        <p>SIGAB v1.0 MVP</p>
        <p>© 2026 SIGAB Platform</p>
      </div>
    </aside>
    <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
  `;
}

export function initSidebar() {
    // Close sidebar on mobile when clicking backdrop
    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
        backdrop.addEventListener('click', () => {
            document.querySelector('.sidebar')?.classList.remove('open');
            backdrop.classList.remove('active');
        });
    }

    // Close sidebar on mobile when clicking a link
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                document.querySelector('.sidebar')?.classList.remove('open');
                document.querySelector('.sidebar-backdrop')?.classList.remove('active');
            }
        });
    });
}
