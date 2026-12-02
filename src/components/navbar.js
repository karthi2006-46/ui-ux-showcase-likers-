import { asset } from '../utils/dom.js';
import { icon } from './icons.js';

const links = [
  { label: 'Home', href: '#/', match: 'home' },
  { label: 'Gallery', href: '#/gallery', match: 'gallery' },
  { label: 'Design System', href: '#/design-system', match: 'design-system' },
  { label: 'About', href: '#/about', match: 'about' },
];

export function navbar(path = '/') {
  const active =
    path === '/'
      ? 'home'
      : path.startsWith('/gallery') || path.startsWith('/screen/')
        ? 'gallery'
        : path.startsWith('/design-system')
          ? 'design-system'
          : path.startsWith('/about')
            ? 'about'
            : '';

  return `
    <header class="site-header" data-site-header>
      <div class="route-progress" data-route-progress aria-hidden="true"></div>
      <div class="nav-shell container">
        <a class="brand" href="#/" aria-label="Likers AMS UI/UX Showcase — home">
          <span class="brand-logo">
            <img src="${asset('logo/logo-mark.png')}" alt="Likers" width="72" height="55" />
          </span>
          <span class="brand-divider" aria-hidden="true"></span>
          <span class="brand-copy">
            <span class="brand-ams">AMS</span>
            <span class="brand-sub">UI/UX Showcase</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${links
            .map(
              (link) => `
              <a class="nav-link ${active === link.match ? 'is-active' : ''}" href="${link.href}" ${active === link.match ? 'aria-current="page"' : ''}>
                ${link.label}
              </a>`,
            )
            .join('')}
        </nav>

        <div class="nav-actions">
          <a class="btn btn-primary btn-sm nav-cta" href="#/gallery">
            Explore designs
            ${icon('arrow-up-right')}
          </a>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
            <span class="menu-toggle-icon" data-menu-icon>${icon('menu')}</span>
          </button>
        </div>
      </div>

      <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
        <div class="mobile-menu-inner container">
          <nav class="mobile-nav" aria-label="Mobile navigation">
            ${links
              .map(
                (link, index) => `
                <a class="mobile-nav-link ${active === link.match ? 'is-active' : ''}" href="${link.href}" ${active === link.match ? 'aria-current="page"' : ''}>
                  <span class="mobile-nav-index">${String(index + 1).padStart(2, '0')}</span>
                  <span>${link.label}</span>
                  ${icon('arrow-up-right')}
                </a>`,
              )
              .join('')}
          </nav>
          <div class="mobile-menu-footer">
            <p>Likers Software Solutions</p>
            <span>Attendance Management System · 2026</span>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function initNavbar() {
  const header = document.querySelector('[data-site-header]');
  if (!header) return;

  const toggle = header.querySelector('[data-menu-toggle]');
  const menu = header.querySelector('[data-mobile-menu]');
  const menuIcon = header.querySelector('[data-menu-icon]');

  const setOpen = (open) => {
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menu) menu.hidden = !open;
    if (menuIcon) menuIcon.innerHTML = icon(open ? 'close' : 'menu');
    document.body.classList.toggle('menu-open', open);
    if (open) {
      window.setTimeout(() => menu?.querySelector('a')?.focus(), 40);
    }
  };

  toggle?.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  const onKeyDown = (event) => {
    if (!document.body.contains(header)) {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
      return;
    }
    if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  };

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  document.addEventListener('keydown', onKeyDown);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function markRouteProgress() {
  const bar = document.querySelector('[data-route-progress]');
  if (!bar) return;
  bar.classList.remove('is-active');
  // Force animation restart without a visible delay.
  void bar.offsetWidth;
  bar.classList.add('is-active');
  window.setTimeout(() => bar.classList.remove('is-active'), 650);
}
