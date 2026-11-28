import { useState } from 'react';
import { html } from '../lib/html.js';
import { Arw, BM, CompassIcon, ScrollIcon, SparkleIcon, FilterIcon, InfoIcon } from '../components/Icons.jsx';
import { Grid } from '../components/Card.jsx';
import { E } from '../data/entries.js';
import { Button, Badge } from '../components/UI.jsx';

export function Favs({ fav = [], tog }) {
  const [c, setC] = useState('All');
  const [az, setAz] = useState(false);

  // Filter valid entries from favorite indices
  const uniqueFav = [...new Set(fav)].filter((idx) => typeof idx === 'number' && E[idx] !== undefined);
  const all = [...uniqueFav].reverse().map((i) => E[i]);
  const cats = [...new Set(all.map((e) => e.type))];

  let filtered = all.filter((e) => c === 'All' || e.type === c);
  if (az) {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  return html`
    <main class="sec" id="main-content">
      <div class="wrap">
        <!-- Header -->
        <div class="journal-hero">
          <div class="row" style=${{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div class="codex-eyebrow" style=${{ margin: 0 }}>
              <span class="eyebrow-pip">◇</span> Personal Research Codex <span class="eyebrow-pip">◇</span>
            </div>
            <a class="lnk" href="#my-discoveries" style=${{ fontSize: '0.85rem' }}>
              ← Return to Field Journal
            </a>
          </div>

          <h1 class="codex-title" style=${{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', margin: '14px 0 16px' }}>
            Treasured Legends
          </h1>
          <p class="codex-lead" style=${{ maxWidth: 680 }}>
            Keep the legends and spirits that resonate with your spirit.
            Revisit your preserved folios whenever curiosity calls or you wish to reflect upon their ancestral wisdom.
          </p>

          <!-- Filter & Sorting Bar -->
          <div class="row" style=${{ marginTop: 28, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div class="chips" role="group" aria-label="Filter favorites by classification">
              <button
                type="button"
                class=${'ch' + (c === 'All' ? ' on' : '')}
                onClick=${() => setC('All')}
              >
                All Saved · ${all.length}
              </button>
              ${cats.map((catName) => html`
                <button
                  key=${catName}
                  type="button"
                  class=${'ch' + (c === catName ? ' on' : '')}
                  onClick=${() => setC(catName)}
                >
                  ${catName} · ${all.filter((e) => e.type === catName).length}
                </button>
              `)}
            </div>

            ${all.length > 1 && html`
              <button
                type="button"
                class="lnk"
                style=${{ color: 'var(--gold-bright)', fontSize: '0.88rem' }}
                onClick=${() => setAz(!az)}
              >
                Sort: ${az ? 'Name (A–Z)' : 'Recently Saved'} ↓
              </button>
            `}
          </div>
        </div>

        <!-- Cards Grid or Empty State -->
        ${filtered.length > 0 ? html`
          <${Grid} list=${filtered} fav=${fav} tog=${tog}/>
        ` : all.length > 0 ? html`
          <div class="codex-panel panel-ornate" style=${{ padding: '54px 24px', textAlign: 'center', marginTop: 24 }}>
            <div class="codex-eyebrow">Category Filter</div>
            <h3 style=${{ fontSize: '1.6rem', margin: '8px 0 10px', color: 'var(--gold-pale)' }}>
              No ${c} Entries in Favorites
            </h3>
            <p style=${{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 20 }}>
              You have not saved any beings classified under ${c}.
            </p>
            <${Button} variant="ghost" size="sm" onClick=${() => setC('All')}>
              Show All Saved (${all.length})
            <//>
          </div>
        ` : html`
          <div class="codex-panel panel-ornate" style=${{ padding: '64px 24px', textAlign: 'center', marginTop: 24 }}>
            <div class="codex-emblem-seal" style=${{ width: 96, height: 96, margin: '0 auto 22px' }} aria-hidden="true">
              <${BM} on=${true} size=${38} className="text-gold"/>
            </div>
            <div class="codex-eyebrow">No Talismans Bound</div>
            <h2 style=${{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', margin: '8px 0 14px', color: 'var(--gold-pale)' }}>
              No Treasured Legends Yet
            </h2>
            <p style=${{ maxWidth: 520, margin: '0 auto 28px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Tap the talisman bookmark on any collectible creature card or profile in the Atlas to assemble your own pantheon here.
            </p>
            <div style=${{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <${Button} variant="primary" size="md" href="#atlas" icon=${html`<${CompassIcon}/>`}>
                Explore the Mythology Atlas
              <//>
              <${Button} variant="ghost" size="md" href="#my-discoveries" icon=${html`<${ScrollIcon}/>`}>
                Open Field Journal
              <//>
            </div>
          </div>
        `}

        <!-- Footer Meta Notice -->
        <div class="row" style=${{ marginTop: 48, fontSize: '0.82rem', color: 'var(--text-muted)', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style=${{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <${InfoIcon} size=${14} className="text-gold"/>
            <span>Favorites are preserved within your local browser storage.</span>
          </div>
          <a class="lnk" href="#atlas">
            Discover your next favorite in the atlas →
          </a>
        </div>
      </div>
    </main>
  `;
}
