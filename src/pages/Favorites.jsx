import { useState } from 'react';
import { html } from '../lib/html.js';
import { Arw } from '../components/Icons.jsx';
import { Grid } from '../components/Card.jsx';
import { E } from '../data/entries.js';

export function Favs({fav,tog}){
  const [c,setC]=useState('All');const [az,setAz]=useState(false);
  const all=[...fav].reverse().map(i=>E[i]);
  const cats=[...new Set(all.map(e=>e.cat))];
  let l=all.filter(e=>c==='All'||e.cat===c);if(az)l=[...l].sort((a,b)=>a.name.localeCompare(b.name));
  return html`<main class="sec"><div class="wrap"><div class="eb">A collection of your own</div><h1 style=${{fontSize:'clamp(2.4rem,6vw,3.6rem)',margin:'14px 0'}}>Favorites</h1><p>Keep the legends that stay with you. Return whenever curiosity calls.</p>
    <div class="row" style=${{marginTop:34,alignItems:'center'}}><div class="chips"><button class=${'ch'+(c==='All'?' on':'')} onClick=${()=>setC('All')}>All saved · ${all.length}</button>${cats.map(k=>html`<button key=${k} class=${'ch'+(c===k?' on':'')} onClick=${()=>setC(k)}>${k} · ${all.filter(e=>e.cat===k).length}</button>`)}</div>
    ${all.length>1&&html`<button class="lnk" onClick=${()=>setAz(!az)}>Sort by: ${az?'Name (A–Z)':'Recently saved'} ↓</button>`}</div>
    ${l.length?html`<${Grid} list=${l} fav=${fav} tog=${tog}/>`:html`<div class="pn empty"><h2>No saved favorites yet.</h2><p>Tap the bookmark on any card in the atlas to save it here.</p><a class="btn" style=${{marginTop:24}} href="#atlas">Explore the atlas <${Arw}/></a></div>`}
    <div class="row" style=${{marginTop:40,fontSize:'.8rem'}}><span>Saved in this browser.</span><a class="lnk" href="#atlas">Discover your next favorite in the atlas →</a></div></div></main>`;
}
