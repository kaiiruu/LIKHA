import { useState } from 'react';
import { html } from '../lib/html.js';
import { Grid } from '../components/Card.jsx';
import { E } from '../data/entries.js';
import { Button, Badge, ProgressBar, EmptyState } from '../components/UI.jsx';
import { Arw, CompassIcon, ScrollIcon, BM, SparkleIcon, InfoIcon, ShieldIcon } from '../components/Icons.jsx';

const getExplorerRank = (exploredCount, total) => {
  const pct = Math.round((exploredCount / total) * 100);
  if (exploredCount === total) return { title: 'Grand Archon of the Archipelago', rank: 'Master Chronicler', tier: 'Omniscient' };
  if (pct >= 60) return { title: 'Senior Lore Chronicler', rank: 'Archival Scholar', tier: 'Venerated' };
  if (pct >= 25) return { title: 'Journeyman of the Mists', rank: 'Folklore Explorer', tier: 'Adept' };
  if (exploredCount > 0) return { title: 'Apprentice Chronicler', rank: 'Curious Seeker', tier: 'Initiate' };
  return { title: 'Untraveled Chronicler', rank: 'First Wanderer', tier: 'Unattuned' };
};

export function Disc({ fav = [], seen = [], tog }) {
  const [tab, setTab] = useState('all'); // 'all' | 'unearthed' | 'treasured'

  // Deduplicate and filter valid indices
  const uniqueSeen = [...new Set(seen)].filter((idx) => typeof idx === 'number' && E[idx] !== undefined);
  const uniqueFav = [...new Set(fav)].filter((idx) => typeof idx === 'number' && E[idx] !== undefined);

  // Entities ordered with most recently visited / favorited first
  const recentExplored = [...uniqueSeen].reverse().map((idx) => E[idx]);
  const favoriteEntities = [...uniqueFav].reverse().map((idx) => E[idx]);

  const progressPercent = Math.round((uniqueSeen.length / E.length) * 100);
  const explorerRank = getExplorerRank(uniqueSeen.length, E.length);

  // Calculate island realms reached
  const islandsVisited = new Set(
    recentExplored.map((e) => e.isl).filter((isl) => isl && isl !== 'Archipelago')
  ).size;

  return html`
    <main class="sec" id="main-content">
      <div class="wrap">
        <!-- Field Journal Header -->
        <div class="journal-hero">
          <div class="codex-eyebrow">
            <span class="eyebrow-pip">◇</span> Personal Research Codex <span class="eyebrow-pip">◇</span>
          </div>
          <h1 class="codex-title" style=${{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', margin: '14px 0 16px' }}>
            My Field Journal
          </h1>
          <p class="codex-lead" style=${{ maxWidth: 720 }}>
            Your personal chronicle of the Philippine mythological archive. Here lies the living record of every spirit
            encountered, deity remembered, and legend treasured along your journey.
          </p>

          <!-- Metric Cards -->
          <div class="challenge-stats-grid">
            <div class="challenge-stat-card">
              <b>${String(uniqueSeen.length).padStart(2, '0')} / ${E.length}</b>
              <span>Folios Explored</span>
            </div>
            <div class="challenge-stat-card">
              <b>${progressPercent}%</b>
              <span>Archive Unveiled</span>
            </div>
            <div class="challenge-stat-card">
              <b>${String(uniqueFav.length).padStart(2, '0')}</b>
              <span>Treasured Legends</span>
            </div>
            <div class="challenge-stat-card">
              <b>${islandsVisited} of 3</b>
              <span>Realms Traversed</span>
            </div>
          </div>

          <!-- Dynamic Exploration Progress Banner -->
          <div class="journal-progress-banner">
            <div class="journal-progress-meta">
              <div>
                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)', marginBottom: 4 }}>
                  <span class="eyebrow-pip">✦</span> ${explorerRank.title} · ${explorerRank.rank}
                </div>
                <div class="progress-ratio">
                  ${uniqueSeen.length} of ${E.length} Philippine Legends Discovered
                </div>
              </div>
              <div class="progress-percent">
                ${progressPercent}% Complete
              </div>
            </div>
            <${ProgressBar}
              value=${uniqueSeen.length}
              max=${E.length}
              label="Archive exploration percentage"
              size="md"
            />
          </div>
        </div>

        <!-- Journal Section Navigation Tabs -->
        <div class="journal-tab-bar" role="tablist" aria-label="Journal sections">
          <button
            type="button"
            role="tab"
            class=${'journal-tab-btn' + (tab === 'all' ? ' active' : '')}
            aria-selected=${tab === 'all'}
            onClick=${() => setTab('all')}
          >
            <span>All Journal Records</span>
            <span class="journal-tab-badge">${uniqueSeen.length + uniqueFav.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            class=${'journal-tab-btn' + (tab === 'unearthed' ? ' active' : '')}
            aria-selected=${tab === 'unearthed'}
            onClick=${() => setTab('unearthed')}
          >
            <span>Records Unearthed</span>
            <span class="journal-tab-badge">${uniqueSeen.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            class=${'journal-tab-btn' + (tab === 'treasured' ? ' active' : '')}
            aria-selected=${tab === 'treasured'}
            onClick=${() => setTab('treasured')}
          >
            <span>Treasured Legends</span>
            <span class="journal-tab-badge">${uniqueFav.length}</span>
          </button>
        </div>

        <!-- TAB 1: ALL / TAB 2: UNEARTHED -->
        ${(tab === 'all' || tab === 'unearthed') && html`
          <section style=${{ marginBottom: 56 }} aria-labelledby="unearthed-heading">
            <div class="row" style=${{ alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <div class="codex-eyebrow">
                  <span class="eyebrow-pip">◈</span> Explored Folios
                </div>
                <h2 id="unearthed-heading" style=${{ fontSize: 'clamp(1.8rem, 4vw, 2.3rem)', margin: '4px 0 6px' }}>
                  Records Unearthed
                </h2>
                <p style=${{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Mythical beings and sacred deities whose entries you have visited and transcribed into memory.
                </p>
              </div>
              <span style=${{ fontSize: '0.85rem', color: 'var(--gold-bright)' }}>
                ${uniqueSeen.length} ${uniqueSeen.length === 1 ? 'entry' : 'entries'} documented
              </span>
            </div>

            ${recentExplored.length > 0 ? html`
              <${Grid} list=${recentExplored} fav=${fav} tog=${tog}/>
            ` : html`
              <div class="codex-panel panel-ornate" style=${{ padding: '54px 24px', textAlign: 'center' }}>
                <div class="codex-emblem-seal" style=${{ width: 90, height: 90, margin: '0 auto 20px' }} aria-hidden="true">
                  <${ScrollIcon} size=${36} className="text-gold"/>
                </div>
                <div class="codex-eyebrow">The Journal is Untraveled</div>
                <h3 style=${{ fontSize: '1.6rem', margin: '8px 0 10px', color: 'var(--gold-pale)' }}>
                  No Chronicles Unearthed Yet
                </h3>
                <p style=${{ maxWidth: 500, margin: '0 auto 24px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Your field notebook is waiting for its first discovery. Journey into the Mythology Atlas and open creature records to transcribe them here.
                </p>
                <${Button} variant="primary" href="#atlas" icon=${html`<${CompassIcon}/>`}>
                  Explore the Mythology Atlas
                <//>
              </div>
            `}
          </section>
        `}

        <!-- TAB 1: ALL / TAB 3: TREASURED LEGENDS -->
        ${(tab === 'all' || tab === 'treasured') && html`
          <section style=${{ marginBottom: 56 }} aria-labelledby="treasured-heading">
            <div class="row" style=${{ alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <div class="codex-eyebrow">
                  <span class="eyebrow-pip">◈</span> Talismans of Remembrance
                </div>
                <h2 id="treasured-heading" style=${{ fontSize: 'clamp(1.8rem, 4vw, 2.3rem)', margin: '4px 0 6px' }}>
                  Treasured Legends
                </h2>
                <p style=${{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  The spirits, guardians, and creatures you have chosen to hold closest to your heart.
                </p>
              </div>
              <a class="lnk" href="#favorites">
                View in full favorites view →
              </a>
            </div>

            ${favoriteEntities.length > 0 ? html`
              <${Grid} list=${favoriteEntities} fav=${fav} tog=${tog}/>
            ` : html`
              <div class="codex-panel panel-ornate" style=${{ padding: '54px 24px', textAlign: 'center' }}>
                <div class="codex-emblem-seal" style=${{ width: 90, height: 90, margin: '0 auto 20px' }} aria-hidden="true">
                  <${BM} on=${true} size=${34} className="text-gold"/>
                </div>
                <div class="codex-eyebrow">No Talismans Bound</div>
                <h3 style=${{ fontSize: '1.6rem', margin: '8px 0 10px', color: 'var(--gold-pale)' }}>
                  No Treasured Legends Saved
                </h3>
                <p style=${{ maxWidth: 500, margin: '0 auto 24px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Whenever a tale moves you, tap the talisman bookmark on any card or creature dossier to preserve it here for easy return.
                </p>
                <${Button} variant="ghost" href="#atlas" icon=${html`<${Arw}/>`}>
                  Find Stories in the Atlas
                <//>
              </div>
            `}
          </section>
        `}

        <!-- Offline & LocalStorage Browser Disclosure -->
        <div class="journal-notice-card">
          <${InfoIcon} size=${18} className="notice-icon"/>
          <div>
            <strong style=${{ color: 'var(--gold-pale)', display: 'block', marginBottom: 2 }}>
              Local Codex Preservation Notice
            </strong>
            <span>
              Your personal Field Journal progress and bookmarked favorites are preserved directly inside your current browser’s local storage.
              They are entirely private and not synchronized across external servers or separate devices.
              Clearing your browser cache or site data will reset these chronicles.
            </span>
          </div>
        </div>
      </div>
    </main>
  `;
}
