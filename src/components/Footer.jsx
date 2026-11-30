import { html } from '../lib/html.js';
import { Sun, DiamondGlyph } from './Icons.jsx';
import { NAV } from '../lib/nav.js';

export function Footer() {
  // Omit "The trial" and "Myth or Fact" from the footer navigation links
  const footerNav = NAV.slice(1).filter(
    ([path]) => path !== 'trial' && path !== 'myth-or-fact'
  );

  return html`
    <footer class="ft">
      <!-- Ornamental codex divider rule -->
      <div class="ft-divider" aria-hidden="true">
        <span class="ft-line"></span>
        <span class="ft-sigil"><${DiamondGlyph} size=${12}/></span>
        <span class="ft-line"></span>
      </div>

      <div class="wrap">
        <div class="fl">
          <!-- Archive Branding & Purpose -->
          <div class="ft-brand">
            <div class="logo">
              <div class="logo-emblem" aria-hidden="true">
                <${Sun} size=${28}/>
              </div>
              <b>LIKHA</b>
            </div>
            <div class="tg">The Luminous Ancestral Codex</div>
            <p class="ft-desc">
              An illustrated sanctuary celebrating the enduring wonder of Philippine myths, spirits, and deities.
            </p>
          </div>

          <!-- Archive Navigation -->
          <div class="ft-nav-group">
            <div class="ft-col-title">Archive Sections</div>
            <nav class="ft-nav">
              ${footerNav.map(
                ([path, title]) => html`
                  <a key=${path} href=${'#' + path}>
                    <span class="ft-bullet" aria-hidden="true">◇</span>
                    ${title}
                  </a>
                `
              )}
            </nav>
          </div>
        </div>

        <!-- Cultural Preservation Note & Copyright -->
        <div class="ft-bottom">
          <p class="ft-cultural-note">
            Preserving oral traditions through contemporary digital art. Stories belong to the living cultures of the Philippine archipelago.
          </p>
          <p class="cp">© 2026 LIKHA · Philippine Myths & Legends Archive</p>
        </div>
      </div>
    </footer>
  `;
}
