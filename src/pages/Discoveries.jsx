import { html } from '../lib/html.js';
import { Grid } from '../components/Card.jsx';
import { E } from '../data/entries.js';
import { prof } from '../lib/nav.js';

export function Disc({fav,seen,tog}){
  const isl=new Set(seen.map(i=>E[i].isl).filter(x=>['Luzon','Visayas','Mindanao'].includes(x))).size;
  const rec=[...seen].reverse().slice(0,3).map(i=>E[i]);
  const sv=[...fav].reverse().slice(0,4).map(i=>E[i]);
  return html`<main class="sec"><div class="wrap"><div class="eb">Your personal field journal</div><h1 style=${{fontSize:'clamp(2.4rem,6vw,3.6rem)',margin:'14px 0'}}>My discoveries</h1><p>Every story you find becomes part of your journey.</p>
    <div class="sum">${[[seen.length,'Entries explored'],[fav.length,'Saved favorites'],[isl,'Island groups discovered']].map(([n,t])=>html`<div class="pn" key=${t}><b>${String(n).padStart(2,'0')}</b><span style=${{color:'var(--ice)'}}>${t}</span></div>`)}</div>
    <div class="row" style=${{marginTop:56,alignItems:'center'}}><h2>Your saved stories</h2><a class="lnk" href="#favorites">View all favorites →</a></div>
    ${sv.length?html`<${Grid} list=${sv} fav=${fav} tog=${tog}/>`:html`<div class="pn empty"><p>Nothing saved yet. Tap a bookmark in the atlas to begin your collection.</p></div>`}
    <h2 style=${{marginTop:64}}>Recently wandered</h2>
    ${rec.length?html`<div class="three">${rec.map(e=>html`<div class="rec" key=${e.i}><img src=${e.img} alt=""/><div><h3>${e.name}</h3><small>${e.type} / ${e.reg}</small><a class="lnk" href=${'#'+prof(e)}>Continue reading →</a></div></div>`)}</div>`:html`<p style=${{marginTop:14}}>Open an entry in the atlas and it will appear here.</p>`}
    </div></main>`;
}
