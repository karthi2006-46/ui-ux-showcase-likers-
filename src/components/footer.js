import { modules, screens } from '../data/screens.js';
import { icon } from './icons.js';
import { pad } from '../utils/dom.js';

export function siteFooter() {
  const year = new Date().getFullYear();

  return `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-brand">
          <a class="brand footer-brand-lockup" href="#/" aria-label="Likers AMS showcase home">
            <span class="brand-copy">
              <span class="brand-ams">Likers AMS</span>
              <span class="brand-sub">UI/UX Showcase</span>
            </span>
          </a>
          <p>
            A design presentation for the Likers AMS attendance management platform —
            built for employees, administrators, and the people who support them.
          </p>
          <span class="footer-meta">Likers Software Solutions · 2026</span>
        </div>

        <div class="footer-column">
          <h2>Explore</h2>
          <a href="#/">Home</a>
          <a href="#/gallery">All screens <span>${pad(screens.length)}</span></a>
          <a href="#/design-system">Design system</a>
          <a href="#/about">About the project</a>
        </div>

        <div class="footer-column">
          <h2>Modules</h2>
          ${modules
            .slice(0, 5)
            .map(
              (module) =>
                `<a href="#/gallery?module=${module.id}">${module.name}<span>${String(
                  screens.filter((screen) => screen.module === module.id).length,
                ).padStart(2, '0')}</span></a>`,
            )
            .join('')}
        </div>

        <div class="footer-note">
          <span class="footer-note-icon">${icon('spark')}</span>
          <p>
            Every preview is rendered from the original Stitch export.
            No screens were redrawn or replaced.
          </p>
          <a class="text-link" href="#/about">Archive notes ${icon('arrow-right')}</a>
        </div>
      </div>

      <div class="container footer-bottom">
        <p>© ${year} Likers Software Solutions. Internal design presentation.</p>
        <p>19 supplied screen exports · 1 design system · IST (UTC+05:30)</p>
      </div>
    </footer>
  `;
}
