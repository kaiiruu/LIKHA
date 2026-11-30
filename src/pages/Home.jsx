import { useState, useEffect, useRef } from 'react';
import { html } from '../lib/html.js';
import heroImg from '../assets/hero.jpg';
import heroVideo from '../assets/vid1.mp4';
import { Arw } from '../components/Icons.jsx';
import { Card } from '../components/Card.jsx';
import { E, byName } from '../data/entries.js';

const SCROLL_SPEED = 44; // px/s right-to-left continuous drift

export function Home({fav,tog}){
  const [activeIdx,setActiveIdx]=useState(0);
  const trackRef=useRef(null);
  const groupRef=useRef(null);
  const videoRef=useRef(null);
  const animRef=useRef({x:0,impulse:0,groupW:0,lastReported:0,reduced:false});

  // Hero video: force muted + play (needed for autoplay), respect reduced motion
  useEffect(()=>{
    const v=videoRef.current;
    if(!v)return;
    v.muted=true;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      v.pause();
      return;
    }
    v.play().catch(()=>{});
  },[]);

  useEffect(()=>{
    // Preload creature artwork so incoming cards never flash on first loop
    E.forEach(e=>{const im=new Image();im.src=e.img;});

    const track=trackRef.current;
    const group=groupRef.current;
    if(!track||!group)return;

    const st=animRef.current;
    const measure=()=>{st.groupW=group.getBoundingClientRect().width;};
    measure();

    let ro;
    if(typeof ResizeObserver!=='undefined'){
      ro=new ResizeObserver(measure);
      ro.observe(group);
    }else{
      addEventListener('resize',measure);
    }

    const mq=matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion=()=>{st.reduced=mq.matches;};
    syncMotion();
    mq.addEventListener('change',syncMotion);

    let rafId=0;
    let lastTime=performance.now();

    const tick=(now)=>{
      const dt=Math.min((now-lastTime)/1000,0.05);
      lastTime=now;

      if(!st.reduced){
        st.x-=SCROLL_SPEED*dt;
      }

      if(Math.abs(st.impulse)>0.2){
        if(st.reduced){
          st.x+=st.impulse;
          st.impulse=0;
        }else{
          const step=st.impulse*(1-Math.exp(-11*dt));
          st.x+=step;
          st.impulse-=step;
        }
      }else if(st.impulse!==0){
        st.x+=st.impulse;
        st.impulse=0;
      }

      if(st.groupW>0){
        st.x=((st.x%st.groupW)-st.groupW)%st.groupW;
        const cardStep=st.groupW/E.length;
        const idx=Math.round((-st.x)/cardStep)%E.length;
        if(idx!==st.lastReported){
          st.lastReported=idx;
          setActiveIdx(idx);
        }
      }

      track.style.transform=`translate3d(${st.x.toFixed(2)}px, 0, 0)`;
      rafId=requestAnimationFrame(tick);
    };

    rafId=requestAnimationFrame(tick);

    return()=>{
      cancelAnimationFrame(rafId);
      if(ro)ro.disconnect();
      else removeEventListener('resize',measure);
      mq.removeEventListener('change',syncMotion);
    };
  },[]);

  const nudge=(dir)=>{
    const st=animRef.current;
    if(!st.groupW&&groupRef.current){
      st.groupW=groupRef.current.getBoundingClientRect().width;
    }
    const cardStep=st.groupW>0?st.groupW/E.length:300;
    st.impulse+=dir*cardStep;
  };

  return html`<main>
  <section class="hero"><video class="hero-bg" ref=${videoRef} src=${heroVideo} poster=${heroImg} autoPlay muted loop playsInline preload="auto" aria-hidden="true"></video><div class="wrap"><div class="eb">Old stories. Living culture.</div>
    <h1 style=${{margin:'18px 0 22px'}}>Every legend<br/>holds a mystery.</h1>
    <p class="lead">Enter a world of forest guardians, moon devourers, and stories passed from one generation to the next.</p>
    <a class="btn" style=${{marginTop:32}} href="#atlas">Explore the archive <${Arw}/></a></div><div class="dia" aria-hidden="true">${'◇ '.repeat(60)}</div></section>
  <section class="sec"><div class="wrap">
    <div class="row"><div><h2>Featured legends</h2><p class="lead" style=${{marginTop:8}}>Meet the keepers of forests, skies, and everything in between.</p></div>
      <div class="ra" style=${{textAlign:'right'}}><div class="arrows"><button type="button" aria-label="Previous legends" onClick=${()=>nudge(1)}>‹</button><span class="featured-counter" style=${{fontSize:'.75rem'}}>${activeIdx+1} / ${E.length}</span><button type="button" aria-label="Next legends" onClick=${()=>nudge(-1)}>›</button></div><a class="lnk" href="#atlas" style=${{display:'block',marginTop:10}}>View all →</a></div></div>
    <div class="featured-marquee" aria-label="Featured legends gallery">
      <div class="featured-marquee-track" ref=${trackRef}>
        <div class="featured-marquee-group" ref=${groupRef}>
          ${E.map(e=>html`<div class="featured-marquee-item" key=${'a-'+e.i}><${Card} e=${e} fav=${fav} tog=${tog}/></div>`)}
        </div>
        <div class="featured-marquee-group" aria-hidden="true">
          ${E.map(e=>html`<div class="featured-marquee-item" key=${'b-'+e.i}><${Card} e=${e} fav=${fav} tog=${tog}/></div>`)}
        </div>
      </div>
    </div></div></section>
  <section class="sec" style=${{paddingTop:0}}><div class="wrap"><h2>Let curiosity lead the way</h2><p class="lead" style=${{marginTop:8}}>Go beyond the story. Put your knowledge to the test.</p>
    <div class="three">
      <div class="tile"><img src=${byName('Bathala').img} alt=""/><div><span class="eb">The knowledge quest</span><h3>Trial of the Ancestors</h3><p>Ten questions. Centuries of stories.<br/>How well do you know our mythology?</p><a class="btn" href="#trial">Begin the trial <${Arw}/></a></div></div>
      <div class="tile"><img src=${byName('Bakunawa').img} alt="" style=${{objectPosition:'center 20%'}}/><div><span class="eb">Question what you know</span><h3>Myth or Misinformation?</h3><p>Folklore, cultural history, or a modern retelling?<br/>Look closer at the stories we share.</p><a class="btn" href="#myth-or-fact">Explore the claims <${Arw}/></a></div></div>
      <div class="tile"><img src=${heroImg} alt="" style=${{objectPosition:'center 20%'}}/><div><span class="eb">Your personal field journal</span><h3>My Discoveries</h3><p>Keep track of the stories you’ve explored.<br/>Your saved legends, all in one place.</p><a class="btn" href="#my-discoveries">View discoveries <${Arw}/></a></div></div>
    </div></div></section></main>`;
}