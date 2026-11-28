import { html } from '../lib/html.js';

/**
 * Atmospheric Background: The Enchanted Ancestral Canopy
 * Reusable environmental backdrop featuring layered mountain silhouettes,
 * celestial solar/lunar halo, and drifting golden fireflies.
 */
export function Scene({ className = '' }) {
  // 24 glowing fireflies (anito embers) positioned across the canvas
  const fireflies = [
    { x: 140, y: 380, r: 2.2, d: 0, s: '4.2s' },
    { x: 260, y: 220, r: 1.6, d: 1.1, s: '5.1s' },
    { x: 380, y: 490, r: 2.5, d: 2.3, s: '3.8s' },
    { x: 510, y: 310, r: 1.8, d: 0.7, s: '4.6s' },
    { x: 620, y: 180, r: 2.0, d: 1.8, s: '5.4s' },
    { x: 730, y: 440, r: 1.5, d: 2.9, s: '4.0s' },
    { x: 860, y: 260, r: 2.4, d: 0.3, s: '4.9s' },
    { x: 990, y: 390, r: 1.7, d: 1.5, s: '3.7s' },
    { x: 1120, y: 210, r: 2.1, d: 2.6, s: '5.6s' },
    { x: 1240, y: 480, r: 1.9, d: 0.9, s: '4.3s' },
    { x: 1360, y: 330, r: 2.3, d: 1.4, s: '5.0s' },
    { x: 80, y: 560, r: 1.6, d: 2.1, s: '4.7s' },
    { x: 200, y: 640, r: 2.0, d: 0.5, s: '3.9s' },
    { x: 340, y: 150, r: 1.5, d: 1.9, s: '5.2s' },
    { x: 470, y: 590, r: 2.2, d: 2.7, s: '4.1s' },
    { x: 590, y: 670, r: 1.8, d: 0.8, s: '4.8s' },
    { x: 800, y: 140, r: 2.3, d: 1.7, s: '5.5s' },
    { x: 910, y: 620, r: 1.9, d: 2.4, s: '3.6s' },
    { x: 1040, y: 570, r: 2.1, d: 0.4, s: '4.4s' },
    { x: 1190, y: 660, r: 1.6, d: 1.6, s: '5.3s' },
    { x: 1310, y: 540, r: 2.4, d: 2.8, s: '4.2s' },
    { x: 440, y: 240, r: 1.7, d: 1.2, s: '4.9s' },
    { x: 680, y: 360, r: 2.0, d: 0.6, s: '3.7s' },
    { x: 1000, y: 160, r: 1.8, d: 2.0, s: '5.1s' },
  ].map((f, i) => html`
    <circle
      key=${i}
      class="codex-ember"
      cx=${f.x}
      cy=${f.y}
      r=${f.r}
      fill="#F2C66D"
      style=${{
        animationDelay: `${f.d}s`,
        animationDuration: f.s
      }}
    />
  `);

  return html`
    <div class=${'codex-atmosphere ' + className} aria-hidden="true">
      <svg
        class="codex-scene"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <!-- Deep forest canvas gradient -->
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#050E0A" />
            <stop offset="45%" stop-color="#07130E" />
            <stop offset="85%" stop-color="#0B1D15" />
            <stop offset="100%" stop-color="#102A1F" />
          </linearGradient>

          <!-- Ambient astral aura (Bathala Celestial Halo) -->
          <radialGradient id="celestialAura" cx="75%" cy="20%" r="55%">
            <stop offset="0%" stop-color="#F2C66D" stop-opacity="0.14" />
            <stop offset="35%" stop-color="#C99A45" stop-opacity="0.06" />
            <stop offset="70%" stop-color="#245A43" stop-opacity="0.02" />
            <stop offset="100%" stop-color="#07130E" stop-opacity="0" />
          </radialGradient>

          <!-- Emerald forest canopy glow (Lower left) -->
          <radialGradient id="forestGlow" cx="20%" cy="85%" r="50%">
            <stop offset="0%" stop-color="#2EC4B6" stop-opacity="0.08" />
            <stop offset="40%" stop-color="#102A1F" stop-opacity="0.04" />
            <stop offset="100%" stop-color="#07130E" stop-opacity="0" />
          </radialGradient>

          <!-- Mountain Layer 1 Gradient (Distant) -->
          <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0A1C14" stop-opacity="0.85" />
            <stop offset="100%" stop-color="#050D09" stop-opacity="0.95" />
          </linearGradient>

          <!-- Mountain Layer 2 Gradient (Midground) -->
          <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#071610" stop-opacity="0.92" />
            <stop offset="100%" stop-color="#040A07" stop-opacity="0.98" />
          </linearGradient>

          <!-- Mountain Layer 3 Gradient (Fore-canopy) -->
          <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#050E0A" stop-opacity="0.96" />
            <stop offset="100%" stop-color="#030805" stop-opacity="1" />
          </linearGradient>

          <!-- Subtle Ethereal Mist Gradient -->
          <linearGradient id="mistGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFE7A8" stop-opacity="0" />
            <stop offset="50%" stop-color="#FFE7A8" stop-opacity="0.04" />
            <stop offset="100%" stop-color="#FFE7A8" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Base Sky Canvas -->
        <rect width="1440" height="900" fill="url(#skyGrad)" />
        <rect width="1440" height="900" fill="url(#celestialAura)" />
        <rect width="1440" height="900" fill="url(#forestGlow)" />

        <!-- Celestial Sigil (Luminous Ancestral Moon / Sun) -->
        <g class="celestial-body" opacity="0.85">
          <circle cx="1080" cy="180" r="140" fill="none" stroke="#C99A45" stroke-width="0.8" stroke-dasharray="4 8" opacity="0.3" />
          <circle cx="1080" cy="180" r="110" fill="none" stroke="#F2C66D" stroke-width="0.6" opacity="0.2" />
          <circle cx="1080" cy="180" r="75" fill="#FFE7A8" opacity="0.08" />
          <circle cx="1080" cy="180" r="42" fill="#F2C66D" opacity="0.25" />
          <circle cx="1070" cy="172" r="32" fill="#FFE7A8" opacity="0.35" />
          <!-- Ray ticks -->
          <path d="M1080 30v14M1080 316v14M930 180h14M1216 180h14" stroke="#F2C66D" stroke-width="1" opacity="0.4" />
        </g>

        <!-- Far Mountain Silhouettes (Ethereal Peaks) -->
        <path
          d="M0 900V520L120 460L280 540L420 410L610 550L780 430L950 520L1120 380L1280 490L1440 420V900Z"
          fill="url(#mtnFar)"
        />

        <!-- Drifting Mist Layer 1 -->
        <rect class="mist-layer mist-far" x="0" y="470" width="1440" height="120" fill="url(#mistGrad)" />

        <!-- Mid Mountain Silhouettes (Highland Ridges) -->
        <path
          d="M0 900V610L180 540L360 630L520 510L710 640L890 530L1080 620L1260 520L1440 590V900Z"
          fill="url(#mtnMid)"
        />

        <!-- Drifting Mist Layer 2 -->
        <rect class="mist-layer mist-mid" x="0" y="580" width="1440" height="90" fill="url(#mistGrad)" />

        <!-- Fore-canopy Silhouette (Rolling Forest Floor) -->
        <path
          d="M0 900V710Q360 670 720 730T1440 700V900Z"
          fill="url(#mtnNear)"
        />

        <!-- Living Fireflies / Golden Embers -->
        <g class="embers-group">
          ${fireflies}
        </g>
      </svg>
    </div>
  `;
}
