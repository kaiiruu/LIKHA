import { html } from '../lib/html.js';
import { BM } from './Icons.jsx';
import { bay } from '../lib/baybayin.js';
import { go, prof } from '../lib/nav.js';

/**
 * Collectible Creature Card: Ancient Mythology Archive & Medieval Bestiary Folio
 * Features:
 * - Deep charcoal & weathered leather aesthetic with aged stone/ink patina
 * - Antique bronze & engraved medieval corner filigree frames
 * - Muted mineral-pigment rarity frames (Gold, Verdigris, Cerulean, Sienna, Amethyst)
 * - Per-creature image object-position framing so heads and upper forms stay uncropped
 * - Hover reveal drawer with folklore traits and elemental domains
 * - Independent wax-and-brass bookmark clasp button
 * - Full WCAG keyboard and screen-reader accessibility
 */

// Individual focal-point overrides so every creature's head/upper form stays framed
const CREATURE_IMAGE_POSITION = {
  Bathala: '50% 10%',
  Santelmo: '50% 20%',
  'Maria Makiling': '50% 14%',
  Diwata: '50% 14%',
  Tikbalang: '50% 12%',
  Batibat: '50% 10%',
  Engkanto: '50% 14%',
  Bakunawa: '50% 16%',
  Sirena: '50% 14%',
  Siyokoy: '50% 14%',
  Kapre: '50% 14%',
  Duwende: '50% 24%',
  'Nuno sa Punso': '50% 18%',
  Bungisngis: '50% 12%',
  Aswang: '50% 14%',
  Manananggal: '50% 16%',
  Tiyanak: '50% 26%',
  Mangkukulam: '50% 16%',
  Mambabarang: '50% 16%',
  Multo: '50% 16%',
  'Wak-Wak': '50% 22%',
  Sigbin: '50% 24%',
};

const CORNER_ORNAMENT = html`
  <svg viewBox="0 0 22 22" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 21V5C1 2.79 2.79 1 5 1H21" stroke="currentColor" stroke-width="1.4" />
    <path d="M5 17V7C5 5.9 5.9 5 7 5H17" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.7" />
    <path d="M1 9H5M9 1V5" stroke="currentColor" stroke-width="1" stroke-opacity="0.75" />
    <circle cx="5" cy="5" r="1.6" fill="currentColor" />
  </svg>
`;

export function Card({ e, fav, tog, onBookmark }) {
  const isFav = fav && fav.includes(e.i);
  const archetype = e.archetype || 'nature';
  const baybayinData = bay(e.name);
  const imagePosition = CREATURE_IMAGE_POSITION[e.name] || '50% 18%';

  const handleMouseMove = (evt) => {
    const card = evt.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (evt.clientX - rect.left) / rect.width;
    const y = (evt.clientY - rect.top) / rect.height;

    const rotX = ((y - 0.5) * -12).toFixed(2);
    const rotY = ((x - 0.5) * 12).toFixed(2);

    card.style.setProperty('--tilt-x', `${rotX}deg`);
    card.style.setProperty('--tilt-y', `${rotY}deg`);
    card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-opacity', '0.85');
  };

  const handleMouseLeave = (evt) => {
    const card = evt.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--glare-opacity', '0');
  };

  const handleKeyDown = (evt) => {
    if (evt.key === 'Enter' || evt.key === ' ') {
      evt.preventDefault();
      go(prof(e));
    }
  };

  const handleBookmarkClick = (evt) => {
    evt.stopPropagation();
    tog(e.i);
    if (onBookmark) {
      onBookmark(e, !isFav);
    }
  };

  return html`
    <article
      class=${`card archetype-${archetype}`}
      tabIndex="0"
      role="link"
      aria-label=${`${e.name}, ${e.type} of ${e.reg}. ${e.tag}. Press Enter to view profile.`}
      onClick=${() => go(prof(e))}
      onKeyDown=${handleKeyDown}
      onMouseMove=${handleMouseMove}
      onMouseLeave=${handleMouseLeave}
    >
      <!-- Engraved antique manuscript border and medieval corner ornaments -->
      <div class="card-frame" aria-hidden="true">
        <span class="c-ornament c-tl">${CORNER_ORNAMENT}</span>
        <span class="c-ornament c-tr">${CORNER_ORNAMENT}</span>
        <span class="c-ornament c-bl">${CORNER_ORNAMENT}</span>
        <span class="c-ornament c-br">${CORNER_ORNAMENT}</span>
      </div>

      <!-- Framed illustration plate with aged archival vignette -->
      <div class="card-media">
        <img
          src=${e.img}
          alt=${`${e.name} — ${e.tag}`}
          loading="lazy"
          style=${{ objectPosition: imagePosition }}
        />
        <div class="media-vignette" aria-hidden="true"></div>
      </div>

      <!-- Archive Catalog Stamp ID -->
      <div class="card-id" title="Archive Catalog ID">
        <span class="id-rune" aria-hidden="true">✦</span>
        <span>${e.id}</span>
      </div>

      <!-- Favorite / Bookmark Wax-Seal Button -->
      <button
        type="button"
        class=${'bm' + (isFav ? ' on' : '')}
        aria-pressed=${isFav}
        aria-label=${(isFav ? 'Remove ' : 'Save ') + e.name + (isFav ? ' from' : ' to') + ' favorites'}
        title=${isFav ? 'Remove from favorites' : 'Save to favorites'}
        onClick=${handleBookmarkClick}
      >
        <${BM} on=${isFav} size=${16}/>
      </button>

      <!-- Card Body Content (Aged Parchment Folio) -->
      <div class="cb">
        <div class="card-header-meta">
          <span class="card-type-tag">
            <i class="type-pip" aria-hidden="true"></i>
            ${e.type}
          </span>
          <span class="card-archetype-label" aria-hidden="true">${archetype}</span>
        </div>

        <h3 class="card-name">${e.name}</h3>
        <p class="card-epithet">${e.tag}</p>

        <!-- Hover Reveal Drawer (Folklore traits and associations) -->
        <div class="card-hover-drawer" aria-hidden="true">
          <div class="card-traits-list">
            ${(e.traits || []).slice(0, 3).map((t) => html`
              <span key=${t} class="trait-pill">${t}</span>
            `)}
          </div>
          ${e.assoc ? html`
            <div class="card-assoc-line">
              <span class="assoc-label">Domain:</span> ${e.assoc}
            </div>
          ` : ''}
        </div>

        <!-- Card Footer: Region & Baybayin -->
        <div class="cf">
          <span class="card-region" title=${'Origin: ' + e.reg}>
            <span class="region-pip" aria-hidden="true">◆</span>
            ${e.reg}
          </span>
          <span
            class="bay"
            title=${`${e.name} in Baybayin script`}
            aria-label=${`${e.name} written in Baybayin script`}
          >
            ${baybayinData.g}
          </span>
        </div>
      </div>

      <!-- Subtle Aged Texture Vignette Layer -->
      <div class="card-patina" aria-hidden="true"></div>

      <!-- Dynamic Cursor-Following Foil Glow Layer -->
      <div class="card-foil" aria-hidden="true"></div>
    </article>
  `;
}

export const Grid = ({ list, fav, tog, onBookmark }) => html`
  <div class="grid">
    ${list.map((e) => html`
      <${Card}
        key=${e.i}
        e=${e}
        fav=${fav}
        tog=${tog}
        onBookmark=${onBookmark}
      />
    `)}
  </div>
`;
