import { html } from '../lib/html.js';
export function Scene(){
  const st=[...Array(14)].map((_,k)=>{const w=150-k*8;return html`<rect key=${k} x=${480-w/2+k*5} y=${500-k*19} width=${w} height="9" rx="2" fill=${k%2?'#1b2d22':'#26392c'}/>`});
  const ff=[...Array(24)].map((_,k)=>html`<circle key=${k} class="ff" style=${{animationDelay:(k*.37)+'s'}} cx=${(k*173)%800} cy=${300+(k*97)%280} r=${1.4+(k%3)*.7} fill="#FFCF7A"/>`);
  return html`<svg class="scene" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="mg"><stop offset="0" stopColor="#FFCF7A" stopOpacity=".5"/><stop offset="1" stopColor="#FFCF7A" stopOpacity="0"/></radialGradient>
  <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#091611"/><stop offset="1" stopColor="#10221B"/></linearGradient></defs>
  <rect width="800" height="600" fill="url(#sk)"/>
  <circle cx="600" cy="130" r="180" fill="url(#mg)"/><circle cx="600" cy="130" r="64" fill="#FFCF7A"/><circle cx="580" cy="114" r="20" fill="#EDB054" opacity=".5"/>
  <path d="M0 600V340L90 270L170 340L270 190L370 320L460 230L550 330L650 215L750 300L800 270V600Z" fill="#0e2019"/>
  <path d="M0 600V430L120 370L220 440L330 350L430 440L560 370L700 450L800 390V600Z" fill="#0a1913"/>
  ${st}<path d="M0 600V540Q200 500 400 560T800 530V600Z" fill="#071410"/>${ff}</svg>`;
}
