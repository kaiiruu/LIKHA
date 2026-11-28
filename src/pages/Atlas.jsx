import { useState, useMemo } from 'react';
import { html } from '../lib/html.js';
import { Mag, Arw, CloseIcon, SparkleIcon, FilterIcon } from '../components/Icons.jsx';
import { Grid } from '../components/Card.jsx';
import { Toast, EmptyState } from '../components/UI.jsx';
import { E } from '../data/entries.js';

export function Atlas({ F, setF, fav, tog }) {
  const [displayCount, setDisplayCount] = useState(12);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'gold' });

  // Filter state extraction
  const q = F.q || '';
  const cat = F.cat || 'All entries';
  const reg = F.reg || 'All';
  const arch = F.arch || 'All';
  const sort = F.sort || 'default';

  const cleanQuery = q.trim().toLowerCase();

  // Helper to trigger floating toast feedback
  const triggerToast = (msg, type = 'gold') => {
    setToast({ visible: true, message: msg, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  const handleBookmark = (entry, isNowSaved) => {
    triggerToast(
      isNowSaved
        ? `Saved ${entry.name} to your field journal`
        : `Removed ${entry.name} from favorites`,
      isNowSaved ? 'gold' : 'info'
    );
  };

  // State mutators
  const updateFilter = (delta) => {
    setF({ ...F, ...delta });
    setDisplayCount(12);
  };

  const clearAllFilters = () => {
    setF({ q: '', cat: 'All entries', reg: 'All', arch: 'All', sort: 'default' });
    setDisplayCount(12);
  };

  // Pre-calculated counts across the 22 archive entries
  const counts = useMemo(() => {
    return {
      total: E.length,
      archetypes: {
        All: E.length,
        Celestial: E.filter((e) => e.archetype === 'celestial').length,
        Nature: E.filter((e) => e.archetype === 'nature').length,
        Aquatic: E.filter((e) => e.archetype === 'aquatic').length,
        Earth: E.filter((e) => e.archetype === 'earth').length,
        Shadow: E.filter((e) => e.archetype === 'shadow').length,
      },
      categories: {
        All: E.length,
        Creatures: E.filter((e) => e.cat === 'Creatures').length,
        Deities: E.filter((e) => e.cat === 'Deities').length,
        Spirits: E.filter((e) => e.cat === 'Spirits').length,
      },
      regions: {
        All: E.length,
        Luzon: E.filter((e) => e.isl === 'Luzon').length,
        Visayas: E.filter((e) => e.isl === 'Visayas').length,
        Mindanao: E.filter((e) => e.isl === 'Mindanao').length,
        Archipelago: E.filter((e) => e.isl === 'Archipelago').length,
      },
    };
  }, []);

  // Filtered & Sorted Collection
  const filteredList = useMemo(() => {
    let result = E.filter((e) => {
      // Classification match
      const matchCat = cat === 'All entries' || cat === 'All' || e.cat === cat;
      // Region match (includes Archipelago for nationwide lore)
      const matchReg = reg === 'All' || e.isl === reg;
      // Archetype match
      const matchArch = arch === 'All' || e.archetype.toLowerCase() === arch.toLowerCase();
      // Full-text search match
      const matchQuery =
        !cleanQuery ||
        [
          e.name,
          e.tag,
          e.type,
          e.desc,
          e.reg,
          e.isl,
          e.archetype,
          e.assoc,
          ...(e.traits || []),
        ].some((text) => text && text.toLowerCase().includes(cleanQuery));

      return matchCat && matchReg && matchArch && matchQuery;
    });

    // Sort order
    if (sort === 'az') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'za') {
      result = [...result].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'archetype') {
      result = [...result].sort((a, b) => a.archetype.localeCompare(b.archetype));
    }

    return result;
  }, [cleanQuery, cat, reg, arch, sort]);

  const isDirty = Boolean(cleanQuery || cat !== 'All entries' || reg !== 'All' || arch !== 'All' || sort !== 'default');
  const visibleCards = filteredList.slice(0, displayCount);

  return html`
    <main class="sec atlas-page">
      <div class="wrap">
        <!-- 1. Visually Striking Introduction & Summary Stats -->
        <header class="atlas-intro">
          <div class="codex-eyebrow">
            <span class="eyebrow-pip">◇</span> The Living Archive · Illustrated Codex
          </div>
          <h1 class="atlas-heading">The Mythology Atlas</h1>
          <p class="atlas-lead">
            Step into the ancient archive of our islands. Explore, inspect, and collect 22 legendary beings,
            creator deities, nature spirits, and mythological creatures passed down across generations of oral folklore.
          </p>

          <!-- Archival Summary Metrics -->
          <div class="atlas-metrics-bar">
            <div class="metric-item">
              <span class="metric-val">22</span>
              <span class="metric-lbl">Folklore Records</span>
            </div>
            <div class="metric-sep" aria-hidden="true">|</div>
            <div class="metric-item">
              <span class="metric-val">${fav.length}</span>
              <span class="metric-lbl">In Your Journal</span>
            </div>
            <div class="metric-sep" aria-hidden="true">|</div>
            <div class="metric-item">
              <span class="metric-val">${filteredList.length}</span>
              <span class="metric-lbl">Matching Beings</span>
            </div>
          </div>
        </header>

        <!-- 2. Refined Search Bar -->
        <div class="atlas-search-section">
          <label class="atlas-search-box">
            <span class="search-sigil" aria-hidden="true"><${Mag} size=${20}/></span>
            <input
              type="text"
              value=${q}
              onInput=${(e) => updateFilter({ q: e.target.value })}
              placeholder="Search by creature name, region, domain, or traits (e.g. Tikbalang, Visayas, Moon)..."
              aria-label="Search the mythology atlas"
            />
            ${cleanQuery ? html`
              <button
                type="button"
                class="search-clear-btn"
                onClick=${() => updateFilter({ q: '' })}
                aria-label="Clear search input"
              >
                <${CloseIcon} size=${14}/>
              </button>
            ` : ''}
          </label>
        </div>

        <!-- 3. Multi-Dimensional Filter Controls Toolbar -->
        <div class="atlas-controls-panel">
          <!-- Archetype Filter Pills -->
          <div class="filter-group">
            <span class="filter-group-label">
              <${SparkleIcon} size=${12}/> Archetype
            </span>
            <div class="chips" role="group" aria-label="Filter by Archetype">
              ${['All', 'Celestial', 'Nature', 'Aquatic', 'Earth', 'Shadow'].map((a) => html`
                <button
                  key=${a}
                  class=${'ch' + (arch === a ? ' on' : '') + ` ch-${a.toLowerCase()}`}
                  aria-pressed=${arch === a}
                  onClick=${() => updateFilter({ arch: a })}
                >
                  <span class="ch-text">${a}</span>
                  <span class="ch-count">${counts.archetypes[a] || 0}</span>
                </button>
              `)}
            </div>
          </div>

          <!-- Classification & Region Filters Row -->
          <div class="filters-sub-row">
            <!-- Classification Group -->
            <div class="filter-group">
              <span class="filter-group-label">Classification</span>
              <div class="chips" role="group" aria-label="Filter by Classification">
                ${[
                  ['All entries', `All (${counts.categories.All})`],
                  ['Creatures', `Creatures (${counts.categories.Creatures})`],
                  ['Deities', `Deities (${counts.categories.Deities})`],
                  ['Spirits', `Spirits (${counts.categories.Spirits})`]
                ].map(([c, label]) => html`
                  <button
                    key=${c}
                    class=${'ch' + (cat === c ? ' on' : '')}
                    aria-pressed=${cat === c}
                    onClick=${() => updateFilter({ cat: c })}
                  >
                    ${label}
                  </button>
                `)}
              </div>
            </div>

            <!-- Region Group -->
            <div class="filter-group">
              <span class="filter-group-label">Origin / Island Group</span>
              <div class="chips" role="group" aria-label="Filter by Region">
                ${[
                  ['All', `All (${counts.regions.All})`],
                  ['Luzon', `Luzon (${counts.regions.Luzon})`],
                  ['Visayas', `Visayas (${counts.regions.Visayas})`],
                  ['Mindanao', `Mindanao (${counts.regions.Mindanao})`],
                  ['Archipelago', `Archipelago (${counts.regions.Archipelago})`]
                ].map(([r, label]) => html`
                  <button
                    key=${r}
                    class=${'ch' + (reg === r ? ' on' : '')}
                    aria-pressed=${reg === r}
                    onClick=${() => updateFilter({ reg: r })}
                  >
                    ${label}
                  </button>
                `)}
              </div>
            </div>

            <!-- Sorting Control -->
            <div class="filter-group sort-group">
              <span class="filter-group-label">Sort Records</span>
              <div class="sort-select-wrapper">
                <select
                  class="sort-select"
                  value=${sort}
                  onChange=${(e) => updateFilter({ sort: e.target.value })}
                  aria-label="Sort collection entries"
                >
                  <option value="default">Default · Catalog ID</option>
                  <option value="az">Alphabetical · A to Z</option>
                  <option value="za">Alphabetical · Z to A</option>
                  <option value="archetype">By Archetype</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Active Filter Chips & Reset Bar -->
          ${isDirty ? html`
            <div class="active-filters-bar">
              <div class="active-tags">
                <span class="active-tag-label">Active Filters:</span>
                ${cleanQuery ? html`
                  <span class="active-pill">
                    Search: “${q.trim()}”
                    <button onClick=${() => updateFilter({ q: '' })} aria-label="Remove search filter">×</button>
                  </span>
                ` : ''}
                ${arch !== 'All' ? html`
                  <span class="active-pill">
                    Archetype: ${arch}
                    <button onClick=${() => updateFilter({ arch: 'All' })} aria-label="Remove archetype filter">×</button>
                  </span>
                ` : ''}
                ${cat !== 'All entries' && cat !== 'All' ? html`
                  <span class="active-pill">
                    Category: ${cat}
                    <button onClick=${() => updateFilter({ cat: 'All entries' })} aria-label="Remove category filter">×</button>
                  </span>
                ` : ''}
                ${reg !== 'All' ? html`
                  <span class="active-pill">
                    Region: ${reg}
                    <button onClick=${() => updateFilter({ reg: 'All' })} aria-label="Remove region filter">×</button>
                  </span>
                ` : ''}
                ${sort !== 'default' ? html`
                  <span class="active-pill">
                    Sort: ${sort.toUpperCase()}
                    <button onClick=${() => updateFilter({ sort: 'default' })} aria-label="Reset sort">×</button>
                  </span>
                ` : ''}
              </div>
              <button class="lnk reset-all-btn" onClick=${clearAllFilters}>
                Clear all filters →
              </button>
            </div>
          ` : ''}
        </div>

        <!-- 4. Card Collection Grid or Empty State -->
        ${filteredList.length === 0 ? html`
          <${EmptyState}
            title="No Mythological Beings Found"
            description="The oral records contain no stories matching your current filters or search term. Try selecting another archetype, broadening your region, or clearing the search."
            action=${html`
              <button class="btn" onClick=${clearAllFilters}>
                Clear All Filters <${Arw}/>
              </button>
            `}
          />
        ` : html`
          <div>
            <!-- Results Header count -->
            <div class="atlas-results-header">
              <span class="results-count" aria-live="polite">
                Showing ${visibleCards.length} of ${filteredList.length} ${filteredList.length === 1 ? 'legendary figure' : 'legendary figures'}
              </span>
            </div>

            <!-- Collectible Cards Grid with 3D Tilt & Foil -->
            <${Grid}
              list=${visibleCards}
              fav=${fav}
              tog=${tog}
              onBookmark=${handleBookmark}
            />

            <!-- Pagination & Reveal More -->
            <div class="atlas-pagination">
              ${filteredList.length > displayCount ? html`
                <div class="pagination-actions">
                  <button
                    class="btn ghost"
                    onClick=${() => setDisplayCount(displayCount + 8)}
                  >
                    Reveal More Stories (${filteredList.length - displayCount} remaining) <${Arw}/>
                  </button>
                  <button
                    class="lnk show-all-lnk"
                    onClick=${() => setDisplayCount(filteredList.length)}
                  >
                    Show all ${filteredList.length} records →
                  </button>
                </div>
              ` : html`
                <div class="atlas-edge-notice">
                  <div class="edge-sigil" aria-hidden="true">◈</div>
                  <p>You have arrived at the edge of this collection. All 22 ancestral records have been revealed.</p>
                </div>
              `}
            </div>
          </div>
        `}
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
