import { navbar, initNavbar, markRouteProgress } from './components/navbar.js';
import { siteFooter } from './components/footer.js';
import { renderHome } from './pages/home.js';
import { renderGallery } from './pages/gallery.js';
import { renderDesignSystem } from './pages/designSystem.js';
import { renderAbout } from './pages/about.js';
import { renderScreenPreview } from './pages/preview.js';
import {
  initImageLoading,
  initReveal,
  prefersReducedMotion,
} from './utils/dom.js';

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return { path: path || '/', params: new URLSearchParams(queryPart) };
}

function renderNotFound() {
  return {
    title: 'Page not found — Likers AMS',
    html: `
      <div class="page not-found-page">
        <div class="container not-found">
          <span class="not-found-code">404 / Archive</span>
          <h1>This page isn't part of the showcase.</h1>
          <p>The design archive, gallery, design system, and project notes are all still one click away.</p>
          <div class="not-found-actions">
            <a class="btn btn-primary" href="#/gallery">Open the gallery</a>
            <a class="btn btn-secondary" href="#/">Return home</a>
          </div>
        </div>
      </div>
    `,
    mount() {},
  };
}

function resolvePage(path, params) {
  if (path === '/' || path === '') return renderHome();
  if (path === '/gallery' || path === '/gallery/') return renderGallery(params);
  if (path === '/design-system' || path === '/design-system/') return renderDesignSystem();
  if (path === '/about' || path === '/about/') return renderAbout();

  const screenMatch = path.match(/^\/screen\/([a-z0-9-]+)\/?$/);
  if (screenMatch) return renderScreenPreview(screenMatch[1], params);

  return renderNotFound();
}

function applyPage(path, params, { transition = true } = {}) {
  const app = document.getElementById('app');
  if (!app) return;
  const page = resolvePage(path, params);

  const update = () => {
    app.innerHTML = `
      <div class="site-shell">
        ${navbar(path)}
        <main id="main" tabindex="-1">
          ${page.html}
        </main>
        ${siteFooter()}
      </div>
    `;

    document.title = page.title || 'Likers AMS — UI/UX Showcase';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    initNavbar();
    initImageLoading(document);
    initReveal(document);
    page.mount?.(app);
    document.dispatchEvent(new CustomEvent('showcase:route'));
    markRouteProgress();
  };

  if (transition && document.startViewTransition && !prefersReducedMotion()) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

export function initRouter() {
  const onRoute = () => {
    const { path, params } = parseRoute();
    applyPage(path, params);
  };

  window.addEventListener('hashchange', onRoute);

  const { hash } = window.location;
  if (!hash) {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/`);
  }

  // Initial render without a view transition; subsequent navigation animates.
  const { path, params } = parseRoute();
  applyPage(path, params, { transition: false });
}
