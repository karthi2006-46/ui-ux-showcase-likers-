import { getModule, getScreen, screens } from '../data/screens.js';
import { asset, pad } from '../utils/dom.js';
import { icon } from './icons.js';

export function screenCard(screen, { featured = false } = {}) {
  const module = getModule(screen.module);
  const index = screens.findIndex((item) => item.id === screen.id) + 1;

  return `
    <article class="screen-card ${featured ? 'screen-card-featured' : ''}" data-reveal>
      <a class="screen-card-link" href="#/screen/${screen.id}" aria-label="View ${screen.title} design">
        <div class="screen-thumb">
          <div class="thumb-skeleton" aria-hidden="true"></div>
          <img
            src="${asset(screen.screenshot)}"
            alt="${screen.title} — Likers AMS screen design"
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
            data-load-image
          />
          <div class="thumb-fallback" data-image-fallback hidden>
            ${icon('monitor')}
            <span>Preview unavailable</span>
          </div>
          <span class="thumb-index">${pad(index)}</span>
          <span class="thumb-open">View design ${icon('arrow-up-right')}</span>
        </div>
        <div class="screen-card-body">
          <div class="screen-card-meta">
            <span class="module-chip">${module?.name || 'Screen'}</span>
            <span class="screen-file">${screen.dir}</span>
          </div>
          <h3>${screen.title}</h3>
          <p>${screen.description}</p>
          <span class="screen-card-action">
            View design
            ${icon('arrow-right')}
          </span>
        </div>
      </a>
    </article>
  `;
}

export function screenMiniCard(screen) {
  const module = getModule(screen.module);
  return `
    <a class="mini-screen" href="#/screen/${screen.id}" aria-label="View ${screen.title}">
      <span class="mini-screen-image">
        <img src="${asset(screen.screenshot)}" alt="" width="1440" height="900" loading="lazy" decoding="async" data-load-image />
      </span>
      <span class="mini-screen-copy">
        <span class="mini-screen-module">${module?.shortName}</span>
        <span class="mini-screen-title">${screen.title}</span>
      </span>
      ${icon('arrow-up-right')}
    </a>
  `;
}

export function screenRail(currentId, direction) {
  const currentIndex = screens.findIndex((screen) => screen.id === currentId);
  const target =
    direction === 'next'
      ? screens[(currentIndex + 1) % screens.length]
      : screens[(currentIndex - 1 + screens.length) % screens.length];

  if (!target) return '';
  const module = getModule(target.module);

  return `
    <a class="screen-rail-link screen-rail-${direction}" href="#/screen/${target.id}" aria-label="${direction === 'next' ? 'Next' : 'Previous'} screen: ${target.title}">
      <span class="screen-rail-direction">${direction === 'next' ? 'Next screen' : 'Previous screen'}</span>
      <span class="screen-rail-title">${target.navTitle || target.title}</span>
      <span class="screen-rail-module">${module?.name}</span>
      <span class="screen-rail-arrow">${icon(direction === 'next' ? 'arrow-right' : 'arrow-left')}</span>
    </a>
  `;
}

export { getScreen };
