import { getModule, modules, screens, showcaseStats } from '../data/screens.js';
import { escapeHTML, initReveal, pad } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { screenCard } from '../components/screenCard.js';

export function renderGallery(params) {
  const initialModule = params.get('module') || 'all';
  const initialQuery = params.get('q') || '';
  const state = {
    module: modules.some((module) => module.id === initialModule) ? initialModule : 'all',
    query: initialQuery,
  };

  return {
    title: 'Screen Gallery — Likers AMS UI/UX Showcase',
    html: `
      <div class="page gallery-page">
        <section class="gallery-hero">
          <div class="container">
            <div class="gallery-hero-row">
              <div>
                <p class="eyebrow" data-reveal><span class="eyebrow-mark"></span> Design index · ${pad(screens.length)} screens</p>
                <h1 data-reveal>Every screen.<br /><span class="text-blue">One place.</span></h1>
              </div>
              <div class="gallery-hero-aside" data-reveal>
                <p>
                  Browse the full Likers AMS archive by module, search by screen or workflow,
                  and open any design in a live, navigable preview.
                </p>
                <div class="gallery-completeness">
                  <span class="completeness-dot"></span>
                  ${showcaseStats.screens} of ${showcaseStats.plannedScreens} expected exports in archive
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="gallery-workspace">
          <div class="container gallery-layout">
            <aside class="gallery-sidebar" aria-label="Screen filters">
              <div class="sidebar-block">
                <label class="filter-label" for="screen-search">Search screens</label>
                <div class="search-field">
                  ${icon('search')}
                  <input
                    id="screen-search"
                    type="search"
                    placeholder="Try “leave”, “timer”, “audit”…"
                    autocomplete="off"
                    value="${escapeHTML(initialQuery)}"
                    data-screen-search
                  />
                  <button class="search-clear" type="button" aria-label="Clear search" data-search-clear ${initialQuery ? '' : 'hidden'}>
                    ${icon('close')}
                  </button>
                  <kbd class="search-kbd">/</kbd>
                </div>
              </div>

              <div class="sidebar-block">
                <div class="filter-label-row">
                  <span class="filter-label">Filter by module</span>
                  <span class="filter-total">${pad(screens.length)}</span>
                </div>
                <div class="module-filter-list" role="group" aria-label="Module filters">
                  <button class="module-filter ${state.module === 'all' ? 'is-active' : ''}" type="button" data-module-filter="all" aria-pressed="${state.module === 'all'}">
                    <span class="filter-name"><span class="filter-glyph">${icon('grid')}</span>All screens</span>
                    <span class="filter-count">${pad(screens.length)}</span>
                  </button>
                  ${modules
                    .map((module) => {
                      const count = screens.filter((screen) => screen.module === module.id).length;
                      return `
                        <button class="module-filter ${state.module === module.id ? 'is-active' : ''}" type="button" data-module-filter="${module.id}" aria-pressed="${state.module === module.id}">
                          <span class="filter-name"><span class="filter-glyph">${icon(module.icon)}</span>${module.name}</span>
                          <span class="filter-count">${pad(count)}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="sidebar-note">
                <span class="sidebar-note-icon">${icon('info')}</span>
                <p>Original Stitch HTML is used for live previews. Screenshots are rendered from the same source.</p>
              </div>
            </aside>

            <div class="gallery-main">
              <div class="gallery-toolbar">
                <div class="gallery-result-meta">
                  <span class="result-count" data-result-count>${screens.length} screens</span>
                  <span class="result-divider" aria-hidden="true"></span>
                  <span class="result-context" data-result-context>All modules</span>
                </div>
                <div class="gallery-toolbar-note">
                  ${icon('monitor')}
                  1440 × 900 desktop exports
                </div>
              </div>

              <div class="gallery-grid screen-grid" id="gallery-grid" aria-live="polite"></div>

              <div class="gallery-empty" id="gallery-empty" hidden>
                <span class="empty-icon">${icon('search')}</span>
                <h2>No screens match that search.</h2>
                <p>Try another screen name, module, or workflow keyword. The full archive is ${screens.length} screens.</p>
                <button class="btn btn-primary" type="button" data-reset-filters>Reset filters</button>
              </div>

              <div class="gallery-endnote">
                <span>${icon('check-circle')}</span>
                <p>All ${screens.length} supplied screen exports are represented above. The original files remain untouched in the design archive.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    `,
    mount(root) {
      const search = root.querySelector('[data-screen-search]');
      const clearSearch = root.querySelector('[data-search-clear]');
      const grid = root.querySelector('#gallery-grid');
      const empty = root.querySelector('#gallery-empty');
      const count = root.querySelector('[data-result-count]');
      const context = root.querySelector('[data-result-context]');
      const filters = Array.from(root.querySelectorAll('[data-module-filter]'));

      const updateUrl = () => {
        const next = new URLSearchParams();
        if (state.module !== 'all') next.set('module', state.module);
        if (state.query.trim()) next.set('q', state.query.trim());
        const suffix = next.toString() ? `?${next.toString()}` : '';
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/gallery${suffix}`);
      };

      const apply = () => {
        const query = state.query.trim().toLowerCase();
        const filtered = screens.filter((screen) => {
          const module = getModule(screen.module);
          const inModule = state.module === 'all' || screen.module === state.module;
          if (!inModule) return false;
          if (!query) return true;
          return [screen.title, screen.description, module?.name, ...(screen.tags || [])]
            .join(' ')
            .toLowerCase()
            .includes(query);
        });

        grid.innerHTML = filtered.map((screen) => screenCard(screen)).join('');
        grid.hidden = filtered.length === 0;
        empty.hidden = filtered.length > 0;

        count.textContent = `${filtered.length} ${filtered.length === 1 ? 'screen' : 'screens'}`;
        const activeModule = state.module === 'all' ? null : getModule(state.module);
        context.textContent = activeModule ? activeModule.name : 'All modules';
        clearSearch.hidden = !state.query;

        filters.forEach((button) => {
          const active = button.dataset.moduleFilter === state.module;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });

        // Newly injected thumbnails need loading listeners and reveal observers.
        window.dispatchEvent(new CustomEvent('showcase:images'));
        initReveal(grid);
        updateUrl();
      };

      const setQuery = () => {
        state.query = search.value;
        apply();
      };

      search.addEventListener('input', setQuery);
      search.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          search.value = '';
          state.query = '';
          apply();
          search.blur();
        }
      });

      clearSearch.addEventListener('click', () => {
        search.value = '';
        state.query = '';
        apply();
        search.focus();
      });

      filters.forEach((button) => {
        button.addEventListener('click', () => {
          state.module = button.dataset.moduleFilter;
          apply();
        });
      });

      root.querySelector('[data-reset-filters]')?.addEventListener('click', () => {
        state.module = 'all';
        state.query = '';
        search.value = '';
        apply();
        search.focus();
      });

      grid.addEventListener('click', (event) => {
        const link = event.target.closest('a[href^="#/screen/"]');
        if (!link) return;
        const currentHash = window.location.hash || '#/gallery';
        sessionStorage.setItem('gallery-return', currentHash);
        sessionStorage.setItem('gallery-scroll', String(window.scrollY));
      });

      const onShortcut = (event) => {
        if (!document.body.contains(search)) {
          document.removeEventListener('keydown', onShortcut);
          return;
        }
        const tag = document.activeElement?.tagName;
        if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
          event.preventDefault();
          search.focus();
        }
      };
      document.addEventListener('keydown', onShortcut);

      apply();

      if (sessionStorage.getItem('gallery-restore') === '1') {
        const scroll = Number(sessionStorage.getItem('gallery-scroll') || 0);
        sessionStorage.removeItem('gallery-restore');
        window.requestAnimationFrame(() => window.scrollTo({ top: scroll, behavior: 'instant' }));
      }
    },
  };
}
