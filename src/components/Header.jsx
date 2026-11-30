import { useState } from 'react';
import { html } from '../lib/html.js';
import { Sun } from './Icons.jsx';
import { NAV } from '../lib/nav.js';

export function Header({ r }) {
  const [open, setOpen] = useState(false);

  // About Us is accessible via the footer; omit it from the top navigation bar
  const headerNav = NAV.filter(([path]) => path !== 'about-us');

  const isActive = (path) =>
    r === path ||
    (path === 'atlas' && r.startsWith('profile')) ||
    (path === 'myth-or-fact' && (r.startsWith('myth-or-fact/') || r.startsWith('myth-or-fact?'))) ||
    (path === 'my-discoveries' && r === 'favorites');

  return html`
    <header class=${'hd' + (open ? ' open' : '')}>
      <div class="wrap hdin">
        <!-- LIKHA Ancient Archive Seal -->
        <a class="logo" href="#home" aria-label="LIKHA Home">
          <div class="logo-emblem" aria-hidden="true">
            <${Sun} size=${34}/>
          </div>
          <span>
            <b>LIKHA</b>
            <small>PHILIPPINE MYTHOLOGY ARCHIVE</small>
          </span>
        </a>

        <!-- Responsive Menu Toggle -->
        <button
          type="button"
          class="burger"
          aria-label=${open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded=${open}
          onClick=${() => setOpen(!open)}
        >
          <span class="burger-icon" aria-hidden="true">${open ? '✕' : '☰'}</span>
        </button>

        <!-- Main Codex Navigation -->
        <nav class="nav" onClick=${() => setOpen(false)}>
          ${headerNav.map(
            ([path, title]) => html`
              <a
                key=${path}
                href=${'#' + path}
                class=${'nav-link' + (isActive(path) ? ' on' : '')}
                aria-current=${isActive(path) ? 'page' : undefined}
              >
                <span class="nav-text">${title}</span>
                <span class="nav-indicator" aria-hidden="true"></span>
              </a>
            `
          )}
        </nav>

        <!-- Subtle Gold Greek Key Ornamental Accent -->
        <div class="hd-ornament" aria-hidden="true">
          <span class="hd-ornament-rule"></span>
          <svg
            class="hd-ornament-key"
            viewBox="0 0 96 18"
            width="96"
            height="18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 14H14V4H6V10H10M18 14H30V4H22V10H26M34 14H46V4H38V10H42M50 14H62V4H54V10H58M66 14H78V4H70V10H74M82 14H94V4H86V10H90"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </svg>
          <span class="hd-ornament-diamond">◆</span>
        </div>
      </div>
    </header>
  `;
}
