import { useState, useEffect, useMemo } from 'react';
import { html } from '../lib/html.js';
import { BM, Arw, Sun, SparkleIcon, ScrollIcon, ShieldIcon, DiamondGlyph } from '../components/Icons.jsx';
import { Card } from '../components/Card.jsx';
import { Toast, Badge, Divider } from '../components/UI.jsx';
import { bay } from '../lib/baybayin.js';
import { E } from '../data/entries.js';
import { prof } from '../lib/nav.js';

/**
 * Profile: The Ancestral Record (Creature Dossier)
 * Features:
 * - Clear, accessible breadcrumb navigation (Home / Mythology Atlas / [Creature Name])
 * - Cinematic showcase hero with archetype-specific illumination & lighting
 * - Manuscript dossier with structured oral lore and cultural provenance
 * - Dedicated Baybayin Scribe experience with interactive syllabic breakdown
 * - "Legends Connected" section displaying deduplicated, genuinely related figures
 * - Sequential codex navigation (Previous / Next figure)
 * - Tactile bookmarking with toast notifications
 */
export function Profile({ e, fav, tog, see }) {
  const [toast, setToast] = useState({ visible: false, message: '', type: 'gold' });

  // Mark entry as visited in localStorage
  useEffect(() => {
    if (see && e) see(e.i);
    window.scrollTo(0, 0);
  }, [e.i]);

  const isFav = fav && fav.includes(e.i);
  const archetype = e.archetype || 'nature';
  const baybayinData = useMemo(() => bay(e.name), [e.name]);

  // Toast feedback trigger
  const triggerToast = (msg, type = 'gold') => {
    setToast({ visible: true, message: msg, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  const handleBookmarkToggle = () => {
    const isNowFav = !isFav;
    tog(e.i);
    triggerToast(
      isNowFav
        ? `Saved ${e.name} to your field journal`
        : `Removed ${e.name} from favorites`,
      isNowFav ? 'gold' : 'info'
    );
  };

  // Sequential Codex Navigation (Prev / Next entries in archive)
  const prevEntry = E[(e.i - 1 + E.length) % E.length];
  const nextEntry = E[(e.i + 1) % E.length];

  // Genuinely Related Figures Selection (No duplicates, strictly excludes current creature)
  const relatedEntries = useMemo(() => {
    // 1. Same archetype (thematic kinship)
    const sameArch = E.filter((x) => x.i !== e.i && x.archetype === archetype);
    // 2. Same island group / realm
    const sameRealm = E.filter((x) => x.i !== e.i && x.isl === e.isl && x.archetype !== archetype);
    // 3. Same classification
    const sameCat = E.filter((x) => x.i !== e.i && x.cat === e.cat && x.isl !== e.isl && x.archetype !== archetype);

    const merged = [...sameArch, ...sameRealm, ...sameCategoryClean(sameCat)];
    const uniqueMap = new Map();
    merged.forEach((item) => {
      if (!uniqueMap.has(item.i) && item.i !== e.i) {
        uniqueMap.set(item.i, item);
      }
    });

    return Array.from(uniqueMap.values()).slice(0, 4);

    function sameCategoryClean(arr) {
      return arr.filter((x) => x.i !== e.i);
    }
  }, [e.i, archetype, e.isl, e.cat]);

  return html`
    <main class="sec profile-page">
      <div class="wrap">
        <!-- 1. Accessible Breadcrumb Navigation & Codex Folio Navigator -->
        <div class="profile-nav-bar">
          <nav class="codex-breadcrumbs" aria-label="Breadcrumb navigation">
            <a href="#home" class="bc-link">Home</a>
            <span class="bc-sep" aria-hidden="true">/</span>
            <a href="#atlas" class="bc-link">Mythology Atlas</a>
            <span class="bc-sep" aria-hidden="true">/</span>
            <span class="bc-current" aria-current="page">${e.name}</span>
          </nav>

          <div class="codex-folio-nav" aria-label="Folio sequence navigation">
            <a
              href=${'#' + prof(prevEntry)}
              class="folio-step prev"
              title=${`Previous: ${prevEntry.name} (${prevEntry.id})`}
            >
              <span aria-hidden="true">‹</span> ${prevEntry.id}
            </a>
            <span class="folio-sep" aria-hidden="true">◈</span>
            <a
              href=${'#' + prof(nextEntry)}
              class="folio-step next"
              title=${`Next: ${nextEntry.name} (${nextEntry.id})`}
            >
              ${nextEntry.id} <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>

        <!-- 2. Hero / Creature Showcase -->
        <section class=${`profile-hero archetype-${archetype}`} aria-labelledby="creature-name">
          <!-- Left Column: Artwork Presentation with Elemental Halo -->
          <div class="profile-art-column">
            <div class="profile-art-container">
              <!-- Metallic ornamental corner brackets -->
              <div class="art-frame" aria-hidden="true">
                <span class="c-bracket c-tl"></span>
                <span class="c-bracket c-tr"></span>
                <span class="c-bracket c-bl"></span>
                <span class="c-bracket c-br"></span>
              </div>
              <img
                src=${e.img}
                alt=${`${e.name} — ${e.tag}`}
                class="profile-art-img"
              />
              <div class="art-vignette" aria-hidden="true"></div>
              <div class="art-archetype-seal" title=${`Archetype: ${archetype}`}>
                <span class="seal-dot" aria-hidden="true"></span>
                <span>${archetype}</span>
              </div>
            </div>
          </div>

          <!-- Right Column: Hero Details & Action Controls -->
          <div class="profile-details-column">
            <div class="profile-badge-row">
              <span class="profile-id-pill" title="Archive Catalog ID">
                <span class="id-rune" aria-hidden="true">◈</span>
                ${e.id}
              </span>
              <${Badge}
                label=${archetype.toUpperCase()}
                variant=${archetype}
                size="sm"
              />
              <span class="profile-class-tag">${e.type}</span>
            </div>

            <h1 id="creature-name" class="profile-title">${e.name}</h1>
            <h2 class="profile-epithet">${e.tag}</h2>

            <!-- Large Baybayin Script Header Preview -->
            <div
              class="profile-baybayin-preview"
              title=${`${e.name} written in Baybayin script`}
              aria-label=${`${e.name} in Baybayin script`}
            >
              <span class="bay-glyph">${baybayinData.g}</span>
              <span class="bay-sublabel">${e.name} · Baybayin Script</span>
            </div>

            <!-- Core Narrative Summary -->
            <p class="profile-lead-desc">${e.desc}</p>

            <!-- Quick Metadata Attributes Grid -->
            <div class="profile-quick-stats">
              <div class="stat-cell">
                <span class="stat-label">Classification</span>
                <span class="stat-value">${e.type === 'Creature' ? 'Mythological Creature' : e.type}</span>
              </div>
              <div class="stat-cell">
                <span class="stat-label">Geographic Realm</span>
                <span class="stat-value">${e.reg}${e.isl && e.isl !== e.reg ? ` · ${e.isl}` : ''}</span>
              </div>
              <div class="stat-cell">
                <span class="stat-label">Associated Domain</span>
                <span class="stat-value">${e.assoc}</span>
              </div>
            </div>

            <!-- Bookmark Action Button & Traits -->
            <div class="profile-actions-bar">
              <button
                type="button"
                class=${'btn profile-favorite-btn' + (isFav ? ' ghost' : '')}
                aria-pressed=${isFav}
                onClick=${handleBookmarkToggle}
              >
                <${BM} on=${isFav} size=${18}/>
                <span>${isFav ? 'Saved to Your Journal' : 'Save to Field Journal'}</span>
              </button>
              <a href="#atlas" class="btn ghost">
                Explore More Legends <${Arw}/>
              </a>
            </div>

            <!-- Folkloric Adjective Traits -->
            <div class="profile-traits-section">
              <span class="traits-title">Recorded Folkloric Traits:</span>
              <div class="traits-pill-list">
                ${e.traits.map(
                  (t) => html`
                    <span key=${t} class="profile-trait-tag">
                      <span class="trait-bullet" aria-hidden="true">◈</span>
                      ${t}
                    </span>
                  `
                )}
              </div>
            </div>
          </div>
        </section>

        <!-- Ornamental Divider Rule -->
        <${Divider} className="profile-section-divider" withGlyph=${true}/>

        <!-- 3. Manuscript Lore Information & Archival Dossier -->
        <section class="profile-lore-grid" aria-label="Folklore narrative and archival context">
          <!-- Left Main Column: The Living Lore Narrative -->
          <div class="lore-main-panel">
            <div class="lore-section-block">
              <div class="codex-eyebrow">
                <${ScrollIcon} size=${14}/> The Oral Narrative
              </div>
              <h3 class="lore-block-title">The Legend of ${e.name}</h3>
              <p class="lore-paragraph">${e.desc}</p>
              
              <div class="lore-callout">
                <h4>Domains & Elements</h4>
                <p>
                  In traditional accounts, ${e.name} is deeply bound to <strong>${e.assoc.toLowerCase()}</strong>.
                  Storytellers depict this being with traits such as <em>${e.traits.join(', ').toLowerCase()}</em>.
                </p>
              </div>
            </div>

            <div class="lore-section-block">
              <div class="codex-eyebrow">
                <${Sun} size=${14}/> Cultural Context & Regional Roots
              </div>
              <h3 class="lore-block-title">Voices of the Archipelago</h3>
              <p class="lore-paragraph">
                Stories of ${e.name} are carried across 
                <strong>${e.reg === 'Philippines' ? 'communities throughout the Philippine islands' : `the traditions of ${e.reg}`}</strong>.
                Philippine folklore is fundamentally an oral tradition: stories vary by province, town, and storyteller.
                Rather than treating any single account as an absolute decree, LIKHA honors each version as a living branch of Philippine memory.
              </p>
            </div>
          </div>

          <!-- Right Column: Codex Archival Dossier Panel -->
          <aside class="lore-dossier-panel" aria-label="Archival dossier">
            <div class="dossier-inner">
              <div class="dossier-header">
                <span class="codex-eyebrow">Archival Record</span>
                <h4 class="dossier-title">Folio Catalog · ${e.id}</h4>
              </div>

              <dl class="dossier-dl">
                <dt>Catalog ID</dt>
                <dd>${e.id}</dd>

                <dt>Cultural Archetype</dt>
                <dd class="dossier-archetype-name">${archetype}</dd>

                <dt>Classification</dt>
                <dd>${e.type}</dd>

                <dt>Geographic Realm</dt>
                <dd>${e.reg} (${e.isl || 'Archipelago'})</dd>

                <dt>Associated Domain</dt>
                <dd>${e.assoc}</dd>

                <dt>Key Traits</dt>
                <dd>${e.traits.join(' · ')}</dd>

                <dt>Record Type</dt>
                <dd>Oral Tradition Folklore</dd>
              </dl>

              <div class="dossier-footer-note">
                <span class="note-sigil" aria-hidden="true">◈</span>
                <p>Digital archive illustration reflects contemporary artistic interpretation of traditional oral narratives.</p>
              </div>
            </div>
          </aside>
        </section>

        <!-- 4. Baybayin Scribe Experience -->
        <section class="baybayin-scribe-section" aria-labelledby="baybayin-heading">
          <div class="scribe-header">
            <div class="codex-eyebrow">
              <${SparkleIcon} size=${14}/> Sulat ng Alaala · The Ancestral Scribe
            </div>
            <h2 id="baybayin-heading" class="scribe-heading">
              Reading the Name in Baybayin
            </h2>
            <p class="scribe-subtitle">
              The ancient pre-colonial Tagalog syllabic script, transliterating <strong>${e.name}</strong>.
            </p>
          </div>

          <!-- Main Baybayin Calligraphic Inscription -->
          <div class="scribe-inscription-card">
            <div
              class="scribe-large-glyph"
              title=${`${e.name} written in Baybayin`}
              aria-label=${`${e.name} in Baybayin`}
            >
              ${baybayinData.g}
            </div>
            <div class="scribe-romanized-name">${e.name}</div>
            <div class="scribe-tagline">Modern standardized syllabic transliteration</div>
          </div>

          <!-- Syllable Breakdown Grid -->
          <div class="scribe-syllable-breakdown">
            <h4 class="syllables-title">Syllable-by-Syllable Decomposition</h4>
            <div class="syllable-chips-grid">
              ${baybayinData.p.map(
                (item, idx) => html`
                  <div key=${idx} class="syllable-card">
                    <span class="syl-glyph">${item.g}</span>
                    <span class="syl-phonetic">${item.s}</span>
                    <span class="syl-step">Syllable ${idx + 1}</span>
                  </div>
                `
              )}
            </div>
          </div>

          <!-- Scribe Principles Educational Guide -->
          <div class="scribe-principles-grid">
            <div class="principle-card">
              <h4>The Kudlit (Vowel Modifier)</h4>
              <p>
                A base Baybayin consonant carries an inherent <em>“a”</em> vowel.
                Placing a small mark (kudlit) above the character modifies the sound to <em>“i/e”</em>;
                placing it below shifts the sound to <em>“u/o”</em>.
              </p>
            </div>
            <div class="principle-card">
              <h4>The Virama / Pamudpod (Vowel Canceller)</h4>
              <p>
                In modern standardized orthography, a cross-kudlit (virama) cancels the inherent vowel for final consonants.
                Classical pre-colonial scribes frequently omitted final consonants in writing, relying on oral context.
              </p>
            </div>
          </div>
          <p class="scribe-disclaimer">
            Cultural note: Standardized modern transliteration. Traditional regional varieties (Hanunó'o, Buhid, Tagbanwa) feature distinct orthographic nuances.
          </p>
        </section>

        <!-- Ornamental Divider Rule -->
        <${Divider} className="profile-section-divider" withGlyph=${true}/>

        <!-- 5. "Legends Connected" (Related Mythological Beings) -->
        <section class="related-legends-section" aria-labelledby="related-heading">
          <div class="related-header">
            <div>
              <div class="codex-eyebrow">
                <span class="eyebrow-pip">◇</span> Kinship & Folktale Ties
              </div>
              <h2 id="related-heading" class="related-title">Legends Connected</h2>
              <p class="related-subtitle">
                Mythological figures sharing kinship with ${e.name} through archetype, domain, or realm.
              </p>
            </div>
            <a href="#atlas" class="btn ghost">
              View All 22 Legends <${Arw}/>
            </a>
          </div>

          <!-- Deduplicated, genuinely connected cards using Phase 3 Card component -->
          <div class="grid">
            ${relatedEntries.map(
              (rel) => html`
                <${Card}
                  key=${rel.i}
                  e=${rel}
                  fav=${fav}
                  tog=${tog}
                  onBookmark=${(entry, isSaved) => {
                    triggerToast(
                      isSaved
                        ? `Saved ${entry.name} to your field journal`
                        : `Removed ${entry.name} from favorites`,
                      isSaved ? 'gold' : 'info'
                    );
                  }}
                />
              `
            )}
          </div>
        </section>
      </div>

      <!-- Floating Interactive Toast Notification -->
      <${Toast}
        visible=${toast.visible}
        message=${toast.message}
        type=${toast.type}
        onClose=${() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </main>
  `;
}
