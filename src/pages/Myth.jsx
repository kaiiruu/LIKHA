import { useState, useEffect } from 'react';
import { html } from '../lib/html.js';
import {
  Arw,
  Mag,
  ScrollIcon,
  SparkleIcon,
  CheckIcon,
  CloseIcon,
  ShieldIcon,
  CompassIcon,
  LockIcon
} from '../components/Icons.jsx';
import { Button, Badge, ProgressBar } from '../components/UI.jsx';
import { CL, MYTH_LEVELS } from '../data/claims.js';
import { byName } from '../data/entries.js';
import { prof, go } from '../lib/nav.js';
import { ST, SV } from '../lib/storage.js';

const PROGRESS_STORAGE_KEY = 'likha-myth-progress';
const LEGACY_BEST_KEY = 'likha-myth-best';

const getLevelConfig = (levelId) =>
  MYTH_LEVELS.find((lvl) => lvl.id === levelId) || MYTH_LEVELS[0];

// Return a shuffled copy so the original difficulty question bank stays unchanged.
// If the shuffle happens to match the previous attempt exactly, swap two items.
const shuffleClaims = (claims = [], previousOrder = []) => {
  const shuffled = [...claims];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  const sameAsPrevious =
    shuffled.length > 1 &&
    shuffled.length === previousOrder.length &&
    shuffled.every((claim, index) => claim === previousOrder[index]);

  if (sameAsPrevious) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }

  return shuffled;
};

const getPrevLevel = (lvl) =>
  lvl && lvl.requires ? MYTH_LEVELS.find((item) => item.id === lvl.requires) || null : null;

const getNextLevel = (lvl) =>
  lvl ? MYTH_LEVELS.find((item) => item.requires === lvl.id) || null : null;

const createEmptyLevelRecord = (lvl) => ({
  completed: false,
  passed: false,
  bestScore: 0,
  bestPercent: 0,
  lastScore: null,
  lastPercent: null,
  total: lvl.claims.length,
  attempts: 0,
  lastDate: null
});

const normalizeProgress = (raw) => {
  const safeLevels = (raw && typeof raw === 'object' && raw.levels) || {};
  const levels = {};

  for (const lvl of MYTH_LEVELS) {
    const prev = safeLevels[lvl.id] && typeof safeLevels[lvl.id] === 'object' ? safeLevels[lvl.id] : {};
    const total = lvl.claims.length;
    const rawBestScore = Number.isFinite(prev.bestScore) ? Math.max(0, Math.min(total, prev.bestScore)) : 0;
    const computedBestPercent = Math.round((rawBestScore / total) * 100);
    const bestPercent = Number.isFinite(prev.bestPercent)
      ? Math.max(computedBestPercent, Math.min(100, Math.max(0, prev.bestPercent)))
      : computedBestPercent;
    const attempts = Number.isFinite(prev.attempts) && prev.attempts > 0 ? Math.floor(prev.attempts) : 0;
    const passed = attempts > 0 && bestPercent >= lvl.passPercent;
    const completed = Boolean(prev.completed && attempts > 0);

    levels[lvl.id] = {
      completed,
      passed,
      bestScore: rawBestScore,
      bestPercent,
      lastScore: Number.isFinite(prev.lastScore) ? prev.lastScore : null,
      lastPercent: Number.isFinite(prev.lastPercent) ? prev.lastPercent : null,
      total,
      attempts,
      lastDate: typeof prev.lastDate === 'string' ? prev.lastDate : null
    };
  }

  // Enforce strict sequential unlock invariant based on actual passing scores
  const easyUnlocked = true;
  const mediumUnlocked = levels.easy.passed && levels.easy.bestPercent >= getLevelConfig('easy').passPercent;
  const hardUnlocked =
    mediumUnlocked && levels.medium.passed && levels.medium.bestPercent >= getLevelConfig('medium').passPercent;

  return {
    unlocked: {
      easy: easyUnlocked,
      medium: mediumUnlocked,
      hard: hardUnlocked
    },
    levels
  };
};

const isLevelUnlocked = (progress, levelId) => {
  if (!progress || !progress.unlocked) return levelId === 'easy';
  if (levelId === 'easy') return true;
  if (levelId === 'medium') return Boolean(progress.unlocked.medium && progress.levels.easy?.passed);
  if (levelId === 'hard') {
    return Boolean(progress.unlocked.hard && progress.unlocked.medium && progress.levels.medium?.passed);
  }
  return false;
};

const parseRequestedLevel = (route = '') => {
  if (!route) return null;
  if (route.startsWith('myth-or-fact/')) {
    return route.slice('myth-or-fact/'.length).split('?')[0].toLowerCase();
  }
  const qIdx = route.indexOf('?');
  if (qIdx !== -1) {
    const params = new URLSearchParams(route.slice(qIdx + 1));
    const lvl = params.get('level');
    return lvl ? lvl.toLowerCase() : null;
  }
  return null;
};

const getMythRank = (accuracy) => {
  if (accuracy === 100) {
    return {
      title: 'Grand Archon of Folklore',
      rank: 'Master Archival Researcher',
      desc: 'Flawless cultural discernment! You effortlessly distinguish ancient cosmological narratives from living community traditions and contemporary adaptations.'
    };
  }
  if (accuracy >= 80) {
    return {
      title: 'Senior Codex Scholar',
      rank: 'Folklore Investigator',
      desc: 'Exceptional cultural intuition! You grasp how Philippine oral traditions evolve between sacred belief, folk custom, and modern media.'
    };
  }
  if (accuracy >= 50) {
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

export function Myth({ r = 'myth-or-fact' }) {
  const [progress, setProgress] = useState(() => normalizeProgress(ST(PROGRESS_STORAGE_KEY, null)));
  const [selectedLevelId, setSelectedLevelId] = useState('easy');
  const [shuffledClaims, setShuffledClaims] = useState([]);
  const [s, setS] = useState('intro'); // 'intro' | 'play' | 'done'
  const [i, setI] = useState(0);
  const [pk, setPk] = useState(null);
  const [rv, setRv] = useState(false);
  const [ans, setAns] = useState([]);
  const [isNewBest, setIsNewBest] = useState(false);
  const [justUnlockedId, setJustUnlockedId] = useState(null);
  const [lockNotice, setLockNotice] = useState('');

  // Persist normalized progress whenever it changes
  useEffect(() => {
    SV(PROGRESS_STORAGE_KEY, progress);
  }, [progress]);

  // Guard direct hash navigation such as #myth-or-fact/hard or #myth-or-fact?level=medium
  useEffect(() => {
    const requested = parseRequestedLevel(r);
    if (!requested) return;

    const targetLevel = MYTH_LEVELS.find((lvl) => lvl.id === requested);
    if (!targetLevel) {
      setLockNotice('Unknown difficulty stage requested. Returning to the investigation overview.');
      go('myth-or-fact');
      return;
    }

    if (!isLevelUnlocked(progress, targetLevel.id)) {
      const prevLevel = getPrevLevel(targetLevel);
      setLockNotice(
        prevLevel
          ? `${targetLevel.name} is locked. Complete ${prevLevel.name} with at least ${prevLevel.passPercent}% accuracy to unlock it.`
          : `${targetLevel.name} is currently locked.`
      );
      setS('intro');
      go('myth-or-fact');
      return;
    }

    setLockNotice('');
    setSelectedLevelId(targetLevel.id);
    setShuffledClaims((previousOrder) => shuffleClaims(targetLevel.claims, previousOrder));
    setS('play');
    setI(0);
    setPk(null);
    setRv(false);
    setAns([]);
    setIsNewBest(false);
    setJustUnlockedId(null);
  }, [r]);

  // Runtime safety guard: never allow 'play' or 'done' for a locked level
  const activeLevel = getLevelConfig(selectedLevelId);
  const activeLevelLabel =
    activeLevel.label ||
    activeLevel.name ||
    ({ easy: 'Easy', medium: 'Medium', hard: 'Hard' }[activeLevel.id] || 'Stage');
  const activeClaims = shuffledClaims.length === activeLevel.claims.length
    ? shuffledClaims
    : activeLevel.claims;
  const activeUnlocked = isLevelUnlocked(progress, activeLevel.id);

  useEffect(() => {
    if ((s === 'play' || s === 'done') && !activeUnlocked) {
      setS('intro');
      setSelectedLevelId('easy');
      setLockNotice('This stage is locked until you pass the previous difficulty level.');
    }
  }, [s, activeUnlocked]);

  const m = activeClaims[i] || activeClaims[0];
  const en = byName(m.n);

  const startLevel = (levelId = selectedLevelId) => {
    const target = getLevelConfig(levelId);
    if (!isLevelUnlocked(progress, target.id)) {
      const prevLevel = getPrevLevel(target);
      setLockNotice(
        prevLevel
          ? `${target.name} is locked. Pass ${prevLevel.name} (${prevLevel.passPercent}%+) first to unlock it.`
          : `${target.name} is locked.`
      );
      return;
    }

    setLockNotice('');
    setSelectedLevelId(target.id);
    setShuffledClaims((previousOrder) => shuffleClaims(target.claims, previousOrder));
    setS('play');
    setI(0);
    setPk(null);
    setRv(false);
    setAns([]);
    setIsNewBest(false);
    setJustUnlockedId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const leave = () => {
    setS('intro');
    setI(0);
    setPk(null);
    setRv(false);
    setAns([]);
    setShuffledClaims([]);
    setJustUnlockedId(null);
    if (r !== 'myth-or-fact') go('myth-or-fact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const check = () => {
    if (rv || pk === null) return;
    const isCorrect = pk === m.a;
    setRv(true);
    setAns((prev) => [...prev, isCorrect]);
  };

  const next = () => {
    if (i === activeClaims.length - 1) {
      const sc = ans.filter(Boolean).length;
      const total = activeClaims.length;
      const accuracy = Math.round((sc / total) * 100);
      const passedLevel = accuracy >= activeLevel.passPercent;
      const dateStr = new Date().toLocaleDateString('en-PH', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

      const currentProgress = normalizeProgress(progress);
      const prevRec = currentProgress.levels[activeLevel.id] || createEmptyLevelRecord(activeLevel);
      const nextLevelCfg = getNextLevel(activeLevel);
      const wasNextUnlocked = nextLevelCfg ? isLevelUnlocked(currentProgress, nextLevelCfg.id) : false;
      const newBest = sc > prevRec.bestScore || prevRec.attempts === 0;

      const updatedLevelRec = {
        completed: true,
        passed: prevRec.passed || passedLevel,
        bestScore: Math.max(prevRec.bestScore, sc),
        bestPercent: Math.max(prevRec.bestPercent, accuracy),
        lastScore: sc,
        lastPercent: accuracy,
        total,
        attempts: prevRec.attempts + 1,
        lastDate: dateStr
      };

      const nextProgress = normalizeProgress({
        ...currentProgress,
        levels: {
          ...currentProgress.levels,
          [activeLevel.id]: updatedLevelRec
        }
      });

      SV(PROGRESS_STORAGE_KEY, nextProgress);
      setProgress(nextProgress);
      setIsNewBest(newBest);

      // Update legacy summary best key for compatibility
      const rankInfo = getMythRank(accuracy);
      const prevLegacy = ST(LEGACY_BEST_KEY, null);
      if (!prevLegacy || accuracy > (prevLegacy.percent || 0)) {
        SV(LEGACY_BEST_KEY, {
          score: sc,
          total,
          percent: accuracy,
          level: activeLevel.name,
          title: rankInfo.title,
          rank: rankInfo.rank,
          date: dateStr
        });
      }

      if (passedLevel && nextLevelCfg && !wasNextUnlocked && isLevelUnlocked(nextProgress, nextLevelCfg.id)) {
        setJustUnlockedId(nextLevelCfg.id);
      } else {
        setJustUnlockedId(null);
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

  const completedStagesCount = MYTH_LEVELS.filter((lvl) => progress.levels[lvl.id]?.passed).length;
  const fullCompletionAchieved = Boolean(progress.levels.hard?.passed && progress.levels.hard?.bestPercent >= 90);

  /* --------------------------------------------------------------------------
     SCREEN 1: INTRODUCTION & STAGE PROGRESSION SELECTOR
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
            <p class="codex-lead" style=${{ maxWidth: 680, margin: '0 auto 24px' }}>
              Folklore is alive and constantly evolving across centuries.
              Advance through three archival tiers of discernment—from foundational legends to scholarly chronicles—by
              distinguishing ancient myths, documented cultural facts, and modern adaptations.
            </p>

            ${fullCompletionAchieved && html`
              <div class="record-badge" style=${{ margin: '0 auto 22px' }}>
                <${SparkleIcon} size=${14}/> Full Mastery Achieved · All 3 Difficulty Stages Passed
              </div>
            `}

            ${lockNotice && html`
              <div class="myth-lock-notice" role="alert">
                <${LockIcon} size=${16}/>
                <span>${lockNotice}</span>
              </div>
            `}

            <div class="challenge-stats-grid">
              <div class="challenge-stat-card">
                <b>3 Tiers</b>
                <span>Easy · Medium · Hard</span>
              </div>
              <div class="challenge-stat-card">
                <b>${completedStagesCount} / 3</b>
                <span>Stages Passed</span>
              </div>
              <div class="challenge-stat-card">
                <b>30 Claims</b>
                <span>Total Archive Records</span>
              </div>
              <div class="challenge-stat-card">
                <b>70–90%</b>
                <span>Passing Thresholds</span>
              </div>
            </div>

            <!-- Difficulty & Stage Progression Panel -->
            <section class="myth-stages-section" aria-label="Difficulty Levels and Stage Progression">
              <div class="myth-stages-header">
                <div>
                  <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                    <span class="eyebrow-pip">✦</span> Investigation Stages
                  </div>
                  <h2 style=${{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginTop: 6 }}>
                    Select Difficulty Level
                  </h2>
                </div>
                <span class="myth-progression-note">
                  Pass each stage to unlock the next tier
                </span>
              </div>

              <div class="myth-stages-grid">
                ${MYTH_LEVELS.map((lvl) => {
                  const unlocked = isLevelUnlocked(progress, lvl.id);
                  const rec = progress.levels[lvl.id] || createEmptyLevelRecord(lvl);
                  const prevLevel = MYTH_LEVELS.find((item) => item.unlocks === lvl.id);
                  const isPassed = rec.passed;
                  const hasAttempted = rec.attempts > 0;

                  let statusText = 'Unlocked';
                  let statusClass = 'unlocked';
                  if (!unlocked) {
                    statusText = 'Locked';
                    statusClass = 'locked';
                  } else if (isPassed) {
                    statusText = 'Completed';
                    statusClass = 'passed';
                  } else if (hasAttempted) {
                    statusText = 'In Progress';
                    statusClass = 'retry';
                  }

                  return html`
                    <article
                      key=${lvl.id}
                      class=${`myth-stage-card ${statusClass}`}
                      aria-disabled=${!unlocked}
                    >
                      <div class="myth-stage-top">
                        <span class="myth-stage-num">Stage 0${lvl.order}</span>
                        <span class=${`myth-stage-status status-${statusClass}`}>
                          ${!unlocked ? html`<${LockIcon} size=${12}/>` : isPassed ? html`<${CheckIcon} size=${12}/>` : ''}
                          <span>${statusText}</span>
                        </span>
                      </div>

                      <h3 class="myth-stage-title">${lvl.label}</h3>
                      <div class="myth-stage-subtitle">${lvl.subtitle}</div>

                      <p class="myth-stage-desc">${lvl.description}</p>

                      <div class="myth-stage-meta">
                        <div class="myth-stage-meta-row">
                          <span>Required to Pass</span>
                          <strong class="text-gold">${lvl.passPercent}%+</strong>
                        </div>
                        <div class="myth-stage-meta-row">
                          <span>Best Score</span>
                          <strong>
                            ${hasAttempted ? `${rec.bestScore}/${rec.total} (${rec.bestPercent}%)` : 'Not attempted'}
                          </strong>
                        </div>
                      </div>

                      <div class="myth-stage-progress">
                        <${ProgressBar}
                          value=${unlocked ? rec.bestPercent : 0}
                          max=${100}
                          size="sm"
                          label=${unlocked ? `${lvl.label} best accuracy ${rec.bestPercent}%` : `${lvl.label} locked`}
                        />
                        <div class="myth-stage-progress-note">
                          ${!unlocked
                            ? prevLevel
                              ? `Complete ${prevLevel.label} with at least ${prevLevel.passPercent}% to unlock.`
                              : 'Locked stage.'
                            : isPassed
                              ? `Passed · ${lvl.unlocks ? `${getLevelConfig(lvl.unlocks).label} unlocked` : 'Full mastery achieved'}`
                              : hasAttempted
                                ? `Last score: ${rec.lastPercent ?? 0}% — reach ${lvl.passPercent}% to pass.`
                                : `${lvl.claims.length} claims · ${lvl.passPercent}% needed to pass.`}
                        </div>
                      </div>

                      <div class="myth-stage-action">
                        ${unlocked ? html`
                          <${Button}
                            variant=${isPassed ? 'ghost' : 'primary'}
                            size="md"
                            onClick=${() => startLevel(lvl.id)}
                            icon=${html`<${Arw}/>`}
                            className="myth-stage-btn"
                          >
                            ${isPassed ? `Replay ${lvl.label}` : hasAttempted ? `Retry ${lvl.label}` : `Start ${lvl.label}`}
                          <//>
                        ` : html`
                          <${Button}
                            variant="ghost"
                            size="md"
                            disabled=${true}
                            icon=${html`<${LockIcon} size=${15}/>`}
                            iconPosition="left"
                            className="myth-stage-btn"
                            ariaLabel=${`${lvl.label} level is locked. Pass ${prevLevel ? prevLevel.label : 'previous stage'} first.`}
                          >
                            Locked
                          <//>
                        `}
                      </div>
                    </article>
                  `;
                })}
              </div>
            </section>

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
    const total = activeClaims.length;
    const accuracy = Math.round((sc / total) * 100);
    const passed = accuracy >= activeLevel.passPercent;
    const rankInfo = getMythRank(accuracy);
    const miss = activeClaims.filter((_, k) => !ans[k]);
    const nextLevel = activeLevel.unlocks ? getLevelConfig(activeLevel.unlocks) : null;
    const canProceedNext = Boolean(nextLevel && isLevelUnlocked(progress, nextLevel.id));

    return html`
      <main class="sec" id="main-content">
        <div class="wrap" style=${{ maxWidth: 960 }}>
          <div style=${{ textAlign: 'center', marginBottom: 36 }}>
            <div class="codex-eyebrow">
              <span class="eyebrow-pip">◇</span> ${activeLevelLabel} Stage Report · ${activeLevel.subtitle} <span class="eyebrow-pip">◇</span>
            </div>
            <h1 style=${{ fontSize: 'clamp(2.3rem, 6vw, 3.6rem)', margin: '14px 0 16px' }}>
              ${passed
                ? activeLevel.id === 'hard'
                  ? 'Full Archival Mastery Achieved'
                  : `${activeLevelLabel} Stage Passed`
                : `${activeLevelLabel} Stage Incomplete`}
            </h1>
            <p class="codex-lead" style=${{ maxWidth: 660, margin: '0 auto' }}>
              ${passed
                ? justUnlockedId && nextLevel
                  ? `You met the ${activeLevel.passPercent}% requirement and unlocked the ${nextLevel.label} difficulty level!`
                  : activeLevel.id === 'hard'
                    ? 'You surpassed the 90% Hard threshold, achieving full archival completion across all three difficulty levels.'
                    : `Your investigation met the ${activeLevel.passPercent}% archival standard.`
                : `You achieved ${accuracy}%, below the ${activeLevel.passPercent}% passing score required for ${activeLevelLabel}. Retry this level to advance.`}
            </p>
          </div>

          <div class="results-card">
            <div class="results-grid">
              <div class="results-ring-container">
                <div class=${`results-ring ${passed ? 'ring-passed' : 'ring-failed'}`}>
                  <b>${sc} / ${total}</b>
                  <span>${accuracy}% Verified</span>
                </div>
              </div>

              <div style=${{ flex: 1, minWidth: 260 }}>
                <div class=${`myth-outcome-banner ${passed ? 'passed' : 'failed'}`}>
                  <div class="myth-outcome-icon" aria-hidden="true">
                    ${passed ? html`<${CheckIcon} size=${18}/>` : html`<${CloseIcon} size=${18}/>`}
                  </div>
                  <div class="myth-outcome-body">
                    <strong>
                      ${passed
                        ? `${activeLevelLabel} Passed (${accuracy}% · Required: ${activeLevel.passPercent}%+)`
                        : `${activeLevelLabel} Failed (${accuracy}% · Required: ${activeLevel.passPercent}%+)`}
                    </strong>
                    <span>
                      ${passed
                        ? activeLevel.id === 'hard'
                          ? 'Full completion achieved across all archival stages!'
                          : `Threshold reached. ${nextLevel ? `${nextLevel.label} is accessible.` : ''}`
                        : `Reach at least ${activeLevel.passPercent}% to pass ${activeLevelLabel}${nextLevel ? ` and unlock ${nextLevel.label}` : ''}.`}
                    </span>
                  </div>
                </div>

                ${isNewBest && sc > 0 && html`
                  <div class="record-badge">
                    <${SparkleIcon} size=${14}/> New ${activeLevelLabel} Personal Best!
                  </div>
                `}

                ${justUnlockedId && nextLevel && html`
                  <div class="myth-unlock-banner" role="status">
                    <${SparkleIcon} size=${15}/>
                    <span><strong>${nextLevel.label} Unlocked:</strong> You can now enter Stage 0${nextLevel.order} (${nextLevel.passPercent}% required to pass).</span>
                  </div>
                `}

                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)', marginTop: 22 }}>
                  ${rankInfo.rank}
                </div>
                <h2 style=${{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', margin: '6px 0 12px' }}>
                  ${rankInfo.title}
                </h2>
                <p style=${{ color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                  ${rankInfo.desc}
                </p>

                <${ProgressBar} value=${sc} max=${total} size="md" label="Investigation accuracy"/>

                <div class="rs" style=${{ marginTop: 18 }}>
                  <span style=${{ color: '#7fd096', fontWeight: 600 }}>
                    ✓ ${String(sc).padStart(2, '0')} Verified Accurately
                  </span>
                  <span style=${{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                    ◇ ${String(total - sc).padStart(2, '0')} Misclassified
                  </span>
                  <span style=${{ color: 'var(--text-muted)' }}>
                    Passing Mark: ${activeLevel.passPercent}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div style=${{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', margin: '36px 0 54px' }}>
            ${passed && canProceedNext && nextLevel ? html`
              <${Button} variant="primary" size="md" onClick=${() => startLevel(nextLevel.id)} icon=${html`<${Arw}/>`}>
                Proceed to ${nextLevel.label}
              <//>
            ` : !passed ? html`
              <${Button} variant="primary" size="md" onClick=${() => startLevel(activeLevel.id)} icon=${html`<${Arw}/>`}>
                Retry ${activeLevelLabel} Level
              <//>
            ` : null}

            ${passed && html`
              <${Button} variant=${canProceedNext ? 'ghost' : 'primary'} size="md" onClick=${() => startLevel(activeLevel.id)} icon=${html`<${Arw}/>`}>
                Replay ${activeLevelLabel}
              <//>
            `}

            ${nextLevel && !canProceedNext && html`
              <${Button}
                variant="ghost"
                size="md"
                disabled=${true}
                icon=${html`<${LockIcon} size=${15}/>`}
                iconPosition="left"
              >
                ${nextLevel.label} Locked (${activeLevel.passPercent}%+ needed)
              <//>
            `}

            <${Button} variant="ghost" size="md" onClick=${leave} icon=${html`<${ScrollIcon}/>`}>
              All Difficulty Levels
            <//>
            <${Button} variant="ghost" size="md" href="#atlas" icon=${html`<${CompassIcon}/>`}>
              Explore the Atlas
            <//>
            <${Button} variant="outline" size="md" href="#trial" icon=${html`<${ShieldIcon}/>`}>
              Trial of Ancestors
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
                Examine the cultural context and authentic classification behind these folklore statements before your next attempt.
              </p>

              <div class="three" style=${{ marginTop: 0 }}>
                ${miss.map((item) => {
                  const x = byName(item.n);
                  if (!x) return null;
                  return html`
                    <a key=${item.n + item.ctx} class="missed-story-card" href=${'#' + prof(x)}>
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
  if (!activeUnlocked) {
    return null;
  }

  return html`
    <main class="sec" id="main-content" style=${{ paddingTop: 'clamp(16px, 2.5vw, 28px)', paddingBottom: 'clamp(24px, 3.5vw, 40px)' }}>
      <div class="wrap">
        <!-- Top Dossier Navigation & Progress -->
        <div class="row" style=${{ alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style=${{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <${Badge} label=${`${activeLevelLabel} · ${activeLevel.passPercent}%+ to pass`} variant="gold" size="sm"/>
            <span class="codex-eyebrow" style=${{ margin: 0 }}>
              <span class="eyebrow-pip">◇</span> Claim ${String(i + 1).padStart(2, '0')} of ${String(activeClaims.length).padStart(2, '0')}
            </span>
            <${Badge} label=${m.ctx} variant="default" size="sm"/>
          </div>
          <button type="button" class="lnk" style=${{ color: 'var(--text-muted)' }} onClick=${leave} aria-label="Exit the investigation">
            Exit Investigation ×
          </button>
        </div>

        <${ProgressBar}
          value=${i + (rv ? 1 : 0)}
          max=${activeClaims.length}
          label=${`${activeLevelLabel} claim ${i + 1} of ${activeClaims.length}`}
          size="sm"
        />

        <div class="qlay">
          <!-- Left Column: The Statement & 3 Classification Choices -->
          <div>
            <div class="myth-claim-card">
              <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4, gap: 10, flexWrap: 'wrap' }}>
                <span style=${{ fontSize: '0.75rem', color: 'var(--gold-bright)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Archival Lore Statement · ${m.n}
                </span>
                <${Badge} label=${m.ctx} variant="default" size="sm"/>
              </div>
              <div class="myth-claim-quote">
                ${m.cl}
              </div>
            </div>

            <div style=${{ marginBottom: 10 }}>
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
            <div style=${{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                    <${Badge} label=${en.archetype || 'Folklore'} variant=${en.archetype || 'gold'} size="sm"/>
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
                      ${i === activeClaims.length - 1 ? 'View Investigation Report' : 'Next Claim'}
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