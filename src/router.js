// ============================================================
// router.js — Simple hash-based SPA router
// ============================================================

const routes = {};
let currentRoute = null;

export function addRoute(path, handler) {
    routes[path] = handler;
}

export function navigate(path) {
    window.location.hash = path;
}

export function getCurrentRoute() {
    return currentRoute;
}

function resolveRoute() {
    const hash = window.location.hash.slice(1) || '/';
    currentRoute = hash;

    const container = document.getElementById('page-content');
    if (!container) return;

    // Fade out
    container.classList.remove('fade-in');
    container.style.opacity = '0';

    setTimeout(() => {
        const handler = routes[hash] || routes['/'];
        if (handler) {
            handler(container);
        }
        // Fade in
        container.style.opacity = '';
        container.classList.add('fade-in');

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            const href = link.getAttribute('data-route');
            link.classList.toggle('active', href === hash);
        });
    }, 100);
}

export function initRouter() {
    window.addEventListener('hashchange', resolveRoute);
    resolveRoute();
}
