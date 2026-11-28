import { useState } from 'react';
import { html } from '../lib/html.js';
import { Sun, Mag } from './Icons.jsx';
import { NAV } from '../lib/nav.js';

export function Header({ r, onSearch }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const isActive = (path) =>
    r === path ||
    (path === 'atlas' && r.startsWith('profile')) ||
    (path === 'my-discoveries' && r === 'favorites');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
    setQuery('');
    setOpen(false);
  };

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
          ${NAV.map(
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

        <!-- Archive Search Bar -->
        <form class="srch" onSubmit=${handleSubmit} role="search">
          <span class="srch-icon" aria-hidden="true"><${Mag} size=${16}/></span>
          <input
            value=${query}
            onInput=${(e) => setQuery(e.target.value)}
            placeholder="Search legends, spirits..."
            aria-label="Search the mythology archive"
          />
          <button type="submit" class="srch-submit" aria-label="Submit search">
            <span class="srch-kbd" aria-hidden="true">↵</span>
          </button>
        </form>
      </div>
    </header>
  `;
}
