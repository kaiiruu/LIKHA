import { useState } from 'react';
import { html } from '../lib/html.js';
import { Sun, Mag } from './Icons.jsx';
import { NAV } from '../lib/nav.js';

export function Header({r,onSearch}){
  const [o,setO]=useState(false);const [v,setV]=useState('');
  const act=p=>r===p||(p==='atlas'&&r.startsWith('profile'))||(p==='my-discoveries'&&r==='favorites');
  return html`<header class=${'hd'+(o?' open':'')}><div class="wrap hdin">
    <a class="logo" href="#home"><${Sun}/><span><b>LIKHA</b><small>PHILIPPINE MYTHOLOGY ARCHIVE</small></span></a>
    <button class="burger" aria-label="Menu" aria-expanded=${o} onClick=${()=>setO(!o)}>${o?'✕':'☰'}</button>
    <nav class="nav" onClick=${()=>setO(false)}>${NAV.map(([p,t])=>html`<a key=${p} href=${'#'+p} class=${act(p)?'on':''}>${t}</a>`)}</nav>
    <form class="srch" onSubmit=${x=>{x.preventDefault();onSearch(v);setV('');setO(false)}}><${Mag}/><input value=${v} onInput=${x=>setV(x.target.value)} placeholder="Search the archive" aria-label="Search the archive"/></form>
  </div></header>`;
}
