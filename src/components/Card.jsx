import { html } from '../lib/html.js';
import { BM } from './Icons.jsx';
import { bay } from '../lib/baybayin.js';
import { go, prof } from '../lib/nav.js';

/**
 * Collectible Creature Card: The Ancestral Codex Folio
 * Features:
 * - Interactive 3D tilt effect responding smoothly to pointer movements
 * - Dynamic holographic metallic foil sheen
 * - Hover reveal drawer with folklore traits and elemental domains
 * - Multi-layered metallic borders with ancestral corner brackets
 * - Archetype-specific luminous halos (celestial, nature, aquatic, earth, shadow)
 * - Independent bookmark talisman button with tactile burst animation
 * - Full WCAG keyboard and screen-reader accessibility
 */
export function Card({ e, fav, tog, onBookmark }) {
  const isFav = fav && fav.includes(e.i);
  const archetype = e.archetype || 'nature';
  const baybayinData = bay(e.name);

  // 3D Tilt & Holographic Foil Pointer Handler
  const handleMouseMove = (evt) => {
    const card = evt.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (evt.clientX - rect.left) / rect.width;
    const y = (evt.clientY - rect.top) / rect.height;
    
    // Smooth, restrained tilt angles (-10deg to +10deg)
    const rotX = ((y - 0.5) * -16).toFixed(2);
    const rotY = ((x - 0.5) * 16).toFixed(2);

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
      <!-- Metallic card filigree and corner accents -->
      <div class="card-frame" aria-hidden="true">
        <span class="c-bracket c-tl"></span>
        <span class="c-bracket c-tr"></span>
        <span class="c-bracket c-bl"></span>
        <span class="c-bracket c-br"></span>
      </div>

      <!-- Card artwork presentation with atmospheric vignette -->
      <div class="card-media">
        <img
          src=${e.img}
          alt=${`${e.name} — ${e.tag}`}
          loading="lazy"
        />
        <div class="media-vignette" aria-hidden="true"></div>
      </div>

      <!-- Archive Talisman ID -->
      <div class="card-id" title="Archive Catalog ID">
        <span class="id-rune" aria-hidden="true">◈</span>
        <span>${e.id}</span>
      </div>

      <!-- Favorite / Bookmark Talisman Button -->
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

      <!-- Card Body Content -->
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

      <!-- Dynamic Holographic Foil Reflection Layer -->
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
