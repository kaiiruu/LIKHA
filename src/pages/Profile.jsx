import { useState, useEffect } from 'react';
import { html } from '../lib/html.js';
import { BM } from '../components/Icons.jsx';
import { Grid } from '../components/Card.jsx';
import { bay } from '../lib/baybayin.js';
import { E } from '../data/entries.js';
import { prof } from '../lib/nav.js';

export function Profile({e,fav,tog,see}){
  const [tab,setTab]=useState(0);const [o,setO]=useState(0);
  useEffect(()=>{see(e.i);setTab(0);setO(0)},[e.i]);
  const f=fav.includes(e.i);const b=bay(e.name);
  const rel=[...E.filter(x=>x.i!==e.i&&x.cat===e.cat),...E.filter(x=>x.i!==e.i&&x.cat!==e.cat)];
  const vis=[0,1,2,3].map(k=>rel[(o+k)%rel.length]);
  return html`<main><div class="wrap">
    <div class="crumb"><a href="#atlas">The atlas</a>/<span>${e.cat}</span>/<span style=${{color:'var(--ice)'}}>${e.name}</span></div>
    <div class="pf"><div class="art"><img src=${e.img} alt=${e.name+', '+e.tag}/></div>
      <div><div class="eb" style=${{fontSize:'.7rem'}}>${e.id}</div><h1 style=${{margin:'10px 0 12px'}}>${e.name}</h1><h3 style=${{fontSize:'1.5rem',color:'var(--amber)'}}>${e.tag}</h3>
        <p style=${{margin:'22px 0',maxWidth:620,color:'var(--ice)'}}>${e.desc}</p>
        <dl class="dl"><dt>Classification</dt><dd>${e.type==='Creature'?'Mythical creature':e.type}</dd><dt>Region</dt><dd>${e.reg}${e.isl&&e.isl!==e.reg?' · '+e.isl:''}</dd><dt>Associated with</dt><dd>${e.assoc}</dd></dl>
        <button class="btn" aria-pressed=${f} onClick=${()=>tog(e.i)}><${BM} on=${f}/> ${f?'Saved to favorites':'Save to favorites'}</button>
        <div class="traits">${e.traits.map(t=>html`<span key=${t}>${t}</span>`)}</div></div></div>
    <div class="tabs" role="tablist">${['Story & origins','Cultural context','Related legends'].map((t,k)=>html`<button key=${t} role="tab" aria-selected=${tab===k} class=${tab===k?'on':''} onClick=${()=>setTab(k)}>${t}</button>`)}</div>
    <div class="story"><div>${tab===0?html`<h2>The story of ${e.name}</h2><p>${e.desc}</p><h4>${e.assoc}</h4><p>${e.name} is tied in the stories to ${e.assoc.toLowerCase()}. Listeners often describe it as ${e.traits.join(', ').toLowerCase()}.</p><h4>Stories, not a single version</h4><p style=${{fontSize:'.9rem'}}>Oral traditions change with place and storyteller. This entry offers a common interpretation, not a definitive account of every community’s beliefs.</p>`
      :tab===1?html`<h2>Cultural context</h2><p>${e.name} is rooted in ${e.reg==='Philippines'?'stories told across the islands':e.reg+' traditions'}. Beliefs and descriptions vary across regions, languages and generations, so treat each telling as one voice among many.</p><h4>Context before certainty</h4><p style=${{fontSize:'.9rem'}}>A legend is not a single, fixed account of every community’s beliefs. Ask the communities who carry these stories.</p>`
      :html`<h2>Related legends</h2><p>If you enjoyed ${e.name}, continue with these stories:</p><ul>${rel.slice(0,5).map(x=>html`<li key=${x.i}><a class="lnk" href=${'#'+prof(x)}>${x.name}</a> — ${x.tag}</li>`)}</ul>`}</div>
      <aside class="pn"><div class="eb" style=${{fontSize:'.68rem'}}>A name in Baybayin</div><div class="big" aria-label=${e.name+' in Baybayin'}>${b.g}</div><p style=${{fontSize:'.78rem'}}>${e.name} · modern transliteration</p><hr class="divd" style=${{margin:'20px 0'}}/>
        <div class="eb" style=${{fontSize:'.68rem'}}>Rooted in ${e.isl||'the Philippines'}</div><h3 style=${{margin:'8px 0 10px'}}>${e.reg==='Philippines'?'Communities across the islands':e.reg+' communities'}</h3><p style=${{fontSize:'.88rem'}}>Beliefs and descriptions vary across regions.</p><p class="note">Illustration is an artistic interpretation.</p></aside></div>
    <section style=${{marginTop:72}}><h2>Sulat ng Alaala · Read the name, remember the story</h2>
      <div class="two" style=${{gap:24,marginTop:24}}><div class="pn"><h3 style=${{fontSize:'1.4rem'}}>${e.name} · modern transliteration</h3><div class="syl" aria-hidden="true">${b.p.map((x,k)=>html`<span key=${k}><b>${x.g}</b><i>${x.s}</i></span>`)}</div><p style=${{fontSize:'.85rem'}}>Example: ba + la → bala<br/>Read each character from left to right.</p></div>
      <div class="pn"><h3 style=${{fontSize:'1.4rem'}}>A small mark changes the sound.</h3><p style=${{margin:'14px 0',color:'var(--ice)'}}>A base consonant carries an “a” sound. A kudlit above changes it to “i/e”; below, to “u/o”.</p><p style=${{fontSize:'.85rem'}}>In modern spelling, a virama removes the inherent vowel, as in a final “k” or “ng”. Traditional writing often omitted final consonants.</p><p class="note">Learning note · Writing conventions vary. This guide uses a modern transliteration.</p></div></div></section>
    <section class="sec"><div class="row" style=${{alignItems:'center'}}><div><h2>Related Folklore</h2><p style=${{marginTop:8}}>More from Philippines’ supernatural beings.</p></div><div class="arrows"><button aria-label="Previous" onClick=${()=>setO((o+rel.length-1)%rel.length)}>‹</button><button aria-label="Next" onClick=${()=>setO((o+1)%rel.length)}>›</button></div></div>
      <${Grid} list=${vis} fav=${fav} tog=${tog}/></section></div></main>`;
}
