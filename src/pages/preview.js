import {
  adjacentScreens,
  getModule,
  getScreen,
  screens,
  screenIndex,
} from '../data/screens.js';
import { asset, escapeHTML, pad, toast } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { screenRail } from '../components/screenCard.js';

export function renderScreenPreview(id, params) {
  const screen = getScreen(id);
  if (!screen) {
    return {
      title: 'Screen not found — Likers AMS',
      html: `
        <div class="page not-found-page">
          <div class="container not-found">
            <span class="not-found-code">404 / Screen</span>
            <h1>That screen isn't in the archive.</h1>
            <p>The requested design could not be found. Browse the full gallery to continue exploring Likers AMS.</p>
            <a class="btn btn-primary" href="#/gallery">Back to gallery ${icon('arrow-right')}</a>
          </div>
        </div>
      `,
      mount() {},
    };
  }

  const module = getModule(screen.module);
  const index = screenIndex(screen.id) + 1;
  const { previous, next } = adjacentScreens(screen.id);
  const sourceHref = asset(`designs/${screen.dir}/code.html`);
  const backHref = sessionStorage.getItem('gallery-return') || '#/gallery';
  const retainScreenshot = params?.get('view') === 'screenshot';

  return {
    title: `${screen.title} — Likers AMS UI/UX Showcase`,
    html: `
      <div class="page preview-page" data-screen-id="${screen.id}">
        <section class="preview-header">
          <div class="container">
            <div class="preview-breadcrumb">
              <a href="${escapeHTML(backHref)}" data-gallery-back>${icon('arrow-left')} Back to gallery</a>
              <span class="breadcrumb-sep">/</span>
              <span>${module?.name}</span>
              <span class="breadcrumb-sep">/</span>
              <span>Screen ${pad(index)} of ${pad(screens.length)}</span>
            </div>

            <div class="preview-title-row">
              <div>
                <p class="eyebrow"><span class="eyebrow-mark"></span> ${module?.name}</p>
                <h1>${screen.title}</h1>
                <p class="preview-lede">${screen.description}</p>
              </div>
              <div class="preview-header-nav" aria-label="Screen navigation">
                <a class="btn btn-secondary btn-icon-label" href="#/screen/${previous.id}" aria-label="Previous screen: ${previous.title}">
                  ${icon('arrow-left')}
                  <span>Previous</span>
                </a>
                <a class="btn btn-secondary btn-icon-label" href="#/screen/${next.id}" aria-label="Next screen: ${next.title}">
                  <span>Next</span>
                  ${icon('arrow-right')}
                </a>
                <a class="btn btn-primary btn-icon" href="${sourceHref}" target="_blank" rel="noopener" aria-label="Open ${screen.title} in a new tab" title="Open original export in a new tab">
                  ${icon('external')}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section class="preview-workspace">
          <div class="container preview-layout">
            <div class="preview-main">
              <div class="preview-stage" data-preview-stage data-mode="prototype">
                <div class="preview-stage-bar">
                  <div class="preview-mode-tabs" role="tablist" aria-label="Preview mode">
                    <button class="preview-mode-tab is-active" type="button" role="tab" aria-selected="true" data-view-mode="prototype">
                      ${icon('monitor')} Prototype
                    </button>
                    <button class="preview-mode-tab" type="button" role="tab" aria-selected="false" data-view-mode="static">
                      ${icon('file-text')} Screenshot
                    </button>
                  </div>
                  <div class="preview-stage-actions">
                    <span class="live-indicator"><i></i> Live export</span>
                    <a class="stage-icon-button" href="${sourceHref}" target="_blank" rel="noopener" aria-label="Open source HTML in a new tab" title="Open source HTML">
                      ${icon('external')}
                    </a>
                    <button class="stage-icon-button" type="button" aria-label="Enter fullscreen preview" title="Fullscreen" data-preview-fullscreen>
                      ${icon('maximize')}
                    </button>
                  </div>
                </div>

                <div class="preview-browser">
                  <div class="preview-browser-bar">
                    <span class="browser-dots"><i></i><i></i><i></i></span>
                    <span class="preview-address">
                      <span class="address-lock">${icon('shield')}</span>
                      likers-ams.local/${screen.dir.replaceAll('_', '/')}
                    </span>
                    <span class="preview-browser-meta">1440 × 900</span>
                  </div>

                  <div class="preview-viewport">
                    <div class="preview-scroll" data-preview-scroll>
                      <div class="preview-sizer" data-preview-sizer>
                        <div class="preview-canvas" data-preview-canvas>
                          <iframe
                            src="${sourceHref}"
                            title="${screen.title} live design preview"
                            width="1440"
                            height="900"
                            loading="eager"
                            data-preview-frame
                          ></iframe>
                        </div>
                      </div>
                      <div class="preview-fallback" data-preview-fallback hidden>
                        <img src="${asset(screen.screenshot)}" alt="${screen.title} static screenshot preview" width="1440" height="900" />
                        <span class="static-caption">Static screenshot · rendered from the original export</span>
                      </div>
                    </div>

                    <div class="preview-loading" data-preview-loading>
                      <span class="preview-spinner" aria-hidden="true"></span>
                      <strong>Rendering the original export</strong>
                      <span>Loading HTML, fonts, and icons…</span>
                    </div>

                    <div class="preview-error" data-preview-error hidden>
                      <span class="preview-error-icon">${icon('alert')}</span>
                      <strong>The live preview could not finish loading.</strong>
                      <p>The source export is still available. You can retry, open it in a new tab, or switch to the static screenshot.</p>
                      <div class="preview-error-actions">
                        <button class="btn btn-primary btn-sm" type="button" data-preview-retry>Retry preview</button>
                        <button class="btn btn-secondary btn-sm" type="button" data-view-mode="static">View screenshot</button>
                      </div>
                    </div>

                    <div class="zoom-dock" data-zoom-dock aria-label="Preview zoom controls">
                      <button class="zoom-button" type="button" aria-label="Zoom out" data-zoom="out">${icon('minus')}</button>
                      <button class="zoom-value" type="button" data-zoom-fit aria-label="Fit preview to width">Fit <span data-zoom-label>—</span></button>
                      <button class="zoom-button" type="button" aria-label="Zoom in" data-zoom="in">${icon('plus')}</button>
                      <span class="zoom-divider" aria-hidden="true"></span>
                      <button class="zoom-button" type="button" aria-label="Actual size" data-zoom-actual>${icon('fit')}</button>
                    </div>

                    <div class="static-badge" data-static-badge hidden>Static screenshot · 1440 × 900</div>
                  </div>
                </div>
              </div>

              <div class="preview-shortcuts">
                <span>${icon('keyboard')} Shortcuts</span>
                <span><kbd>←</kbd><kbd>→</kbd> Navigate screens</span>
                <span><kbd>F</kbd> Fullscreen</span>
                <span><kbd>Esc</kbd> Back to gallery</span>
                <span class="shortcut-note">Use the live prototype exactly as exported.</span>
              </div>
            </div>

            <aside class="preview-sidebar">
              <div class="preview-sidebar-head">
                <span class="module-chip">${module?.name}</span>
                <span class="screen-number">${pad(index)} / ${pad(screens.length)}</span>
              </div>
              <h2>Design intent</h2>
              <p>${screen.longDescription}</p>

              <div class="preview-divider"></div>
              <h3>What this screen handles</h3>
              <ul class="highlight-list">
                ${screen.highlights.map((highlight) => `<li>${icon('check')} <span>${highlight}</span></li>`).join('')}
              </ul>

              <div class="preview-divider"></div>
              <h3>Screen details</h3>
              <dl class="screen-specs">
                <div><dt>Module</dt><dd><a href="#/gallery?module=${module.id}">${module?.name}</a></dd></div>
                <div><dt>Viewport</dt><dd>1440 × 900 desktop</dd></div>
                <div><dt>Format</dt><dd>HTML + Tailwind export</dd></div>
                <div><dt>Typography</dt><dd>Inter / Material Symbols</dd></div>
                <div><dt>Source folder</dt><dd><code>${screen.dir}</code></dd></div>
              </dl>

              <div class="preview-source-note">
                ${icon('code')}
                <p>
                  The prototype runs the original <code>code.html</code> file in place.
                  No layout, colour, or content in the export has been altered.
                </p>
              </div>

              <div class="preview-sidebar-actions">
                <a class="btn btn-secondary btn-full" href="${sourceHref}" target="_blank" rel="noopener">
                  Open original export ${icon('external')}
                </a>
                <button class="btn btn-ghost btn-full" type="button" data-copy-link>
                  ${icon('copy')} Copy screen link
                </button>
              </div>
            </aside>
          </div>
        </section>

        <section class="container preview-pagination" aria-label="Browse adjacent screens">
          ${screenRail(screen.id, 'previous')}
          <div class="pagination-center">
            <span class="pagination-index">${pad(index)} / ${pad(screens.length)}</span>
            <a href="${escapeHTML(backHref)}" class="pagination-back" data-gallery-back>All screens ${icon('grid')}</a>
          </div>
          ${screenRail(screen.id, 'next')}
        </section>
      </div>
    `,
    mount(root) {
      initPreview(root, screen, { retainScreenshot });
    },
  };
}

function initPreview(root, screen, { retainScreenshot = false } = {}) {
  const stage = root.querySelector('[data-preview-stage]');
  const scroll = root.querySelector('[data-preview-scroll]');
  const sizer = root.querySelector('[data-preview-sizer]');
  const canvas = root.querySelector('[data-preview-canvas]');
  const frame = root.querySelector('[data-preview-frame]');
  const loading = root.querySelector('[data-preview-loading]');
  const error = root.querySelector('[data-preview-error]');
  const fallback = root.querySelector('[data-preview-fallback]');
  const zoomDock = root.querySelector('[data-zoom-dock]');
  const zoomLabel = root.querySelector('[data-zoom-label]');
  const staticBadge = root.querySelector('[data-static-badge]');
  const modeButtons = Array.from(root.querySelectorAll('[data-view-mode]'));
  const fullscreenButtons = Array.from(root.querySelectorAll('[data-preview-fullscreen]'));

  const WIDTH = 1440;
  const HEIGHT = 900;
  const steps = [0.25, 0.333, 0.5, 0.667, 0.75, 1, 1.25];
  let mode = retainScreenshot ? 'static' : 'prototype';
  let zoomMode = 'fit';
  let scale = 1;
  let loadTimer;
  let loaded = false;

  const fitScale = () => {
    const width = Math.max(280, scroll.clientWidth - 36);
    const height = Math.max(200, scroll.clientHeight - 36);
    return Math.min(width / WIDTH, height / HEIGHT);
  };

  const applyScale = () => {
    if (!scroll || !sizer || !canvas) return;
    const fit = fitScale();
    scale = zoomMode === 'fit' ? fit : Number(zoomMode);
    scale = Math.min(Math.max(scale, 0.2), 1.5);

    sizer.style.width = `${Math.round(WIDTH * scale)}px`;
    sizer.style.height = `${Math.round(HEIGHT * scale)}px`;
    canvas.style.transform = `scale(${scale})`;

    if (zoomLabel) {
      zoomLabel.textContent =
        zoomMode === 'fit' ? `${Math.round(scale * 100)}%` : `${Math.round(scale * 100)}%`;
    }
    root.querySelector('[data-zoom-fit]')?.classList.toggle('is-active', zoomMode === 'fit');
    root.querySelector('[data-zoom-actual]')?.classList.toggle('is-active', Number(zoomMode) === 1);
  };

  const setMode = (nextMode) => {
    mode = nextMode;
    stage.dataset.mode = mode;
    modeButtons.forEach((button) => {
      const active = button.dataset.viewMode === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    if (fallback) fallback.hidden = mode !== 'static';
    if (loading) loading.hidden = mode === 'static' ? true : loaded;
    if (staticBadge) staticBadge.hidden = mode !== 'static';
    if (zoomDock) zoomDock.hidden = mode === 'static';
    if (mode === 'prototype') applyScale();
  };

  const finishLoading = () => {
    loaded = true;
    window.clearTimeout(loadTimer);
    // Tailwind's CDN build and web fonts can settle a beat after the load event.
    // Keep the overlay up briefly so the first visible frame is fully styled.
    window.setTimeout(() => {
      if (!document.body.contains(stage) || mode === 'static') return;
      if (loading) loading.hidden = true;
      if (error) error.hidden = true;
    }, 200);
  };

  const showLoadError = () => {
    if (loading) loading.hidden = true;
    if (error) error.hidden = false;
  };

  const startLoadTimer = () => {
    window.clearTimeout(loadTimer);
    loadTimer = window.setTimeout(() => {
      if (!loaded) showLoadError();
    }, 14000);
  };

  if (frame) {
    frame.addEventListener('load', finishLoading);
    frame.addEventListener('error', showLoadError);
    startLoadTimer();
    // Some exports fire load before this module is evaluated.
    try {
      if (frame.contentDocument?.readyState === 'complete') finishLoading();
    } catch {
      // Cross-origin access is not required for the preview to work.
    }
  }

  root.querySelector('[data-preview-retry]')?.addEventListener('click', () => {
    loaded = false;
    if (loading) loading.hidden = false;
    if (error) error.hidden = true;
    startLoadTimer();
    if (frame) {
      const src = frame.src;
      frame.src = 'about:blank';
      window.setTimeout(() => {
        frame.src = src;
      }, 50);
    }
  });

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.viewMode));
  });

  root.querySelectorAll('[data-zoom]').forEach((button) => {
    button.addEventListener('click', () => {
      const fit = fitScale();
      const current = zoomMode === 'fit' ? fit : Number(zoomMode);
      if (button.dataset.zoom === 'in') {
        zoomMode = String(steps.find((step) => step > current + 0.001) ?? 1.25);
      } else {
        zoomMode = String([...steps].reverse().find((step) => step < current - 0.001) ?? 0.25);
      }
      applyScale();
    });
  });

  root.querySelector('[data-zoom-fit]')?.addEventListener('click', () => {
    zoomMode = 'fit';
    applyScale();
  });

  root.querySelector('[data-zoom-actual]')?.addEventListener('click', () => {
    zoomMode = '1';
    applyScale();
  });

  root.querySelectorAll('[data-gallery-back]').forEach((link) => {
    link.addEventListener('click', () => {
      sessionStorage.setItem('gallery-restore', '1');
    });
  });

  root.querySelector('[data-copy-link]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast('Screen link copied');
    } catch {
      toast('Copy the URL from your browser address bar');
    }
  });

  const resizeObserver = new ResizeObserver(() => {
    if (zoomMode === 'fit') applyScale();
  });
  if (scroll) resizeObserver.observe(scroll);

  const onFullscreenChange = () => {
    if (!document.body.contains(stage)) {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      return;
    }
    const isFullscreen = document.fullscreenElement === stage;
    stage.classList.toggle('is-fullscreen', isFullscreen);
    fullscreenButtons.forEach((button) => {
      button.setAttribute(
        'aria-label',
        isFullscreen ? 'Exit fullscreen preview' : 'Enter fullscreen preview',
      );
      button.innerHTML = icon(isFullscreen ? 'minimize' : 'maximize');
    });
    window.setTimeout(applyScale, 60);
  };

  fullscreenButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      if (document.fullscreenElement === stage) {
        await document.exitFullscreen().catch(() => {});
        return;
      }
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => {});
      }
      try {
        await stage.requestFullscreen();
      } catch {
        stage.classList.add('is-pseudo-fullscreen');
        document.body.classList.add('preview-lock');
        window.setTimeout(applyScale, 60);
      }
    });
  });
  document.addEventListener('fullscreenchange', onFullscreenChange);

  const onKeyDown = (event) => {
    if (!document.body.contains(stage)) {
      document.removeEventListener('keydown', onKeyDown);
      return;
    }
    if (stage.classList.contains('is-pseudo-fullscreen') && event.key === 'Escape') {
      stage.classList.remove('is-pseudo-fullscreen');
      document.body.classList.remove('preview-lock');
      window.setTimeout(applyScale, 30);
      return;
    }
    const target = event.target;
    if (target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key === 'ArrowLeft') {
      window.location.hash = `#/screen/${getPreviousId(screen.id)}`;
    } else if (event.key === 'ArrowRight') {
      window.location.hash = `#/screen/${getNextId(screen.id)}`;
    } else if (event.key.toLowerCase() === 'f') {
      fullscreenButtons[0]?.click();
    } else if (event.key === 'Escape') {
      const back = root.querySelector('[data-gallery-back]');
      if (back) {
        sessionStorage.setItem('gallery-restore', '1');
        window.location.hash = back.getAttribute('href');
      }
    }
  };
  document.addEventListener('keydown', onKeyDown);

  setMode(mode);
  applyScale();
  // Recalculate once the stage has its final responsive dimensions.
  window.requestAnimationFrame(() => {
    applyScale();
    window.setTimeout(applyScale, 80);
  });
}

function getPreviousId(id) {
  const index = screens.findIndex((screen) => screen.id === id);
  return screens[(index - 1 + screens.length) % screens.length].id;
}

function getNextId(id) {
  const index = screens.findIndex((screen) => screen.id === id);
  return screens[(index + 1) % screens.length].id;
}
