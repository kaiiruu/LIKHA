import { html } from '../lib/html.js';

// The Radiant Ancestral Sun (Bathala Solar Sigil)
export const Sun = ({ size = 36, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="18" cy="18" r="5.5" fill="rgba(242, 198, 109, 0.15)" stroke="currentColor"/>
    <circle cx="18" cy="18" r="2" fill="currentColor"/>
    <!-- 8 cardinal & intercardinal solar rays -->
    <path d="M18 2.5v5M18 28.5v5M2.5 18h5M28.5 18h5M7 7l3.6 3.6M25.4 25.4l3.6 3.6M7 29l3.6-3.6M25.4 10.6l3.6-3.6"/>
  </svg>
`;

// Codex Search / Looking Glass
export const Mag = ({ size = 18, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7"/>
    <path d="M21 21l-4.35-4.35"/>
    <circle cx="11" cy="11" r="2.5" strokeWidth="1" strokeDasharray="2 2" opacity="0.6"/>
  </svg>
`;

// Codex Arrow (Forward Chevron)
export const Arw = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16M13 5l7 7-7 7"/>
  </svg>
`;

// Talisman Bookmark
export const BM = ({ on, size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill=${on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/>
    ${on ? html`<circle cx="12" cy="9" r="1.8" fill="var(--codex-deepest, #07130E)" stroke="none"/>` : ''}
  </svg>
`;

// Ancestral Filter Rune
export const FilterIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 5h18M6 12h12M10 19h4"/>
  </svg>
`;

// Ancestral Kalasag Shield (Trial of the Ancestors)
export const ShieldIcon = ({ size = 18, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2l8 3.5v6.5c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V5.5L12 2z"/>
    <path d="M12 6v12M8 12h8" strokeWidth="1.2" opacity="0.7"/>
  </svg>
`;

// Ancestral Compass Rose (Atlas)
export const CompassIcon = ({ size = 18, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9"/>
    <polygon points="12 4 15 12 12 20 9 12" fill="rgba(242, 198, 109, 0.25)" stroke="currentColor" strokeWidth="1.2"/>
  </svg>
`;

// Lore Scroll / Codex
export const ScrollIcon = ({ size = 18, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 3h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2"/>
    <path d="M8 3v18M12 8h5M12 12h5M12 16h3"/>
  </svg>
`;

// Mystical 4-point Sparkle / Magic Essence
export const SparkleIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/>
  </svg>
`;

// Sound Controls (Ambiance)
export const VolumeIcon = ({ size = 18, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>
  </svg>
`;

export const VolumeMuteIcon = ({ size = 18, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
`;

// Affirmative & Negative Icons
export const CheckIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
`;

export const CloseIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
`;

// Info & Share
export const InfoIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
`;

export const ShareIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="18" cy="5" r="3"/>
    <circle cx="6" cy="12" r="3"/>
    <circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>
`;

// Pre-colonial Diamond Glyph (Used in ornamental dividers)
export const DiamondGlyph = ({ size = 14, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="12 2 22 12 12 22 2 12"/>
    <circle cx="12" cy="12" r="3" fill="var(--codex-deepest, #07130E)"/>
  </svg>
`;

// Archival Lock Icon (Stage Progression)
export const LockIcon = ({ size = 16, className = '' }) => html`
  <svg class=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2"/>
    <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
    <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/>
  </svg>
`;
