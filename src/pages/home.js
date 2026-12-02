import { modules, screens, showcaseStats, getScreen } from '../data/screens.js';
import { asset, pad } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { screenCard } from '../components/screenCard.js';

export function renderHome() {
  const heroMain = getScreen('admin-dashboard');
  const heroBackOne = getScreen('employee-dashboard');
  const heroBackTwo = getScreen('login');
  const featured = ['employee-dashboard', 'admin-dashboard', 'attendance-records', 'weekly-planner', 'reports', 'system-dialogs']
    .map(getScreen)
    .filter(Boolean);

  return {
    title: 'Likers AMS — UI/UX Showcase',
    html: `
      <div class="page home-page">
        <section class="hero">
          <div class="hero-grid-bg" aria-hidden="true"></div>
          <div class="container hero-grid">
            <div class="hero-copy">
              <p class="eyebrow hero-eyebrow" data-reveal>
                <span class="eyebrow-mark"></span>
                UI/UX design archive · 2026
              </p>
              <h1 data-reveal>
                Designing a <span class="text-blue">smarter attendance</span>
                management experience.
              </h1>
              <p class="hero-lede" data-reveal>
                Explore the complete UI/UX design system of Likers AMS, featuring
                ${showcaseStats.screens} carefully designed screens for employees, administrators,
                and authentication workflows.
              </p>
              <div class="hero-actions" data-reveal>
                <a class="btn btn-primary" href="#/gallery">
                  Explore all screens
                  ${icon('arrow-right')}
                </a>
                <a class="btn btn-secondary" href="#/design-system">
                  View design system
                  ${icon('layers')}
                </a>
              </div>
              <div class="hero-signature" data-reveal>
                <span class="signature-logo">
                  <img src="${asset('logo/logo-mark.png')}" alt="" width="54" height="41" aria-hidden="true" />
                </span>
                <span>
                  <strong>Likers Software Solutions</strong>
                  <small>Attendance Management System · IST (UTC+05:30)</small>
                </span>
              </div>
            </div>

            <div class="hero-art" aria-label="Selected screens from the Likers AMS design archive" data-reveal>
              <div class="hero-back hero-back-one">
                <div class="browser-frame browser-frame-mini">
                  <div class="browser-bar">
                    <span class="browser-dots"><i></i><i></i><i></i></span>
                    <span>Employee workspace</span>
                  </div>
                  <img src="${asset(heroBackOne.screenshot)}" alt="" width="1440" height="900" />
                </div>
              </div>
              <div class="hero-back hero-back-two">
                <div class="browser-frame browser-frame-mini">
                  <div class="browser-bar">
                    <span class="browser-dots"><i></i><i></i><i></i></span>
                    <span>Authentication</span>
                  </div>
                  <img src="${asset(heroBackTwo.screenshot)}" alt="" width="1440" height="900" />
                </div>
              </div>
              <div class="hero-main">
                <div class="browser-frame">
                  <div class="browser-bar">
                    <span class="browser-dots"><i></i><i></i><i></i></span>
                    <span class="browser-address">likers-ams / admin / dashboard</span>
                    <span class="browser-live"><i></i> Live export</span>
                  </div>
                  <img src="${asset(heroMain.screenshot)}" alt="Admin dashboard screen from Likers AMS" width="1440" height="900" />
                </div>
              </div>
              <div class="hero-float hero-float-count">
                <strong>${pad(showcaseStats.screens)}</strong>
                <span>screen exports<br />in the archive</span>
              </div>
              <div class="hero-float hero-float-module">
                <span class="float-dot"></span>
                <span>${pad(showcaseStats.modules)} product modules</span>
              </div>
            </div>
          </div>
        </section>

        <section class="archive-band">
          <div class="container">
            <div class="archive-stats">
              <div class="archive-stat">
                <span class="stat-label">Screens in archive</span>
                <strong>${pad(showcaseStats.screens)}</strong>
                <span class="stat-note">of ${showcaseStats.plannedScreens} expected</span>
              </div>
              <div class="archive-stat">
                <span class="stat-label">Product modules</span>
                <strong>${pad(showcaseStats.modules)}</strong>
                <span class="stat-note">one connected system</span>
              </div>
              <div class="archive-stat">
                <span class="stat-label">Design language</span>
                <strong>01</strong>
                <span class="stat-note">calm enterprise SaaS</span>
              </div>
              <div class="archive-stat">
                <span class="stat-label">Source fidelity</span>
                <strong>100<span class="stat-unit">%</span></strong>
                <span class="stat-note">original exports preserved</span>
              </div>
            </div>
            <div class="archive-check">
              <span class="archive-check-icon">${icon('info')}</span>
              <p>
                <strong>Archive check:</strong> ${showcaseStats.screens} screen folders were present in the supplied ZIP.
                The ${showcaseStats.plannedScreens}th expected export was not included, so no screen has been invented to fill the gap.
              </p>
              <a href="#/about" class="text-link">Read archive notes ${icon('arrow-right')}</a>
            </div>
          </div>
        </section>

        <section class="section modules-section">
          <div class="container">
            <div class="section-heading split-heading">
              <div>
                <p class="eyebrow"><span class="eyebrow-mark"></span> The system map</p>
                <h2>Six modules. One connected workspace.</h2>
              </div>
              <p class="section-aside">
                Each screen belongs to a real part of the attendance workflow — from the first
                sign-in to the audit trail behind an edited record.
              </p>
            </div>

            <div class="module-grid">
              ${modules
                .map((module, index) => {
                  const moduleScreens = screens.filter((screen) => screen.module === module.id);
                  const preview = moduleScreens[0];
                  return `
                    <a class="module-card" href="#/gallery?module=${module.id}" data-reveal>
                      <div class="module-card-top">
                        <span class="module-index">${pad(index + 1)}</span>
                        <span class="module-count">${pad(moduleScreens.length)} ${moduleScreens.length === 1 ? 'screen' : 'screens'}</span>
                      </div>
                      <div class="module-card-image">
                        ${preview ? `<img src="${asset(preview.screenshot)}" alt="" width="1440" height="900" loading="lazy" decoding="async" data-load-image />` : ''}
                        <span class="module-card-view">${icon('arrow-up-right')}</span>
                      </div>
                      <div class="module-card-copy">
                        <h3>${module.name}</h3>
                        <p>${module.description}</p>
                        <span class="module-card-link">View module ${icon('arrow-right')}</span>
                      </div>
                    </a>
                  `;
                })
                .join('')}
            </div>
          </div>
        </section>

        <section class="section featured-section">
          <div class="container">
            <div class="section-heading split-heading">
              <div>
                <p class="eyebrow"><span class="eyebrow-mark"></span> Selected work</p>
                <h2>Start with the screens that tell the story.</h2>
              </div>
              <a class="btn btn-secondary" href="#/gallery">
                Open full gallery
                ${icon('grid')}
              </a>
            </div>
            <div class="screen-grid featured-grid">
              ${featured.map((screen) => screenCard(screen, { featured: true })).join('')}
            </div>
          </div>
        </section>

        <section class="section design-band-section">
          <div class="container">
            <div class="design-band" data-reveal>
              <div class="design-band-copy">
                <p class="eyebrow eyebrow-inverse"><span class="eyebrow-mark"></span> Design system</p>
                <h2>The calm system beneath the screens.</h2>
                <p>
                  A precise enterprise language built on Inter, slate neutrals, soft 12px surfaces,
                  and status colours that always arrive with a word and an icon.
                </p>
                <div class="design-band-actions">
                  <a class="btn btn-blue" href="#/design-system">
                    Explore the design system
                    ${icon('arrow-right')}
                  </a>
                  <span class="design-band-note">Official brand blue · #027AFD</span>
                </div>
              </div>
              <div class="design-swatches" aria-label="Design system preview">
                <div class="swatch swatch-blue" style="--swatch: #027AFD"><span>027AFD</span></div>
                <div class="swatch swatch-indigo" style="--swatch: #4F46E5"><span>4F46E5</span></div>
                <div class="swatch swatch-ink" style="--swatch: #0F172A"><span>0F172A</span></div>
                <div class="swatch swatch-line" style="--swatch: #E2E8F0"><span>E2E8F0</span></div>
                <div class="swatch swatch-paper" style="--swatch: #F8FAFC"><span>F8FAFC</span></div>
              </div>
              <div class="design-specimen">
                <div class="specimen-top">
                  <span class="specimen-label">Inter / Interface</span>
                  <span class="specimen-meta">14 / 20 · 400</span>
                </div>
                <p class="specimen-display">Aa</p>
                <div class="specimen-type-row">
                  <span class="specimen-heading">Headline</span>
                  <span class="specimen-body">Body copy stays crisp at dense table sizes.</span>
                </div>
                <div class="specimen-controls">
                  <span class="fake-button">Primary action</span>
                  <span class="fake-badge"><i></i> Working</span>
                  <span class="fake-input">Search anything…</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section project-section">
          <div class="container project-grid">
            <div class="project-intro" data-reveal>
              <p class="eyebrow"><span class="eyebrow-mark"></span> Project information</p>
              <h2>A remote-first attendance platform, designed for clarity.</h2>
              <p>
                “A centralized attendance management platform designed to simplify employee
                attendance, working hours, leave management, and administrative operations.”
              </p>
              <a class="text-link" href="#/about">More about the project ${icon('arrow-right')}</a>
            </div>
            <div class="project-facts" data-reveal>
              <div class="project-fact">
                <span>Project</span>
                <strong>Likers AMS</strong>
              </div>
              <div class="project-fact">
                <span>Organization</span>
                <strong>Likers Software Solutions</strong>
              </div>
              <div class="project-fact">
                <span>Project type</span>
                <strong>Attendance Management System</strong>
              </div>
              <div class="project-fact">
                <span>Design surface</span>
                <strong>Desktop web · 1440 × 900</strong>
              </div>
              <div class="project-fact">
                <span>Archive source</span>
                <strong>Google Stitch HTML exports</strong>
              </div>
              <div class="project-fact">
                <span>Presentation</span>
                <strong>Design showcase · 2026</strong>
              </div>
            </div>
          </div>
        </section>

        <section class="container closing-cta" data-reveal>
          <div class="closing-cta-inner">
            <div>
              <p class="eyebrow"><span class="eyebrow-mark"></span> Browse the archive</p>
              <h2>Every supplied screen, exactly as designed.</h2>
            </div>
            <a class="btn btn-primary" href="#/gallery">
              Explore all ${showcaseStats.screens} screens
              ${icon('arrow-right')}
            </a>
          </div>
        </section>
      </div>
    `,
    mount() {
      // The home page is intentionally light on behaviour: reveal and image loading are global.
    },
  };
}
