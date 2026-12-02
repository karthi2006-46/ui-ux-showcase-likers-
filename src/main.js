import './styles/global.css';
import { initRouter } from './router.js';
import { initImageLoading } from './utils/dom.js';

// Gallery filtering injects new thumbnails after the initial page render.
window.addEventListener('showcase:images', () => {
  initImageLoading(document.querySelector('#gallery-grid') || document);
});

initRouter();
