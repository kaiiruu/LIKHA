import { useState, useEffect } from 'react';
import { html } from './lib/html.js';
import { ST, SV } from './lib/storage.js';
import { E } from './data/entries.js';
import { go } from './lib/nav.js';
import { initReveal } from './lib/reveal.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Scene } from './components/Scene.jsx';
import { Home } from './pages/Home.jsx';
import { Atlas } from './pages/Atlas.jsx';
import { Profile } from './pages/Profile.jsx';
import { Trial } from './pages/Trial.jsx';
import { Myth } from './pages/Myth.jsx';
import { Favs } from './pages/Favorites.jsx';
import { Disc } from './pages/Discoveries.jsx';
import { About } from './pages/About.jsx';

const R=()=>location.hash.slice(1)||'home';
export default function App(){
  const [r,setR]=useState(R());const [fav,setFav]=useState(()=>ST('likha-fav',[]));const [seen,setSeen]=useState(()=>ST('likha-seen',[]));
  const [F,setF]=useState({q:'',cat:'All entries',reg:'All'});
  const [out,setOut]=useState(false);
  useEffect(()=>{
    let t;
    const f=()=>{
      clearTimeout(t);setOut(true);
      const ms=matchMedia('(prefers-reduced-motion: reduce)').matches?180:220;
      t=setTimeout(()=>{
        setR(R());
        // html has scroll-behavior:smooth; switch it off for the jump. (behavior:'instant' throws on older iOS Safari, which left the page stuck at opacity 0)
        const de=document.documentElement,sb=de.style.scrollBehavior;de.style.scrollBehavior='auto';
        window.scrollTo(0,0);de.style.scrollBehavior=sb;
        setOut(false);
      },ms);
    };
    addEventListener('hashchange',f);
    return()=>{removeEventListener('hashchange',f);clearTimeout(t)};
  },[]);
  useEffect(()=>{const id=requestAnimationFrame(()=>{window.__rv&&window.__rv();window.__rv=initReveal()});return()=>cancelAnimationFrame(id)},[r]);
  useEffect(()=>SV('likha-fav',fav),[fav]);useEffect(()=>SV('likha-seen',seen),[seen]);
  const tog=i=>setFav(f=>f.includes(i)?f.filter(x=>x!==i):[...f,i]);
  const see=i=>setSeen(s=>s[s.length-1]===i?s:[...s.filter(x=>x!==i),i]);
  const search=v=>{setF({q:v,cat:'All entries',reg:'All'});if(R()==='atlas')window.scrollTo(0,0);else go('atlas')};
  let pg;
  if (r.startsWith('profile-')) {
    const slug = r.replace('profile-', '').toLowerCase();
    const e = E.find((x) => x.id.toLowerCase() === slug || x.name.toLowerCase().replace(/ /g, '-') === slug) || E[parseInt(r.slice(-3), 10) - 1];
    pg = e ? html`<${Profile} e=${e} fav=${fav} tog=${tog} see=${see}/>` : html`<${Home} fav=${fav} tog=${tog}/>`;
  }
  else if(r==='atlas')pg=html`<${Atlas} F=${F} setF=${setF} fav=${fav} tog=${tog}/>`;
  else if(r==='trial')pg=html`<${Trial}/>`;
  else if(r==='myth-or-fact')pg=html`<${Myth}/>`;
  else if(r==='favorites')pg=html`<${Favs} fav=${fav} tog=${tog}/>`;
  else if(r==='my-discoveries')pg=html`<${Disc} fav=${fav} seen=${seen} tog=${tog}/>`;
  else if(r==='about-us')pg=html`<${About}/>`;
  else pg=html`<${Home} fav=${fav} tog=${tog}/>`;
  return html`
    <div class="codex-backdrop" aria-hidden="true"><${Scene}/></div>
    <${Header} r=${r} onSearch=${search}/>
    <div class=${'page' + (out ? ' out' : '')} key=${r}>${pg}<${Footer}/></div>
  `;
}

