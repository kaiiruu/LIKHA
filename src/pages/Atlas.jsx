import { useState } from 'react';
import { html } from '../lib/html.js';
import { Mag, Arw } from '../components/Icons.jsx';
import { Grid } from '../components/Card.jsx';
import { E } from '../data/entries.js';

export function Atlas({F,setF,fav,tog}){
  const [n,setN]=useState(8);const {q,cat,reg}=F;
  const k=q.trim().toLowerCase();
  const list=E.filter(e=>(cat==='All entries'||e.cat===cat)&&(reg==='All'||e.isl===reg)&&(!k||(e.name+' '+e.tag+' '+e.type+' '+e.desc+' '+e.reg).toLowerCase().includes(k)));
  const dirty=k||cat!=='All entries'||reg!=='All';
  const clear=()=>{setF({q:'',cat:'All entries',reg:'All'});setN(8)};
  const set=o=>{setF({...F,...o});setN(8)};
  return html`<main class="sec"><div class="wrap">
    <div class="eb">The living archive</div><h1 style=${{fontSize:'clamp(2.4rem,6vw,3.6rem)',margin:'14px 0'}}>Mythology atlas</h1>
    <p>Across islands. Across generations. Discover the beings that live in our stories.</p>
    <label class="sbox"><${Mag}/><input value=${q} onInput=${x=>set({q:x.target.value})} placeholder="Search a creature, deity, spirit or story…" aria-label="Search the atlas"/></label>
    <div class="filters">
      <div class="chips" role="group" aria-label="Category"><span class="chl">Category</span>${['All entries','Creatures','Deities','Spirits','Heroes'].map(c=>html`<button key=${c} class=${'ch'+(cat===c?' on':'')} aria-pressed=${cat===c} onClick=${()=>set({cat:c})}>${c}</button>`)}</div>
      <div class="chips" role="group" aria-label="Region"><span class="chl">Region</span>${['All','Luzon','Visayas','Mindanao'].map(c=>html`<button key=${c} class=${'ch'+(reg===c?' on':'')} aria-pressed=${reg===c} onClick=${()=>set({reg:c})}>${c}</button>`)}</div></div>
    ${list.length===0?html`<div class="pn empty"><div class="eb">No matches in this collection</div><h2>No stories found. Keep exploring.</h2>
      <p>${k?html`“${q.trim()}” has no matches`:'Nothing matches'}${cat!=='All entries'||reg!=='All'?' with '+[cat!=='All entries'&&cat,reg!=='All'&&reg].filter(Boolean).join(' and ')+' selected':''}.<br/>Try another name, broaden your region, or clear the filters.</p>
      <button class="btn" style=${{marginTop:28}} onClick=${clear}>Clear search & filters <${Arw}/></button></div>`:html`<div>
      <div class="row" style=${{marginTop:30,alignItems:'center'}}><p aria-live="polite">${k?`${list.length} result${list.length>1?'s':''} for “${q.trim()}”`:`${list.length} entries`}</p>${dirty&&html`<button class="lnk" onClick=${clear}>Clear search & filters →</button>`}</div>
      <${Grid} list=${list.slice(0,n)} fav=${fav} tog=${tog}/>
      <div style=${{textAlign:'center',marginTop:44}}>${list.length>n?html`<button class="btn ghost" onClick=${()=>setN(n+8)}>Show more stories <${Arw}/></button>`:html`<p style=${{fontSize:'.85rem'}}>You’ve reached the edge of this collection. More stories are waiting to be told.</p>`}</div></div>`}
  </div></main>`;
}
