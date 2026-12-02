import { modules, screens, showcaseStats } from '../data/screens.js';
import { asset, pad } from '../utils/dom.js';
import { icon } from '../components/icons.js';

export function renderAbout() {
  return {
    title: 'About — Likers AMS UI/UX Showcase',
    html: `
      <div class="page about-page">
        <section class="about-hero">
          <div class="container about-hero-grid">
            <div>
              <p class="eyebrow" data-reveal><span class="eyebrow-mark"></span> About the project</p>
              <h1 data-reveal>A serious internal tool,<br /><span class="text-blue">designed to feel human.</span></h1>
            </div>
            <div class="about-hero-aside" data-reveal>
              <p>
                Likers AMS is a centralized attendance management platform for a fully remote
                workforce. This showcase presents the complete supplied design archive — not a
                functional attendance application.
              </p>
              <div class="about-hero-meta">
                <span>${icon('monitor')} Desktop web · 1440 × 900</span>
                <span>${icon('layers')} ${showcaseStats.screens} screen exports</span>
                <span>${icon('clock')} India Standard Time</span>
              </div>
            </div>
          </div>
        </section>

        <section class="container about-summary">
          <div class="about-summary-copy" data-reveal>
            <p class="eyebrow">The platform</p>
            <h2>Attendance, hours, leave, and administration in one calm workspace.</h2>
            <blockquote>
              “A centralized attendance management platform designed to simplify employee
              attendance, working hours, leave management, and administrative operations.”
            </blockquote>
          </div>
          <div class="about-facts" data-reveal>
            <div><span>Project</span><strong>Likers AMS</strong></div>
            <div><span>Organization</span><strong>Likers Software Solutions</strong></div>
            <div><span>Project type</span><strong>Attendance Management System</strong></div>
            <div><span>Primary users</span><strong>Employees &amp; Administrators</strong></div>
            <div><span>Design surface</span><strong>Desktop web</strong></div>
            <div><span>Design language</span><strong>Corporate / Modern</strong></div>
            <div><span>Design source</span><strong>Google Stitch exports</strong></div>
            <div><span>Showcase</span><strong>UI/UX presentation site</strong></div>
          </div>
        </section>

        <section class="section about-scope">
          <div class="container">
            <div class="section-heading split-heading">
              <div>
                <p class="eyebrow"><span class="eyebrow-mark"></span> Scope of the archive</p>
                <h2>What's inside the presentation.</h2>
              </div>
              <p class="section-aside">
                Every supplied screen is represented, grouped by the workflow it supports.
                The gallery, preview, and design system are all built around that source material.
              </p>
            </div>

            <div class="scope-grid">
              <div class="scope-card scope-card-large">
                <span class="scope-icon">${icon('grid')}</span>
                <strong>${pad(showcaseStats.screens)}</strong>
                <h3>Screen exports</h3>
                <p>Every screen folder found in the ZIP is presented with its actual rendered thumbnail and live HTML preview.</p>
              </div>
              <div class="scope-card">
                <span class="scope-icon">${icon('layers')}</span>
                <strong>${pad(showcaseStats.modules)}</strong>
                <h3>Modules</h3>
                <p>Authentication, employee workspace, attendance operations, scheduling, administration, and shared system states.</p>
              </div>
              <div class="scope-card">
                <span class="scope-icon">${icon('book')}</span>
                <strong>01</strong>
                <h3>Design system</h3>
                <p>Brand palette, exported tokens, typography, components, tables, icons, and foundations.</p>
              </div>
              <div class="scope-card">
                <span class="scope-icon">${icon('target')}</span>
                <strong>${pad(showcaseStats.plannedScreens)}</strong>
                <h3>Planned screens</h3>
                <p>The brief expected 20 screens. ${showcaseStats.screens} were present in the supplied archive; the missing export is not fabricated.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="section principles-section">
          <div class="container">
            <div class="section-heading split-heading">
              <div>
                <p class="eyebrow"><span class="eyebrow-mark"></span> Design principles</p>
                <h2>Clarity over surveillance.</h2>
              </div>
              <p class="section-aside">
                The system is built for remote work without turning work into a monitoring product.
                The interface explains rules plainly and keeps sensitive states understandable.
              </p>
            </div>
            <div class="principles-grid">
              <article class="principle-card">
                <span class="principle-index">01</span>
                <span class="principle-icon">${icon('shield')}</span>
                <h3>Privacy is visible</h3>
                <p>Only login, clock-in/out, breaks, and task time are tracked — and the interface says so.</p>
              </article>
              <article class="principle-card">
                <span class="principle-index">02</span>
                <span class="principle-icon">${icon('check-circle')}</span>
                <h3>Status always speaks</h3>
                <p>Every semantic colour is paired with a label or icon. Colour never carries meaning alone.</p>
              </article>
              <article class="principle-card">
                <span class="principle-index">03</span>
                <span class="principle-icon">${icon('target')}</span>
                <h3>One clear next action</h3>
                <p>Each screen gives the user a primary action, an honest escape route, and the context to choose.</p>
              </article>
              <article class="principle-card">
                <span class="principle-index">04</span>
                <span class="principle-icon">${icon('clock')}</span>
                <h3>Built around IST</h3>
                <p>Timestamps, reports, auto-close rules, and attendance days are all explicit about India Standard Time.</p>
              </article>
            </div>
          </div>
        </section>

        <section class="section archive-integrity">
          <div class="container">
            <div class="integrity-panel" data-reveal>
              <div class="integrity-main">
                <span class="integrity-icon">${icon('info')}</span>
                <div>
                  <p class="eyebrow">Archive integrity</p>
                  <h2>What was supplied is what you see.</h2>
                </div>
              </div>
              <div class="integrity-copy">
                <p>
                  The supplied ZIP contains <strong>${showcaseStats.screens} folders</strong>, each with one
                  <code>code.html</code> export. There are no PNG screenshots, component folders, or extra assets
                  inside the archive. The showcase renders its thumbnails from those HTML files and serves the
                  untouched HTML inside the preview.
                </p>
                <p>
                  A ${showcaseStats.plannedScreens}-screen brief was expected, but the ${showcaseStats.plannedScreens}th
                  export is not present. No screen was invented, no missing UI was drawn, and no original file
                  was modified to fill the gap.
                </p>
                <div class="integrity-tags">
                  <span>${icon('check')} Original files preserved</span>
                  <span>${icon('check')} Thumbnails rendered from source</span>
                  <span>${icon('check')} No AI-generated screens</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section about-modules">
          <div class="container">
            <div class="section-heading split-heading">
              <div>
                <p class="eyebrow"><span class="eyebrow-mark"></span> Module breakdown</p>
                <h2>${showcaseStats.screens} screens, sorted by real work.</h2>
              </div>
              <a class="btn btn-secondary" href="#/gallery">Browse the gallery ${icon('grid')}</a>
            </div>
            <div class="about-module-list">
              ${modules
                .map((module, index) => {
                  const moduleScreens = screens.filter((screen) => screen.module === module.id);
                  return `
                    <a class="about-module-row" href="#/gallery?module=${module.id}">
                      <span class="about-module-index">${pad(index + 1)}</span>
                      <span class="about-module-icon">${icon(module.icon)}</span>
                      <span class="about-module-copy">
                        <strong>${module.name}</strong>
                        <small>${module.description}</small>
                      </span>
                      <span class="about-module-count">${pad(moduleScreens.length)}</span>
                      ${icon('arrow-right')}
                    </a>
                  `;
                })
                .join('')}
            </div>
          </div>
        </section>

        <section class="section credits-section">
          <div class="container credits-grid">
            <div data-reveal>
              <p class="eyebrow"><span class="eyebrow-mark"></span> Credits</p>
              <h2>Designed by Likers.<br />Presented for the people building it.</h2>
              <p class="credits-copy">
                This presentation is intended for clients, developers, testers, and management
                reviewing the Likers AMS design direction. Screen designs were exported from
                Google Stitch; the showcase application is a separate presentation layer.
              </p>
              <a class="btn btn-primary" href="#/gallery">Explore all screens ${icon('arrow-right')}</a>
            </div>
            <div class="credits-card" data-reveal>
              <div class="credits-logo">
                <img src="${asset('logo/logo-mark.png')}" alt="Likers logo" width="120" height="92" />
              </div>
              <dl>
                <div><dt>Organization</dt><dd>Likers Software Solutions</dd></div>
                <div><dt>Project</dt><dd>Likers AMS</dd></div>
                <div><dt>Showcase type</dt><dd>UI/UX design presentation</dd></div>
                <div><dt>Year</dt><dd>2026</dd></div>
              </dl>
              <p class="credits-foot">Internal Workforce Portal · IST (UTC+05:30)</p>
            </div>
          </div>
        </section>
      </div>
    `,
    mount() {},
  };
}
