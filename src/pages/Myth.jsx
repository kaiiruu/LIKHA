import { useState } from 'react';
import { html } from '../lib/html.js';
import { Arw } from '../components/Icons.jsx';
import { CL, M } from '../data/claims.js';
import { byName } from '../data/entries.js';
import { prof } from '../lib/nav.js';

export function Myth(){
  const [i,setI]=useState(0);const [pk,setPk]=useState(null);const [rv,setRv]=useState(false);
  const m=M[i];const en=byName(m.n);
  const next=()=>{setI((i+1)%M.length);setPk(null);setRv(false)};
  return html`<main class="sec"><div class="wrap">
    <div class="row" style=${{alignItems:'flex-start'}}><div><div class="eb">Look beyond the legend</div><h1 style=${{fontSize:'clamp(2.4rem,6vw,3.6rem)',margin:'14px 0'}}>Myth or Fact?</h1><p>A traditional story, a cultural fact, or a modern interpretation? Context changes everything.</p></div><span class="eb">Claim ${String(i+1).padStart(2,'0')} / ${String(M.length).padStart(2,'0')}</span></div>
    <div class="qlay"><div>
      <div class="pn" style=${{padding:'26px 28px'}}><div class="eb" style=${{fontSize:'.68rem'}}>${m.ctx} / ${m.n}</div><h2 style=${{margin:'18px 0 0',fontSize:'clamp(1.7rem,3.6vw,2.4rem)'}}>${m.cl}</h2></div>
      <div class="eb" style=${{fontSize:'.68rem',margin:'30px 0 14px'}}>${rv?'Your choice':'How would you classify this claim?'}</div>
      ${CL.map((c,k)=>html`<button key=${k} class=${'opt'+(pk===k?' sel':'')} disabled=${rv} aria-pressed=${pk===k} onClick=${()=>setPk(k)}><span class="r"></span><span><h4>${c[0]}</h4><small>${c[1]}</small></span><span class="m" aria-hidden="true">${rv&&pk===k?'✓':''}</span></button>`)}
      ${!rv?html`<div style=${{display:'flex',gap:18,alignItems:'center',marginTop:24,flexWrap:'wrap'}}><button class="btn" disabled=${pk===null} onClick=${()=>setRv(true)}>Reveal explanation</button><span style=${{fontSize:'.8rem'}}>Choose a category to reveal the context.</span></div>`
      :html`<div class="pn" style=${{marginTop:34}} aria-live="polite"><div class="eb" style=${{fontSize:'.68rem'}}>${CL[m.a][0]} · ${CL[m.a][2]}</div><h2 style=${{margin:'14px 0',fontSize:'2rem'}}>${m.h}</h2><p style=${{color:'var(--ice)'}}>${m.t}</p><p style=${{fontSize:'.85rem',marginTop:14}}>${pk===m.a?'You classified this one well.':'In this archive it is classed as '+CL[m.a][0]+'.'}</p>${m.ref&&html`<p style=${{fontSize:'.78rem',marginTop:18}}>Reference · ${m.ref}</p>`}</div>`}</div>
    <div><div class="art" style=${{aspectRatio:'4/5'}}><img src=${en.img} alt=${en.name+', '+en.tag} style=${{objectPosition:'center 18%'}}/></div><h3 style=${{margin:'22px 0 4px'}}>${en.tag}</h3><p style=${{color:'var(--amber)',fontSize:'.85rem',marginBottom:20}}>A ${en.type.toLowerCase()} of ${en.isl?en.isl.replace(/^/,'')+' ':'Philippine '}mythology</p>
      ${rv&&html`<button class="btn" style=${{width:'100%'}} onClick=${next}>${i===M.length-1?'Start again':'Next claim'} <${Arw}/></button><a class="lnk" style=${{display:'block',marginTop:18}} href=${'#'+prof(en)}>Explore the ${en.name} profile →</a>`}</div></div></div></main>`;
}
