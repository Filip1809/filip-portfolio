import './style.css';
import { initCore } from './core/app.js';

const root = document.querySelector('#app');

if (root) {
  initCore(root);
}
