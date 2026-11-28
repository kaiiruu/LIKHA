import { useState } from 'react';
import { html } from '../lib/html.js';
import { Arw, Mag, ScrollIcon, SparkleIcon, CheckIcon, CloseIcon, ShieldIcon, CompassIcon, InfoIcon } from '../components/Icons.jsx';
import { Button, Badge, ProgressBar } from '../components/UI.jsx';
import { CL, M } from '../data/claims.js';
import { byName } from '../data/entries.js';
import { prof } from '../lib/nav.js';
import { ST, SV } from '../lib/storage.js';

const getMythRank = (sc) => {
  if (sc === 6) {
    return {
      title: 'Grand Archon of Folklore',
      rank: 'Master Archival Researcher',
      desc: 'Flawless cultural discernment! You effortlessly distinguish ancient cosmological narratives from living community traditions and contemporary cinematic adaptations.'
    };
  }
  if (sc >= 4) {
    return {
      title: 'Senior Codex Scholar',
      rank: 'Folklore Investigator',
      desc: 'Exceptional cultural intuition! You grasp how Philippine oral traditions evolve between sacred belief, folk custom, and modern media.'
    };
  }
  if (sc >= 2) {
    return {
      title: 'Archive Apprentice',
      rank: 'Curious Chronicler',
      desc: 'A promising researcher. The subtle boundaries between sacred myth, folk courtesies, and commercial retellings are beginning to reveal themselves.'
    };
  }
  return {
    title: 'Novice Chronicler',
    rank: 'Mythology Aspirant',
    desc: 'Every journey of discernment begins with curiosity. Return to the archival entries to uncover the authentic cultural roots of our legends.'
  };
};

export function Myth() {
  const [s, setS] = useState('intro'); // 'intro' | 'play' | 'done'
  const [i, setI] = useState(0);
  const [pk, setPk] = useState(null);
  const [rv, setRv] = useState(false);
  const [ans, setAns] = useState([]);
  const [best, setBest] = useState(() => ST('likha-myth-best', null));
  const [isNewBest, setIsNewBest] = useState(false);

  const m = M[i];
  const en = byName(m.n);

  const start = () => {
    setS('play');
    setI(0);
    setPk(null);
    setRv(false);
    setAns([]);
    setIsNewBest(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const leave = () => {
    setS('intro');
    setI(0);
    setPk(null);
    setRv(false);
    setAns([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const check = () => {
    if (pk === null) return;
    const isCorrect = pk === m.a;
    setRv(true);
    setAns((prev) => [...prev, isCorrect]);
  };

  const next = () => {
    if (i === M.length - 1) {
      // Completed all claims
      const currentAns = [...ans];
      const sc = currentAns.filter(Boolean).length;
      const rankInfo = getMythRank(sc);

      const prevBest = ST('likha-myth-best', null);
      if (!prevBest || sc > (prevBest.score || 0)) {
        const newBestRec = {
          score: sc,
          total: M.length,
          percent: Math.round((sc / M.length) * 100),
          title: rankInfo.title,
          rank: rankInfo.rank,
          date: new Date().toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
        };
        SV('likha-myth-best', newBestRec);
        setBest(newBestRec);
        setIsNewBest(true);
      } else {
        setBest(prevBest);
        setIsNewBest(false);
      }
      setS('done');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setI((prev) => prev + 1);
      setPk(null);
      setRv(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /* --------------------------------------------------------------------------
     SCREEN 1: INTRODUCTION SCREEN
     -------------------------------------------------------------------------- */
  if (s === 'intro') {
    return html`
      <main class="sec" id="main-content">
        <div class="wrap">
          <div class="challenge-intro-hero">
            <div class="codex-emblem-seal" aria-hidden="true">
              <${Mag} size=${52} className="text-gold"/>
            </div>

            <div class="codex-eyebrow">
              <span class="eyebrow-pip">◇</span> Archival Lore Verification <span class="eyebrow-pip">◇</span>
            </div>
            <h1 class="codex-title" style=${{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', margin: '14px 0 18px' }}>
              Myth or Misinformation?
            </h1>
            <p class="codex-lead" style=${{ maxWidth: 680, margin: '0 auto 28px' }}>
              Folklore is alive and constantly evolving across centuries.
              Can you distinguish an ancient mythological belief from a documented living cultural practice,
              or a 20th-century modern media adaptation?
            </p>

            ${best && html`
              <div class="record-badge" style=${{ margin: '0 auto 24px' }}>
                <${SparkleIcon} size=${14}/> Personal Best: ${best.score} / ${best.total || 6} verified (${best.rank}) · ${best.date}
              </div>
            `}

            <div class="challenge-stats-grid">
              <div class="challenge-stat-card">
                <b>${M.length}</b>
                <span>Folklore Claims</span>
              </div>
              <div class="challenge-stat-card">
                <b>3 Types</b>
                <span>Classifications</span>
              </div>
              <div class="challenge-stat-card">
                <b>Archival</b>
                <span>Documented Sources</span>
              </div>
              <div class="challenge-stat-card">
                <b>${best ? `${best.percent}%` : '0%'}</b>
                <span>${best ? 'Best Accuracy' : 'Unverified Record'}</span>
              </div>
            </div>

            <div class="challenge-rules-panel">
              <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                <span class="eyebrow-pip">✦</span> The Three Archival Classifications
              </div>
              <div class="challenge-rules-list">
                ${CL.map((c, k) => html`
                  <div key=${k} class="challenge-rule-item">
                    <span class="challenge-rule-num">${k + 1}</span>
                    <div>
                      <strong style=${{ color: 'var(--gold-pale)', display: 'block', marginBottom: 2 }}>${c[0]}</strong>
                      <span style=${{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>${c[1]} — <em>${c[2]}</em></span>
                    </div>
                  </div>
                `)}
              </div>
            </div>

            <div style=${{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <${Button} variant="primary" size="lg" onClick=${start} icon=${html`<${Arw}/>`}>
                Start Investigation
              <//>
              <${Button} variant="ghost" size="lg" href="#atlas" icon=${html`<${CompassIcon}/>`}>
                Browse the Atlas
              <//>
            </div>
          </div>
        </div>
      </main>
    `;
  }

  /* --------------------------------------------------------------------------
     SCREEN 2: RESULTS SCREEN (INVESTIGATION REPORT)
     -------------------------------------------------------------------------- */
  if (s === 'done') {
    const sc = ans.filter(Boolean).length;
    const rankInfo = getMythRank(sc);
    const miss = M.filter((_, k) => !ans[k]);
    const accuracy = Math.round((sc / M.length) * 100);

    return html`
      <main class="sec" id="main-content">
        <div class="wrap" style=${{ maxWidth: 960 }}>
          <div style=${{ textAlign: 'center', marginBottom: 40 }}>
            <div class="codex-eyebrow">
              <span class="eyebrow-pip">◇</span> Investigation Report Completed <span class="eyebrow-pip">◇</span>
            </div>
            <h1 style=${{ fontSize: 'clamp(2.3rem, 6vw, 3.6rem)', margin: '14px 0 16px' }}>
              Folklore Context Documented
            </h1>
            <p class="codex-lead" style=${{ maxWidth: 640, margin: '0 auto' }}>
              Your examination of Philippine folklore claims has been recorded into the archival annals.
            </p>
          </div>

          <div class="results-card">
            <div class="results-grid">
              <div class="results-ring-container">
                <div class="results-ring">
                  <b>${sc} / ${M.length}</b>
                  <span>${accuracy}% Verified</span>
                </div>
              </div>

              <div style=${{ flex: 1, minWidth: 260 }}>
                ${isNewBest && html`
                  <div class="record-badge">
                    <${SparkleIcon} size=${14}/> ✦ New Investigation Record! ✦
                  </div>
                `}
                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                  ${rankInfo.rank}
                </div>
                <h2 style=${{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', margin: '6px 0 12px' }}>
                  ${rankInfo.title}
                </h2>
                <p style=${{ color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                  ${rankInfo.desc}
                </p>

                <${ProgressBar} value=${sc} max=${M.length} size="md" label="Investigation accuracy"/>

                <div class="rs" style=${{ marginTop: 18 }}>
                  <span style=${{ color: '#7fd096', fontWeight: 600 }}>
                    ✓ ${String(sc).padStart(2, '0')} Verified Accurately
                  </span>
                  <span style=${{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                    ◇ ${String(M.length - sc).padStart(2, '0')} Misclassified
                  </span>
                  <span style=${{ color: 'var(--text-muted)' }}>
                    ${accuracy}% Discernment
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div style=${{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', margin: '36px 0 54px' }}>
            <${Button} variant="primary" size="md" onClick=${start} icon=${html`<${Arw}/>`}>
              Investigate Again
            <//>
            <${Button} variant="ghost" size="md" href="#atlas" icon=${html`<${CompassIcon}/>`}>
              Explore the Atlas
            <//>
            <${Button} variant="outline" size="md" href="#trial" icon=${html`<${ShieldIcon}/>`}>
              Challenge Trial of Ancestors
            <//>
          </div>

          ${miss.length > 0 && html`
            <div style=${{ marginTop: 40, borderTop: '1px solid var(--line-soft)', paddingTop: 36 }}>
              <div class="codex-eyebrow">
                <span class="eyebrow-pip">✦</span> Claims to Re-examine
              </div>
              <h2 style=${{ margin: '10px 0 20px', fontSize: '1.8rem' }}>
                Deepen your knowledge of misclassified statements
              </h2>
              <p style=${{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.95rem' }}>
                Examine the cultural context and authentic classification behind these folklore statements.
              </p>

              <div class="three" style=${{ marginTop: 0 }}>
                ${miss.map((item) => {
                  const x = byName(item.n);
                  return html`
                    <a key=${item.n} class="missed-story-card" href=${'#' + prof(x)}>
                      <img src=${x.img} alt=${x.name} loading="lazy"/>
                      <div style=${{ flex: 1, minWidth: 0 }}>
                        <div style=${{ fontSize: '0.72rem', color: 'var(--gold-bright)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          ${CL[item.a][0]} · ${item.ctx}
                        </div>
                        <h3 style=${{ fontSize: '1.2rem', margin: '2px 0 4px', color: 'var(--gold-pale)' }}>
                          ${item.n}
                        </h3>
                        <p style=${{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          ${item.h}
                        </p>
                      </div>
                      <${Arw} size=${16} className="text-gold"/>
                    </a>
                  `;
                })}
              </div>
            </div>
          `}
        </div>
      </main>
    `;
  }

  /* --------------------------------------------------------------------------
     SCREEN 3: CLAIM INVESTIGATION INTERFACE
     -------------------------------------------------------------------------- */
  return html`
    <main class="sec" id="main-content">
      <div class="wrap">
        <!-- Top Dossier Navigation & Progress -->
        <div class="row" style=${{ alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style=${{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span class="codex-eyebrow" style=${{ margin: 0 }}>
              <span class="eyebrow-pip">◇</span> Claim ${String(i + 1).padStart(2, '0')} of ${String(M.length).padStart(2, '0')}
            </span>
            <${Badge} label=${m.ctx} variant="gold" size="sm"/>
          </div>
          <button class="lnk" style=${{ color: 'var(--text-muted)' }} onClick=${leave} aria-label="Exit the investigation">
            Exit Investigation ×
          </button>
        </div>

        <${ProgressBar}
          value=${i + (rv ? 1 : 0)}
          max=${M.length}
          label=${`Claim ${i + 1} of ${M.length}`}
          size="sm"
        />

        <div class="qlay" style=${{ marginTop: 32 }}>
          <!-- Left Column: The Statement & 3 Classification Choices -->
          <div>
            <div class="myth-claim-card">
              <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style=${{ fontSize: '0.75rem', color: 'var(--gold-bright)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Archival Lore Statement · ${m.n}
                </span>
                <${Badge} label=${m.ctx} variant="default" size="sm"/>
              </div>
              <div class="myth-claim-quote">
                ${m.cl}
              </div>
            </div>

            <div style=${{ marginBottom: 14 }}>
              <span class="codex-eyebrow" style=${{ color: 'var(--gold-bright)', fontSize: '0.8rem' }}>
                ${rv ? 'Archival Classification Record' : 'How would you classify this statement?'}
              </span>
            </div>

            <!-- The 3 Classification Choice Buttons -->
            <div role="radiogroup" aria-label="Folklore classification options">
              ${CL.map((c, k) => {
                const isSelected = pk === k;
                const isCorrect = k === m.a;
                let optClass = 'codex-choice';
                if (!rv && isSelected) optClass += ' selected';
                if (rv && isCorrect) optClass += ' correct';
                if (rv && isSelected && !isCorrect) optClass += ' incorrect';

                return html`
                  <button
                    key=${k}
                    type="button"
                    class=${optClass}
                    disabled=${rv}
                    role="radio"
                    aria-checked=${isSelected}
                    onClick=${() => setPk(k)}
                  >
                    <span class="choice-sigil" aria-hidden="true">${k + 1}</span>
                    <div class="choice-body">
                      <div class="choice-title">${c[0]}</div>
                      <div class="choice-sub">${c[1]}</div>
                    </div>
                    <span class="choice-indicator" aria-hidden="true">
                      ${rv && isCorrect ? '✓' : rv && isSelected && !isCorrect ? '✕' : ''}
                    </span>
                  </button>
                `;
              })}
            </div>

            <!-- Action Controls -->
            <div style=${{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
              ${!rv ? html`
                <div style=${{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <${Button}
                    variant="primary"
                    size="md"
                    disabled=${pk === null}
                    onClick=${check}
                    icon=${html`<${Arw}/>`}
                  >
                    Verify Classification
                  <//>
                  <span style=${{ fontSize: '0.82rem', color: pk === null ? 'var(--text-muted)' : 'var(--gold-bright)' }}>
                    ${pk === null ? 'Select a classification to reveal the context' : 'Ready to verify classification'}
                  </span>
                </div>
              ` : html`
                <div class=${'codex-verdict-banner ' + (pk === m.a ? 'correct' : 'incorrect')}>
                  <span>${pk === m.a ? '✓' : '✕'}</span>
                  <span>
                    ${pk === m.a
                      ? 'Accurately classified! You recognized the true nature of this claim.'
                      : `In this archive, this statement is classified as ${CL[m.a][0]}.`}
                  </span>
                </div>
              `}
            </div>
          </div>

          <!-- Right Column: Archival Dossier & Explanation -->
          <div aria-live="polite">
            ${!rv ? html`
              <div class="codex-dossier-card">
                <div class="codex-dossier-media">
                  <img src=${en.img} alt=${en.name} loading="lazy"/>
                  <div class="codex-dossier-badge-overlay">
                    <${Badge} label=${en.arc || 'Folklore'} variant=${en.arc || 'gold'} size="sm"/>
                    <${Badge} label=${en.isl || 'Archipelago'} variant="default" size="sm"/>
                  </div>
                </div>
                <div class="codex-dossier-content">
                  <div>
                    <div class="codex-eyebrow">
                      <span class="eyebrow-pip">◇</span> Subject Profile
                    </div>
                    <h3 style=${{ fontSize: '1.5rem', color: 'var(--gold-pale)', margin: '4px 0 2px' }}>
                      ${en.name}
                    </h3>
                    <div style=${{ fontSize: '0.82rem', color: 'var(--gold-bright)' }}>
                      ${en.tag}
                    </div>
                  </div>

                  <p style=${{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    A ${en.type ? en.type.toLowerCase() : 'mythical figure'} of ${en.isl ? en.isl : 'Philippine'} oral tradition.
                    Consider whether the claim describes a cosmological sacred tale, an active social courtesy, or a modern media invention.
                  </p>

                  <div class="citation-box" style=${{ marginTop: 'auto' }}>
                    <div class="citation-box-header">
                      <${ScrollIcon} size=${12}/> Archival Inquiry
                    </div>
                    Select one of the three classifications on the left to unlock the folklorist's analysis and historical citations.
                  </div>
                </div>
              </div>
            ` : html`
              <div class="codex-dossier-card">
                <div class="codex-dossier-media">
                  <img src=${en.img} alt=${en.name} loading="lazy"/>
                  <div class="codex-dossier-badge-overlay">
                    <${Badge} label=${CL[m.a][0]} variant="gold" size="sm"/>
                    <${Badge} label=${en.isl || 'Archipelago'} variant="default" size="sm"/>
                  </div>
                </div>
                <div class="codex-dossier-content">
                  <div>
                    <div class="codex-eyebrow" style=${{ color: pk === m.a ? '#7fd096' : 'var(--gold-bright)' }}>
                      ${CL[m.a][0]} · ${CL[m.a][2]}
                    </div>
                    <h3 style=${{ fontSize: '1.6rem', margin: '4px 0 8px', color: 'var(--gold-pale)' }}>
                      ${m.h}
                    </h3>
                  </div>

                  <p style=${{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    ${m.t}
                  </p>

                  ${m.ref && html`
                    <div class="citation-box">
                      <div class="citation-box-header">
                        <${ScrollIcon} size=${12}/> Archival Citation
                      </div>
                      ${m.ref}
                    </div>
                  `}

                  <div style=${{ marginTop: 'auto', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <a class="lnk" href=${'#' + prof(en)} style=${{ alignSelf: 'flex-start' }}>
                      Explore the full ${en.name} record in the Atlas →
                    </a>

                    <${Button} variant="primary" size="md" onClick=${next} icon=${html`<${Arw}/>`}>
                      ${i === M.length - 1 ? 'View Investigation Report' : 'Next Claim'}
                    <//>
                  </div>
                </div>
              </div>
            `}
          </div>
        </div>
      </div>
    </main>
  `;
}
