export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function escapeHTML(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function debounce(fn, delay = 160) {
  let timer;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

export function asset(path) {
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${String(path).replace(/^\/+/, '')}`;
}

export function pad(number) {
  return String(number).padStart(2, '0');
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function truncate(value, length = 120) {
  if (!value || value.length <= length) return value;
  return `${value.slice(0, length).trimEnd()}…`;
}

export function initImageLoading(root = document) {
  $$('img[data-load-image]', root).forEach((image) => {
    const markLoaded = () => image.classList.add('is-loaded');
    const markError = () => {
      image.classList.add('is-error');
      image.closest('.screen-thumb, .shot-frame, .preview-fallback')?.classList.add('has-image-error');
      const fallback = image.parentElement?.querySelector('[data-image-fallback]');
      if (fallback) fallback.hidden = false;
    };

    if (image.complete) {
      if (image.naturalWidth > 0) markLoaded();
      else markError();
    } else {
      image.addEventListener('load', markLoaded, { once: true });
      image.addEventListener('error', markError, { once: true });
    }
  });
}

let revealObserver;

export function initReveal(root = document) {
  const elements = $$('[data-reveal]', root);
  if (!elements.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-revealed'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
  }

  elements.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 45}ms`);
    revealObserver.observe(element);
  });
}

export function toast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const node = document.createElement('div');
  node.className = 'toast';
  node.textContent = message;
  region.append(node);
  requestAnimationFrame(() => node.classList.add('is-visible'));
  window.setTimeout(() => {
    node.classList.remove('is-visible');
    window.setTimeout(() => node.remove(), 220);
  }, 2200);
}
