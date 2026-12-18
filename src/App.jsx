import React,{useEffect,useRef,useState} from 'react';
import {samples,types,filterSamples} from './samples.js';
const C={ink:'#101829',muted:'#48556a',line:'#dce4f0',blue:'#1544b2',tint:'#eef3ff'};
const wrap={width:'min(1120px, 100% - 40px)',margin:'auto'};
const mono={fontFamily:'ui-monospace,monospace',fontSize:12,letterSpacing:'.1em',fontWeight:700,textTransform:'uppercase',color:C.blue};
const heading={fontSize:'clamp(2.4rem,7vw,5rem)',letterSpacing:'-.08em',lineHeight:'.96',margin:'12px 0 18px'};
const btn={display:'inline-flex',minHeight:44,alignItems:'center',justifyContent:'center',gap:12,padding:'9px 15px',border:'1px solid '+C.line,borderRadius:8,font:'inherit',fontWeight:700,color:C.ink,background:'#fff',textDecoration:'none',cursor:'pointer'};
const action={...btn,color:'#fff',background:C.blue,borderColor:C.blue};
const para={color:C.muted,fontSize:16,lineHeight:1.65};
const box={border:'1px solid '+C.line,borderRadius:12};
const profiles=[{name:'Telegram',href:'https://t.me/genius_iOO',asset:'telegram',handle:'@genius_iOO',width:600,height:234},{name:'X',href:'https://x.com/Genius__100',asset:'x',handle:'@Genius__100',width:655,height:215}];
const services=[['Moderation','Keep Telegram discussions on topic, address spam, and flag problems to the core team.'],['Community operations','Welcome new members, answer recurring questions, and keep updates easy to find.'],['Launch support','Help coordinate announcements and engagement, and field incoming questions on launch day.']];
export default function App(){
 const [filter,setFilter]=useState('all'), [selected,setSelected]=useState(null), [zoomed,setZoomed]=useState(false);
 const dialog=useRef(null), previous=useRef(null), evidenceScroll=useRef(null);
 const visible=filterSamples(filter);
 useEffect(()=>{
  if(!window.IntersectionObserver||!Element.prototype.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.animate([{opacity:.6,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:430,easing:'ease-out'});observer.unobserve(entry.target)};}),{threshold:.14});
  document.querySelectorAll('[data-reveal]').forEach(node=>observer.observe(node));
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{if(selected&&!dialog.current.open){dialog.current.showModal();evidenceScroll.current?.scrollTo(0,0);}},[selected]);
 return <><a href="#main" style={{...mono,position:'absolute',top:0,left:8,fontSize:9}}>Skip to content</a><header style={{borderBottom:'1px solid '+C.line}}>
 <nav aria-label="Main navigation" style={{...wrap,display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,minHeight:72,flexWrap:'wrap',paddingBlock:12}}>
 <a href="#top" style={{...mono,color:C.ink,textDecoration:'none',fontWeight:850}}><span style={{color:C.blue,fontSize:18,marginRight:9}}>TN.</span>Tennessee</a>
 <div style={{display:'flex',gap:17,flexWrap:'wrap',fontSize:14,fontWeight:650}}><a href="#work" style={{color:C.ink}}>Work</a><a href="#services" style={{color:C.ink}}>Services</a><a href="#contact" style={{color:C.blue}}>Contact ↗</a></div>
 </nav></header>
 <main id="main">
 <section id="top" style={{...wrap,display:'flex',flexWrap:'wrap',alignItems:'center',gap:'clamp(25px,6vw,76px)',paddingBlock:'clamp(52px,10vw,115px)'}}>
 <div style={{flex:'2 1 290px',minWidth:0}}><p style={mono}>Web3 community manager</p>
 <h1 style={{...heading,fontSize:'clamp(3.2rem,10.8vw,8rem)',marginBottom:20}}>Tennessee<span style={{color:C.blue}}>.</span></h1>
 <p style={{fontSize:'clamp(1.25rem,3vw,1.85rem)',fontWeight:650,letterSpacing:'-.04em',margin:'0 0 8px'}}>I help run crypto communities.</p>
 <p style={{...para,maxWidth:420,margin:'0 0 22px'}}>Telegram moderation, day-to-day member support, and another pair of hands during a launch.</p>
 <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><a style={action} href="#work">Explore the work ↓</a><a style={btn} href="https://t.me/genius_iOO">Message me ↗</a></div></div>
 <figure style={{flex:'1 1 220px',width:'100%',maxWidth:380,margin:0,...box,padding:10,background:C.tint}}>
 <img src="./assets/tennessee.webp" width="640" height="640" alt="Tennessee’s illustrated black-and-white avatar" style={{display:'block',width:'100%',height:'auto',borderRadius:6}} fetchPriority="high"/>
 <figcaption style={{...mono,display:'flex',justifyContent:'space-between',padding:'11px 2px 2px'}}><span>Profile 01</span><span>Badge / Telegram</span></figcaption>
 </figure></section>
 <section id="work" style={{...wrap,paddingBlock:'65px 75px',borderTop:'1px solid '+C.line}}>
 <div data-reveal style={{display:'flex',alignItems:'end',justifyContent:'space-between',gap:22,flexWrap:'wrap',marginBottom:23}}>
 <div><p style={mono}>01 / Community work</p><h2 style={heading}>Proof of work</h2></div>
 <p style={{...para,maxWidth:360,margin:0}}>Open a sample to see the full group screenshot and the role shown in Telegram. Member counts are historical snapshots, not growth claims.</p>
 </div>
 <div role="group" aria-label="Filter by role" style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginBottom:18}}>
 {Object.entries(types).map(([id,name])=><button key={id} type="button" onClick={()=>setFilter(id)} aria-pressed={id===filter} style={id===filter?action:btn}>{name}</button>)}
 <span role="status" style={{...mono,marginLeft:'auto'}}>{visible.length} {visible.length===1?'sample':'samples'}</span>
 </div>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:11}}>
 {visible.map(({id,name,role,kind,members,color})=><article key={id} style={{...box,padding:16,display:'flex',flexDirection:'column',minHeight:169}}>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
 <span aria-hidden="true" style={{width:9,height:9,borderRadius:50,background:color,border:'1px solid #4e5a69'}}/>
 <span style={{...mono,fontSize:10}}>{types[kind]}</span></div>
 <h3 style={{fontSize:18,letterSpacing:'-.03em',margin:'13px 0 3px'}}>{name}</h3>
 <p style={{...para,fontSize:13,margin:'0 0 10px'}}>{role} · {new Intl.NumberFormat('en').format(members)} members</p>
 <a href={'./assets/evidence-full/'+id+'.webp'} aria-label={'View evidence for '+name} style={{color:C.blue,marginTop:'auto',fontSize:14,fontWeight:700,width:'fit-content',paddingBlock:5}} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!dialog.current?.showModal)return;e.preventDefault();previous.current=e.currentTarget;setSelected({id,name,role,members});}}>View evidence ↗</a>
 </article>)}
 </div>
 <p style={{...para,fontSize:13}}>Each sample shows the full Telegram screen as captured. The role labels don’t imply current access or project endorsement.</p>
 <aside data-reveal aria-labelledby="profiles" style={{borderTop:'1px solid '+C.line,marginTop:30,paddingTop:16}}>
 <h3 id="profiles">Public profiles</h3>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,225px),1fr))',gap:11,maxWidth:720}}>
 {profiles.map(({name,asset,href,handle,width,height})=><a href={href} key={name} style={{...box,padding:8,color:C.blue,fontWeight:700,display:'block',textDecoration:'none'}}><img src={'./assets/profile-'+asset+'.webp'} width={width} height={height} loading="lazy" alt={name+' profile excerpt for '+handle} style={{width:'100%',height:'auto',display:'block',borderRadius:6}}/><span style={{display:'block',padding:8}}>{name} · {handle} ↗</span></a>)}</div></aside>
 </section>
 <section id="services" data-reveal style={{background:C.tint,borderBlock:'1px solid '+C.line,paddingBlock:60}}>
 <div style={wrap}><p style={mono}>02 / Available for</p><h2 style={heading}>How I can help</h2>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,230px),1fr))',gap:18,marginTop:25}}>
 {services.map(([title,info],i)=><article key={title} style={{borderTop:'2px solid #a8b9dc',paddingTop:14}}><span style={mono}>0{i+1}</span><h3 style={{letterSpacing:'-.035em',margin:'7px 0'}}>{title}</h3><p style={para}>{info}</p></article>)}</div></div>
 </section>
 <section id="contact" data-reveal style={{...wrap,paddingBlock:65}}>
 <p style={mono}>03 / Contact</p><h2 style={heading}>Let’s talk</h2><p style={{...para,maxWidth:390}}>Tell me what you’re building, where your community hangs out, and what you need help with.</p>
 <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{profiles.map((p,i)=><a key={p.name} href={p.href} style={i===0?action:btn}>{i===0?'Message on Telegram':'Find me on X'} ↗</a>)}</div>
 </section></main>
 <footer style={{...wrap,borderTop:'1px solid '+C.line,display:'flex',justifyContent:'space-between',gap:10,paddingBlock:22}}><span style={mono}>Tennessee / Portfolio</span><a href="#top" style={{color:C.blue,fontSize:14}}>Back to top ↑</a></footer>
 <dialog ref={dialog} aria-labelledby="evidence-title" onClose={()=>{setSelected(null);setZoomed(false);previous.current?.focus()}} style={{...box,width:'min(820px, calc(100% - 24px))',maxHeight:'calc(100dvh - 24px)',padding:'clamp(8px, 2.5vw, 20px)',overflow:'hidden',color:C.ink}}>
 {selected&&<div style={{display:'flex',flexDirection:'column',gap:8,maxHeight:'calc(100dvh - 70px)'}}>
 <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',gap:10}}>
 <div><h2 id="evidence-title" style={{fontSize:'clamp(18px, 4vw, 24px)',lineHeight:1.15,margin:'2px 0 5px'}}>{selected.name}</h2>
 <p style={{...para,fontSize:13,margin:0}}>{selected.role} · {new Intl.NumberFormat('en').format(selected.members)} members</p></div>
 <form method="dialog" style={{margin:0,flexShrink:0}}><button style={btn} aria-label="Close evidence">Close ×</button></form></div>
 <div aria-label="Evidence image options" role="group" style={{display:'flex',gap:8,flexWrap:'wrap'}}>
 <button type="button" style={btn} aria-controls="evidence-scroll" aria-pressed={zoomed} onClick={()=>{setZoomed(x=>!x);evidenceScroll.current?.scrollTo(0,0);}}>{zoomed?'Fit screenshot':'Zoom in'}</button>
 <a href={'./assets/evidence-full/'+selected.id+'.webp'} target="_blank" rel="noopener noreferrer" style={btn}>Open full size ↗</a>
 </div>
 <div ref={evidenceScroll} id="evidence-scroll" role="region" aria-label="Full Telegram evidence screenshot" tabIndex={zoomed?0:undefined} style={{flex:'1 1 auto',minHeight:0,overflow:'auto',background:'#eef3ff',borderRadius:7,overscrollBehavior:'contain'}}>
 <img src={'./assets/evidence-full/'+selected.id+'.webp'} alt={'Full Telegram group screenshot for '+selected.name+', showing the visible membership list and Tennessee’s role'} style={zoomed?{width:'max(100%, 700px)',height:'auto',maxWidth:'none',display:'block'}:{width:'100%',height:'auto',maxHeight:'min(69dvh, 780px)',objectFit:'contain',display:'block'}}/>
 </div></div>}
 </dialog></>;
}