import { html } from '../lib/html.js';
import { Sun } from './Icons.jsx';
import { NAV } from '../lib/nav.js';

export function Footer(){return html`<footer class="ft"><div class="wrap"><div class="fl">
  <div><div class="logo"><${Sun}/><b>LIKHA</b></div><div class="tg">Keep the stories alive</div></div>
  <nav>${NAV.slice(1).map(([p,t])=>html`<a key=${p} href=${'#'+p}>${t}</a>`)}</nav></div>
  <p class="cp">© 2026 LIKHA · Philippine Myths & Legends</p></div></footer>`}
