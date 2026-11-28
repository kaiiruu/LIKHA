import { useState } from 'react';
import { html } from '../lib/html.js';
import heroImg from '../assets/hero.jpg';
import { Arw } from '../components/Icons.jsx';
import { Grid } from '../components/Card.jsx';
import { E, byName } from '../data/entries.js';

export function Home({fav,tog}){
  const [p,setP]=useState(0);
  return html`<main>
  <section class="hero"><img class="hero-bg" src=${heroImg} alt="" fetchpriority="high"/><div class="wrap"><div class="eb">Old stories. Living culture.</div>
    <h1 style=${{margin:'18px 0 22px'}}>Every legend<br/>holds a mystery.</h1>
    <p class="lead">Enter a world of forest guardians, moon devourers, and stories passed from one generation to the next.</p>
    <a class="btn" style=${{marginTop:32}} href="#atlas">Explore the archive <${Arw}/></a></div><div class="dia" aria-hidden="true">${'◇ '.repeat(60)}</div></section>
  <section class="sec"><div class="wrap">
    <div class="row"><div><h2>Featured legends</h2><p class="lead" style=${{marginTop:8}}>Meet the keepers of forests, skies, and everything in between.</p></div>
      <div class="ra" style=${{textAlign:'right'}}><div class="arrows"><button aria-label="Previous legends" onClick=${()=>setP(p === 0 ? 1 : 0)}>‹</button><span style=${{fontSize:'.75rem'}}>${p+1} / 2</span><button aria-label="Next legends" onClick=${()=>setP((p+1)%2)}>›</button></div><a class="lnk" href="#atlas" style=${{display:'block',marginTop:10}}>View all →</a></div></div>
    <${Grid} list=${E.slice(p*4,p*4+4)} fav=${fav} tog=${tog}/></div></section>
  <section class="sec" style=${{paddingTop:0}}><div class="wrap"><h2>Let curiosity lead the way</h2><p class="lead" style=${{marginTop:8}}>Go beyond the story. Put your knowledge to the test.</p>
    <div class="three">
      <div class="tile"><img src=${byName('Bathala').img} alt=""/><div><span class="eb">The knowledge quest</span><h3>Trial of the Ancestors</h3><p>Ten questions. Centuries of stories.<br/>How well do you know our mythology?</p><a class="btn" href="#trial">Begin the trial <${Arw}/></a></div></div>
      <div class="tile"><img src=${byName('Bakunawa').img} alt="" style=${{objectPosition:'center 20%'}}/><div><span class="eb">Question what you know</span><h3>Myth or Misinformation?</h3><p>Folklore, cultural history, or a modern retelling?<br/>Look closer at the stories we share.</p><a class="btn" href="#myth-or-fact">Explore the claims <${Arw}/></a></div></div>
      <div class="tile"><img src=${heroImg} alt="" style=${{objectPosition:'center 20%'}}/><div><span class="eb">Your personal field journal</span><h3>My Discoveries</h3><p>Keep track of the stories you’ve explored.<br/>Your saved legends, all in one place.</p><a class="btn" href="#my-discoveries">View discoveries <${Arw}/></a></div></div>
    </div></div></section></main>`;
}
