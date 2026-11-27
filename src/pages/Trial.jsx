import { useState } from 'react';
import { html } from '../lib/html.js';
import heroImg from '../assets/hero.jpg';
import { Arw } from '../components/Icons.jsx';
import { Q, TIERS } from '../data/trial.js';
import { byName } from '../data/entries.js';
import { prof } from '../lib/nav.js';

export function Trial(){
  const [s,setS]=useState('intro');const [i,setI]=useState(0);const [sel,setSel]=useState(null);const [chk,setChk]=useState(false);const [ans,setAns]=useState([]);
  const q=Q[i];const en=byName(q.n);
  const start=()=>{setS('quiz');setI(0);setSel(null);setChk(false);setAns([])};
  const check=()=>{setChk(true);setAns([...ans,sel===q.a])};
  const next=()=>{if(i===Q.length-1)setS('done');else{setI(i+1);setSel(null);setChk(false)}};
  if(s==='intro')return html`<main class="sec"><div class="wrap"><div class="two" style=${{alignItems:'center'}}>
    <div><div class="eb">The knowledge quest</div><h1 style=${{margin:'16px 0 24px'}}>Trial of the Ancestors</h1><h3 style=${{fontSize:'1.5rem',color:'var(--amber)',fontWeight:400}}>The stories have been passed down.<br/>Now, it’s your turn to remember.</h3>
    <p class="lead" style=${{color:'var(--ice)'}}>Journey through the myths of our islands. Meet legendary beings, uncover their origins, and see how much you know.</p>
    <div class="stats"><div><b>10</b><span>Questions</span></div><div><b>5 min</b><span>At your own pace</span></div><div><b>03</b><span>Island groups</span></div></div>
    <button class="btn" onClick=${start}>Begin the trial <${Arw}/></button></div>
    <div class="art" style=${{aspectRatio:'4/5',maxWidth:560,width:'100%',justifySelf:'center'}}><img src=${byName('Bathala').img} alt="Bathala, creator of the world"/></div></div></div></main>`;
  if(s==='done'){
    const sc=ans.filter(Boolean).length;const t=TIERS.find(x=>sc>=x[0]);const miss=Q.filter((_,k)=>!ans[k]);
    return html`<main class="sec"><div class="wrap" style=${{maxWidth:1000}}>
    <div style=${{textAlign:'center',marginBottom:44}}><div class="eb">The trial is complete</div><h1 style=${{fontSize:'clamp(2.2rem,6vw,3.4rem)',margin:'14px 0'}}>The stories live on through you.</h1><p>Every answer is another step into our shared imagination.</p></div>
    <div class="pn"><div class="res"><div class="ring"><b>${sc} / 10</b><span class="eb">Your score</span></div><div><h2>${t[1]}</h2><p style=${{margin:'12px 0 20px'}}>${t[2]}</p><div class="bar" role="progressbar" aria-valuenow=${sc*10} aria-valuemin="0" aria-valuemax="100"><i style=${{width:sc*10+'%'}}></i></div>
    <div class="rs"><span style=${{color:'var(--white)'}}>${String(sc).padStart(2,'0')} Correct</span><span style=${{color:'var(--amber)'}}>${String(10-sc).padStart(2,'0')} To rediscover</span><span>${sc*10}% accuracy</span></div><p style=${{fontSize:'.85rem'}}>There is always another story to discover.</p></div></div></div>
    <div class="chips" style=${{justifyContent:'center',margin:'32px 0 56px'}}><button class="btn" onClick=${start}>Retake the trial <${Arw}/></button><a class="btn ghost" href="#atlas">Explore the atlas <${Arw}/></a></div>
    ${miss.length>0&&html`<div class="eb">A second look</div><h2 style=${{margin:'10px 0 22px'}}>Return to the stories behind your missed answers.</h2>
    <div class="three" style=${{marginTop:0}}>${miss.map(m=>{const x=byName(m.n);return html`<a key=${m.n} class="pn" href=${'#'+prof(x)} style=${{padding:'18px 22px',display:'flex',justifyContent:'space-between',alignItems:'center',borderRadius:12}}><span><h3>${x.name}</h3><small>${x.tag}</small></span><${Arw}/></a>`})}</div>`}
    </div></main>`;
  }
  return html`<main class="sec"><div class="wrap">
    <div class="row" style=${{alignItems:'center'}}><span class="eb">The trial of the ancestors</span><button class="lnk" style=${{color:'var(--ice)'}} onClick=${()=>setS('intro')}>Leave the trial ×</button></div>
    <div class="row" style=${{alignItems:'baseline',margin:'18px 0 10px'}}><h3 style=${{fontWeight:400}}>Question ${String(i+1).padStart(2,'0')}</h3><span style=${{fontSize:'.8rem'}}>${String(i+1).padStart(2,'0')} / 10</span></div>
    <div class="bar"><i style=${{width:((i+(chk?1:0))/10*100)+'%'}}></i></div>
    <div class="qlay"><div><div class="eb">${q.c}</div><h2>${q.q}</h2><p style=${{fontSize:'.85rem',marginBottom:22}}>Choose one answer.</p>
      ${q.o.map((o,k)=>html`<button key=${k} disabled=${chk} class=${'opt'+(!chk&&sel===k?' sel':'')+(chk&&k===q.a?' ok':'')+(chk&&k===sel&&k!==q.a?' bad':'')} aria-pressed=${sel===k} onClick=${()=>setSel(k)}><span class="l">${'ABCD'[k]}</span>${o}<span class="m" aria-hidden="true">${chk&&k===q.a?'✓':chk&&k===sel?'✕':''}</span></button>`)}
      ${!chk?html`<div style=${{display:'flex',gap:18,alignItems:'center',marginTop:28,flexWrap:'wrap'}}><button class="btn" disabled=${sel===null} onClick=${check}>Check answer</button><span style=${{fontSize:'.8rem'}}>${sel===null?'Select an answer to continue':'Ready when you are'}</span></div>`:html`<p style=${{fontSize:'.85rem',marginTop:26}}>${ans[i]?'Answer recorded. Your journey continues.':'A new story learned is a step forward.'}</p>`}</div>
    <div class="side" aria-live="polite">${!chk?html`<img class="pic" src=${heroImg} alt=""/><div><h3>Listen closely to the stories.</h3><p style=${{fontSize:'.88rem'}}>Each answer reveals a little more of our world.</p></div>`:html`<img src=${en.img} alt=${en.name} style=${{objectPosition:'center 20%'}}/><div><h3 style=${{color:ans[i]?'#7fd096':'var(--gold)'}}>${ans[i]?'✓ Correct. Well remembered.':'✕ Not quite. Keep exploring.'}</h3><p style=${{color:'var(--white)',fontSize:'1.1rem'}}>The answer is ${q.o[q.a]}.</p><p style=${{fontSize:'.9rem'}}>${q.x}</p><a class="lnk" href=${'#'+prof(en)}>Read the ${en.name} story →</a><button class="btn" onClick=${next}>${i===Q.length-1?'See results':'Next question'} <${Arw}/></button></div>`}</div></div></div></main>`;
}
