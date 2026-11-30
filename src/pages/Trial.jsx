import { useState, useEffect } from 'react';
import { html } from '../lib/html.js';
import heroImg from '../assets/hero.jpg';
import { Arw, Sun, ShieldIcon, SparkleIcon, CheckIcon, CloseIcon, ScrollIcon, DiamondGlyph, CompassIcon } from '../components/Icons.jsx';
import { Button, Badge, ProgressBar } from '../components/UI.jsx';
import { Q, TIERS } from '../data/trial.js';
import { byName } from '../data/entries.js';
import { prof } from '../lib/nav.js';
import { ST, SV } from '../lib/storage.js';

const getTrialRank = (sc) => {
  if (sc === 10) {
    return {
      title: 'Master of Legends',
      rank: 'Grand Babaylan Chronicler',
      desc: 'Every sacred story, remembered in radiant clarity. The ancestral memory lives strong within you.'
    };
  }
  if (sc >= 8) {
    return {
      title: 'Keeper of Legends',
      rank: 'Guardian of the Sacred Balete',
      desc: 'A keen mind and a profound connection to the spirits and deities of our archipelago.'
    };
  }
  if (sc >= 5) {
    return {
      title: 'Seeker of Stories',
      rank: 'Seeker of the Ancient Mists',
      desc: 'You walk the hidden paths with courage. Deeper folkloric secrets await your discovery.'
    };
  }
  return {
    title: 'Curious Wanderer',
    rank: 'Wanderer of the Archipelago',
    desc: 'Every great chronicler begins with a single step. Return to the codex to uncover more.'
  };
};

const shuffleQuestions = (questions) => {
  const shuffled = [...questions];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

export function Trial() {
  const [s, setS] = useState('intro'); // 'intro' | 'quiz' | 'done'
  const [i, setI] = useState(0);
  const [trialQuestions, setTrialQuestions] = useState(Q);
  const [sel, setSel] = useState(null);
  const [chk, setChk] = useState(false);
  const [ans, setAns] = useState([]);
  const [best, setBest] = useState(() => ST('likha-trial-best', null));
  const [isNewBest, setIsNewBest] = useState(false);

  const q = trialQuestions[i];
  const en = byName(q.n);

  const start = () => {
    setTrialQuestions(shuffleQuestions(Q));
    setS('quiz');
    setI(0);
    setSel(null);
    setChk(false);
    setAns([]);
    setIsNewBest(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const leave = () => {
    setS('intro');
    setI(0);
    setSel(null);
    setChk(false);
    setAns([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const check = () => {
    if (sel === null) return;
    const isCorrect = sel === q.a;
    setChk(true);
    setAns((prev) => [...prev, isCorrect]);
  };

  const next = () => {
    if (i === Q.length - 1) {
      // Completed all questions
      const currentAns = [...ans];
      // ans is already populated in check()
      const sc = currentAns.filter(Boolean).length;
      const rankInfo = getTrialRank(sc);

      const prevBest = ST('likha-trial-best', null);
      if (!prevBest || sc > (prevBest.score || 0)) {
        const newBestRec = {
          score: sc,
          total: Q.length,
          percent: Math.round((sc / Q.length) * 100),
          title: rankInfo.title,
          rank: rankInfo.rank,
          date: new Date().toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
        };
        SV('likha-trial-best', newBestRec);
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
      setSel(null);
      setChk(false);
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
              <${ShieldIcon} size=${56} className="text-gold"/>
            </div>

            <div class="codex-eyebrow">
              <span class="eyebrow-pip">◇</span> The Sacred Rite of Knowledge <span class="eyebrow-pip">◇</span>
            </div>
            <h1 class="codex-title" style=${{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', margin: '14px 0 18px' }}>
              Trial of the Ancestors
            </h1>
            <p class="codex-lead" style=${{ maxWidth: 680, margin: '0 auto 28px' }}>
              Ten ancient riddles whispered across generations. Meet legendary deities, spirits, and mythical creatures,
              and prove your connection to the living memory of our islands.
            </p>

            ${best && html`
              <div class="record-badge" style=${{ margin: '0 auto 24px' }}>
                <${SparkleIcon} size=${14}/> Personal Best: ${best.score} / ${best.total || 10} (${best.rank}) · ${best.date}
              </div>
            `}

            <div class="challenge-stats-grid">
              <div class="challenge-stat-card">
                <b>10</b>
                <span>Ancient Riddles</span>
              </div>
              <div class="challenge-stat-card">
                <b>Self-Paced</b>
                <span>Untimed Folio</span>
              </div>
              <div class="challenge-stat-card">
                <b>3 Realms</b>
                <span>Luzon · Visayas · Mindanao</span>
              </div>
              <div class="challenge-stat-card">
                <b>${best ? `${best.percent}%` : '0%'}</b>
                <span>${best ? 'Best Accuracy' : 'Unclaimed Honor'}</span>
              </div>
            </div>

            <div class="challenge-rules-panel">
              <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                <span class="eyebrow-pip">✦</span> The Codex Protocol
              </div>
              <div class="challenge-rules-list">
                <div class="challenge-rule-item">
                  <span class="challenge-rule-num">1</span>
                  <span>Read each enigmatic verse and notice the archetypal nature of the spirit.</span>
                </div>
                <div class="challenge-rule-item">
                  <span class="challenge-rule-num">2</span>
                  <span>Select the matching mythical being from four archival candidates.</span>
                </div>
                <div class="challenge-rule-item">
                  <span class="challenge-rule-num">3</span>
                  <span>Verify your choice to unveil the sacred illustration and lore dossier.</span>
                </div>
              </div>
            </div>

            <div style=${{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <${Button} variant="primary" size="lg" onClick=${start} icon=${html`<${Arw}/>`}>
                Begin the Trial
              <//>
              <${Button} variant="ghost" size="lg" href="#atlas" icon=${html`<${CompassIcon}/>`}>
                Study the Atlas First
              <//>
            </div>
          </div>
        </div>
      </main>
    `;
  }

  /* --------------------------------------------------------------------------
     SCREEN 2: RESULTS SCREEN
     -------------------------------------------------------------------------- */
  if (s === 'done') {
    const sc = ans.filter(Boolean).length;
    const rankInfo = getTrialRank(sc);
    const miss = trialQuestions.filter((_, k) => !ans[k]);
    const accuracy = Math.round((sc / Q.length) * 100);

    return html`
      <main class="sec" id="main-content">
        <div class="wrap" style=${{ maxWidth: 960 }}>
          <div style=${{ textAlign: 'center', marginBottom: 40 }}>
            <div class="codex-eyebrow">
              <span class="eyebrow-pip">◇</span> The Rite is Concluded <span class="eyebrow-pip">◇</span>
            </div>
            <h1 style=${{ fontSize: 'clamp(2.3rem, 6vw, 3.6rem)', margin: '14px 0 16px' }}>
              The Stories Live On Through You
            </h1>
            <p class="codex-lead" style=${{ maxWidth: 640, margin: '0 auto' }}>
              Every answer recorded is another step into the sacred tapestry of Philippine oral tradition.
            </p>
          </div>

          <div class="results-card">
            <div class="results-grid">
              <div class="results-ring-container">
                <div class="results-ring">
                  <b>${sc} / 10</b>
                  <span>${accuracy}% Accuracy</span>
                </div>
              </div>

              <div style=${{ flex: 1, minWidth: 260 }}>
                ${isNewBest && html`
                  <div class="record-badge">
                    <${SparkleIcon} size=${14}/> ✦ New Ancestral Record Achieved! ✦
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

                <${ProgressBar} value=${sc} max=${10} size="md" label="Trial accuracy"/>

                <div class="rs" style=${{ marginTop: 18 }}>
                  <span style=${{ color: '#7fd096', fontWeight: 600 }}>
                    ✓ ${String(sc).padStart(2, '0')} Remembered
                  </span>
                  <span style=${{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                    ◇ ${String(10 - sc).padStart(2, '0')} To Rediscover
                  </span>
                  <span style=${{ color: 'var(--text-muted)' }}>
                    ${accuracy}% Mastery
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div style=${{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', margin: '36px 0 54px' }}>
            <${Button} variant="primary" size="md" onClick=${start} icon=${html`<${Arw}/>`}>
              Retake the Trial
            <//>
            <${Button} variant="ghost" size="md" href="#atlas" icon=${html`<${CompassIcon}/>`}>
              Explore the Atlas
            <//>
            <${Button} variant="outline" size="md" href="#myth-or-fact" icon=${html`<${ScrollIcon}/>`}>
              Challenge Myth or Fact
            <//>
          </div>

          ${miss.length > 0 && html`
            <div style=${{ marginTop: 40, borderTop: '1px solid var(--line-soft)', paddingTop: 36 }}>
              <div class="codex-eyebrow">
                <span class="eyebrow-pip">✦</span> Folios to Revisit
              </div>
              <h2 style=${{ margin: '10px 0 20px', fontSize: '1.8rem' }}>
                Return to the beings behind your missed riddles
              </h2>
              <p style=${{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.95rem' }}>
                Wisdom deepens with reflection. Open their ancestral entries in the archive to master their legends.
              </p>

              <div class="three" style=${{ marginTop: 0 }}>
                ${miss.map((m) => {
                  const x = byName(m.n);
                  return html`
                    <a key=${m.n} class="missed-story-card" href=${'#' + prof(x)}>
                      <img src=${x.img} alt=${x.name} loading="lazy"/>
                      <div style=${{ flex: 1, minWidth: 0 }}>
                        <div style=${{ fontSize: '0.72rem', color: 'var(--gold-bright)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          ${m.c}
                        </div>
                        <h3 style=${{ fontSize: '1.25rem', margin: '2px 0 4px', color: 'var(--gold-pale)' }}>
                          ${x.name}
                        </h3>
                        <p style=${{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          ${x.tag}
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
     SCREEN 3: QUESTION EXPERIENCE
     -------------------------------------------------------------------------- */
  return html`
    <main class="sec" id="main-content" style=${{ paddingTop: 'clamp(16px, 2.5vw, 28px)', paddingBottom: 'clamp(24px, 3.5vw, 40px)' }}>
      <div class="wrap">
        <!-- Top Folio Navigation & Progress -->
        <div class="row" style=${{ alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style=${{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span class="codex-eyebrow" style=${{ margin: 0 }}>
              <span class="eyebrow-pip">◇</span> Riddle ${String(i + 1).padStart(2, '0')} of ${String(Q.length).padStart(2, '0')}
            </span>
            <${Badge} label=${q.c} variant="gold" size="sm"/>
          </div>
          <button class="lnk" style=${{ color: 'var(--text-muted)' }} onClick=${leave} aria-label="Abandon the current trial">
            Abandon Trial ×
          </button>
        </div>

        <${ProgressBar}
          value=${i + (chk ? 1 : 0)}
          max=${Q.length}
          label=${`Question ${i + 1} of ${Q.length}`}
          size="sm"
        />

        <div class="qlay">
          <!-- Left Column: The Inquiry & Options -->
          <div>
            <div style=${{ marginBottom: 14 }}>
              <span style=${{ fontSize: '0.78rem', color: 'var(--gold-bright)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Enigma of the Archipelago
              </span>
              <h2 style=${{ fontSize: 'clamp(1.38rem, 2.5vw, 1.92rem)', margin: '6px 0 8px', lineHeight: 1.25 }}>
                ${q.q}
              </h2>
              <p style=${{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                ${chk ? 'Folio unveiled. Review the ancestral lore on the right.' : 'Select the mythical being that answers this verse:'}
              </p>
            </div>

            <!-- Multiple Choice Option Buttons -->
            <div role="radiogroup" aria-label="Answer options">
              ${q.o.map((o, k) => {
                const isSelected = sel === k;
                const isCorrect = k === q.a;
                let optClass = 'codex-choice';
                if (!chk && isSelected) optClass += ' selected';
                if (chk && isCorrect) optClass += ' correct';
                if (chk && isSelected && !isCorrect) optClass += ' incorrect';

                return html`
                  <button
                    key=${k}
                    type="button"
                    class=${optClass}
                    disabled=${chk}
                    role="radio"
                    aria-checked=${isSelected}
                    onClick=${() => setSel(k)}
                  >
                    <span class="choice-sigil" aria-hidden="true">${'ABCD'[k]}</span>
                    <div class="choice-body">
                      <div class="choice-title">${o}</div>
                    </div>
                    <span class="choice-indicator" aria-hidden="true">
                      ${chk && isCorrect ? '✓' : chk && isSelected && !isCorrect ? '✕' : ''}
                    </span>
                  </button>
                `;
              })}
            </div>

            <!-- Action Controls -->
            <div style=${{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              ${!chk ? html`
                <div style=${{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <${Button}
                    variant="primary"
                    size="md"
                    disabled=${sel === null}
                    onClick=${check}
                    icon=${html`<${Arw}/>`}
                  >
                    Verify Answer
                  <//>
                  <span style=${{ fontSize: '0.82rem', color: sel === null ? 'var(--text-muted)' : 'var(--gold-bright)' }}>
                    ${sel === null ? 'Select an answer to reveal the codex' : 'Ready to verify your answer'}
                  </span>
                </div>
              ` : html`
                <div class=${'codex-verdict-banner ' + (ans[i] ? 'correct' : 'incorrect')}>
                  <span>${ans[i] ? '✓' : '✕'}</span>
                  <span>
                    ${ans[i] ? 'Well remembered! The ancestral memory is preserved.' : 'The mists misled you this time. Discover the truth on the right.'}
                  </span>
                </div>
              `}
            </div>
          </div>

          <!-- Right Column: Codex Reveal Dossier -->
          <div aria-live="polite">
            ${!chk ? html`
              <div class="codex-dossier-card">
                <div class="codex-dossier-media">
                  <img src=${heroImg} alt="Ancient manuscripts" loading="lazy"/>
                </div>
                <div class="codex-dossier-content">
                  <div class="codex-eyebrow">
                    <span class="eyebrow-pip">◇</span> The Scribe's Counsel
                  </div>
                  <h3 style=${{ fontSize: '1.4rem', color: 'var(--gold-pale)' }}>
                    Listen closely to the old stories.
                  </h3>
                  <p style=${{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Each riddle echoes a being honored, feared, or whispered of by our ancestors.
                    Consider the elemental domain and islands where this being was first known.
                  </p>
                  <div class="citation-box" style=${{ marginTop: 'auto' }}>
                    <div class="citation-box-header">
                      <${ScrollIcon} size=${12}/> Codex Insight
                    </div>
                    Verifying your answer will unveil the creature's portrait, island origins, and authentic folkloric narrative.
                  </div>
                </div>
              </div>
            ` : html`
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
                    <div class="codex-eyebrow" style=${{ color: ans[i] ? '#7fd096' : 'var(--gold-bright)' }}>
                      ${ans[i] ? '✓ Memory Honored' : '◇ Archival Revelation'}
                    </div>
                    <h3 style=${{ fontSize: '1.6rem', margin: '4px 0 2px', color: 'var(--gold-pale)' }}>
                      ${en.name}
                    </h3>
                    <div style=${{ fontSize: '0.85rem', color: 'var(--gold-bright)', marginBottom: 12 }}>
                      The answer is ${q.o[q.a]}
                    </div>
                  </div>

                  <p style=${{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    ${q.x}
                  </p>

                  <div style=${{ marginTop: 'auto', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <a class="lnk" href=${'#' + prof(en)} style=${{ alignSelf: 'flex-start' }}>
                      Read the full ${en.name} record in the Atlas →
                    </a>

                    <${Button} variant="primary" size="md" onClick=${next} icon=${html`<${Arw}/>`}>
                      ${i === Q.length - 1 ? 'View Final Results' : 'Next Question'}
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