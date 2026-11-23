import { html } from '../lib/html.js';
import { BM } from './Icons.jsx';
import { bay } from '../lib/baybayin.js';
import { go, prof } from '../lib/nav.js';

export function Card({e,fav,tog}){
  const f=fav.includes(e.i);
  return html`<article class="card" tabIndex="0" role="link" aria-label=${e.name} onClick=${()=>go(prof(e))} onKeyDown=${k=>{if(k.key==='Enter')go(prof(e))}}>
    <img src=${e.img} alt=${e.name+', '+e.tag} loading="lazy"/><span class="id">${e.id}</span>
    <button class=${'bm'+(f?' on':'')} aria-pressed=${f} aria-label=${(f?'Remove ':'Save ')+e.name+(f?' from':' to')+' favorites'} onClick=${x=>{x.stopPropagation();tog(e.i)}}><${BM} on=${f}/></button>
    <div class="cb"><small>${e.type}</small><h3>${e.name}</h3><p>${e.tag}</p><div class="cf"><span>${e.reg}</span><span class="bay" aria-hidden="true">${bay(e.name).g}</span></div></div></article>`;
}
export const Grid=({list,fav,tog})=>html`<div class="grid">${list.map(e=>html`<${Card} key=${e.i} e=${e} fav=${fav} tog=${tog}/>`)}</div>`;
