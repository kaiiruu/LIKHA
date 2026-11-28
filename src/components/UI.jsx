import { html } from '../lib/html.js';
import { Arw, Sun, DiamondGlyph, SparkleIcon, CloseIcon } from './Icons.jsx';

/**
 * Reusable Button Component
 * Supports: primary, ghost/secondary, outline, icon-only
 */
export function Button({
  children,
  onClick,
  href,
  variant = 'primary', // 'primary' | 'ghost' | 'outline' | 'icon'
  size = 'md',        // 'sm' | 'md' | 'lg'
  disabled = false,
  icon = null,
  iconPosition = 'right',
  className = '',
  type = 'button',
  ariaLabel = undefined,
  ...rest
}) {
  const classes = `codex-btn btn-${variant} btn-${size} ${className} ${disabled ? 'disabled' : ''}`.trim();
  const content = html`
    ${icon && iconPosition === 'left' ? html`<span class="btn-icon left">${icon}</span>` : ''}
    <span class="btn-text">${children}</span>
    ${icon && iconPosition === 'right' ? html`<span class="btn-icon right">${icon}</span>` : ''}
  `;

  if (href && !disabled) {
    return html`<a href=${href} class=${classes} aria-label=${ariaLabel} ...${rest}>${content}</a>`;
  }

  return html`
    <button
      type=${type}
      class=${classes}
      onClick=${onClick}
      disabled=${disabled}
      aria-label=${ariaLabel}
      ...${rest}
    >
      ${content}
    </button>
  `;
}

/**
 * Reusable Badge Component
 * Used for archetypes, classifications, and regional tags
 */
export function Badge({
  label,
  variant = 'default', // 'default' | 'celestial' | 'nature' | 'aquatic' | 'earth' | 'shadow' | 'gold'
  size = 'md',
  icon = null,
  className = ''
}) {
  return html`
    <span class=${`codex-badge badge-${variant} badge-${size} ${className}`.trim()}>
      ${icon ? html`<span class="badge-icon">${icon}</span>` : ''}
      <span class="badge-label">${label}</span>
    </span>
  `;
}

/**
 * Sacred Ornamental Divider
 * Pre-colonial diamond motif with hairline antique gold rules
 */
export function Divider({ className = '', withGlyph = true }) {
  return html`
    <div class=${'codex-divider ' + className} aria-hidden="true">
      <span class="divider-line"></span>
      ${withGlyph ? html`
        <span class="divider-glyph">
          <${DiamondGlyph} size=${12}/>
        </span>
      ` : ''}
      <span class="divider-line"></span>
    </div>
  `;
}

/**
 * Reusable Section Header
 * Eyebrow subtitle with grand serif display title
 */
export function SectionHeader({
  eyebrow = '',
  title,
  lead = '',
  align = 'left', // 'left' | 'center'
  className = ''
}) {
  return html`
    <div class=${`section-header align-${align} ${className}`.trim()}>
      ${eyebrow ? html`<div class="codex-eyebrow"><span class="eyebrow-pip">◇</span> ${eyebrow}</div>` : ''}
      <h2 class="codex-title">${title}</h2>
      ${lead ? html`<p class="codex-lead">${lead}</p>` : ''}
    </div>
  `;
}

/**
 * Codex Information Panel / Manuscript Card
 */
export function Panel({
  children,
  variant = 'standard', // 'standard' | 'ornate' | 'subtle'
  className = '',
  ...rest
}) {
  return html`
    <div class=${`codex-panel panel-${variant} ${className}`.trim()} ...${rest}>
      <div class="panel-corners" aria-hidden="true">
        <span class="p-tl"></span>
        <span class="p-tr"></span>
        <span class="p-bl"></span>
        <span class="p-br"></span>
      </div>
      <div class="panel-inner">
        ${children}
      </div>
    </div>
  `;
}

/**
 * Illuminated Progress Bar
 */
export function ProgressBar({
  value = 0,
  max = 100,
  label = 'Progress',
  size = 'md',
  className = ''
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return html`
    <div
      class=${`codex-progress progress-${size} ${className}`.trim()}
      role="progressbar"
      aria-label=${label}
      aria-valuenow=${value}
      aria-valuemin="0"
      aria-valuemax=${max}
    >
      <div class="progress-track">
        <div class="progress-fill" style=${{ width: `${percent}%` }}>
          <span class="progress-glow"></span>
        </div>
      </div>
    </div>
  `;
}

/**
 * Ambient Notification Toast
 */
export function Toast({
  message,
  visible = false,
  type = 'info', // 'info' | 'success' | 'gold'
  onClose = null
}) {
  if (!visible) return null;
  return html`
    <div class=${`codex-toast toast-${type}`} role="status" aria-live="polite">
      <span class="toast-sigil"><${SparkleIcon} size=${14}/></span>
      <span class="toast-msg">${message}</span>
      ${onClose ? html`
        <button class="toast-close" onClick=${onClose} aria-label="Close notification">
          <${CloseIcon} size=${12}/>
        </button>
      ` : ''}
    </div>
  `;
}

/**
 * Mystical Empty State
 */
export function EmptyState({
  title = 'No Stories Found',
  description = 'The mists of memory have obscured this record. Try adjusting your query or expanding your search.',
  action = null,
  className = ''
}) {
  return html`
    <div class=${'codex-empty-state ' + className}>
      <div class="empty-sigil" aria-hidden="true">
        <${Sun} size=${48}/>
      </div>
      <div class="codex-eyebrow">Lost to the shadows</div>
      <h3>${title}</h3>
      <p>${description}</p>
      ${action ? html`<div class="empty-action">${action}</div>` : ''}
    </div>
  `;
}

/**
 * Codex Modal Window
 */
export function Modal({
  isOpen = false,
  onClose,
  title,
  children,
  className = ''
}) {
  if (!isOpen) return null;
  return html`
    <div class="codex-modal-overlay" onClick=${onClose} role="dialog" aria-modal="true">
      <div class=${`codex-modal-dialog ${className}`.trim()} onClick=${e => e.stopPropagation()}>
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="codex-eyebrow">Archival Record</span>
            <h3>${title}</h3>
          </div>
          <button class="modal-close-btn" onClick=${onClose} aria-label="Close dialog">
            <${CloseIcon} size=${18}/>
          </button>
        </div>
        <div class="modal-body">
          ${children}
        </div>
      </div>
    </div>
  `;
}
