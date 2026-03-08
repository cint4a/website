// ============================================================
// main.js — App bootstrap, router, global state
// ============================================================
import { renderNavbar, initNavbar } from './components/Navbar.js?v=5';
import { addRoute, initRouter, getCurrentRoute } from './router.js?v=5';
import { renderDashboard } from './pages/Dashboard.js';
import { renderRuangAhli } from './pages/RuangAhli.js';
import { renderHotline } from './pages/Hotline.js';
import { renderModulNakBundo } from './pages/ModulNakBundo.js';
import { renderBantuan } from './pages/Bantuan.js';
import { showDonationModal } from './components/DonationModal.js';

// ---- App Shell ----
function renderAppShell() {
    const app = document.getElementById('app');
    const route = getCurrentRoute() || '/';

    app.innerHTML = `
    ${renderNavbar(route)}
    <main class="main-content">
      <div id="page-content" class="fade-in"></div>
    </main>
  `;

    initNavbar();
}


// ---- Register Routes ----
addRoute('/', (container) => renderDashboard(container));
addRoute('/ruang-ahli', (container) => renderRuangAhli(container));
addRoute('/hotline', (container) => renderHotline(container));
addRoute('/modul', (container) => renderModulNakBundo(container));
addRoute('/bantuan', (container) => renderBantuan(container));

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    renderAppShell();
    initRouter();
});

// ---- Re-render on language change ----
window.addEventListener('langchange', () => {
    const route = getCurrentRoute();
    renderAppShell();
    initRouter();
});

// ---- Global donate handler (from map popups) ----
window.addEventListener('donate-nagari', async (e) => {
    const nagariId = e.detail;
    try {
        const res = await fetch('./public/data/nagari.geojson');
        const data = await res.json();
        const feature = data.features.find(f => f.properties.id === nagariId);
        if (feature) {
            showDonationModal(feature.properties);
        }
    } catch (err) {
        console.error('Failed to load nagari data for donation:', err);
    }
});
