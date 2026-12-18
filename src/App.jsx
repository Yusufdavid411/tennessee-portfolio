import React,{useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {samples} from './samples.js';
import {projectLinks} from './project-links.js';
import {projectNotes,evidenceSlides} from './project-context.js';
import {brandGlyphs} from './brand-glyphs.js';
import {groupAvatar} from './project-avatars.js';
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
const mobileNavQuery='(max-width: 660px)';
function subscribeNav(listener){
 const query=window.matchMedia(mobileNavQuery);
 query.addEventListener('change',listener);
 return ()=>query.removeEventListener('change',listener);
}
const getMobileNav=()=>window.matchMedia(mobileNavQuery).matches;
const getServerNav=()=>false;
const menuText={color:C.ink,textDecoration:'none',fontSize:14,fontWeight:650,padding:'10px 12px',borderRadius:7,display:'inline-flex',alignItems:'center',minHeight:44,boxSizing:'border-box'};
function PortfolioHeader(){
 const compact=useSyncExternalStore(subscribeNav,getMobileNav,getServerNav);
 const mobileMenu=useRef(null);
 const mobileTrigger=useRef(null);
 const closeMenu=()=>{if(mobileMenu.current)mobileMenu.current.open=false;};
 return <header style={{position:'sticky',top:0,zIndex:2,background:'#fff',borderBottom:'1px solid '+C.line}}>

 <nav aria-label="Main navigation" style={{...wrap,display:compact?'flex':'grid',gridTemplateColumns:'1fr auto 1fr',justifyContent:'space-between',alignItems:'center',gap:compact?8:10,minHeight:68}}>
 <a href="#top" aria-label="Tennessee home" style={{color:C.ink,textDecoration:'none',fontSize:'clamp(18px, 3.5vw, 24px)',fontWeight:800,letterSpacing:'-.065em',width:'fit-content'}}>Tennessee</a>
 {compact?<details id="mobile-navigation" ref={mobileMenu} style={{position:'relative'}} onKeyDown={e=>{if(e.key==='Escape'){closeMenu();mobileTrigger.current?.focus();}}}>
 <summary ref={mobileTrigger} style={{...btn,listStyle:'none',minHeight:36,boxSizing:'border-box',width:'max-content'}}>Menu <span aria-hidden="true">▾</span></summary>
 <div style={{...box,background:'#fff',position:'absolute',zIndex:1,right:0,top:46,minWidth:166,padding:6,boxShadow:'0 10px 24px #10182919',display:'grid',gap:3}}>
 <a href="#work" onClick={closeMenu} style={menuText}>Work</a><a href="#services" onClick={closeMenu} style={menuText}>Services</a><a href="#contact" onClick={closeMenu} style={{...menuText,color:C.blue}}>Contact ↗</a>
 </div></details>:<>
 <div style={{display:'flex',alignItems:'center',gap:4}}><a href="#work" style={menuText}>Work</a><a href="#services" style={menuText}>Services</a></div>
 <a href="#contact" style={{...btn,minHeight:40,justifySelf:'end',boxSizing:'border-box'}}>Contact <span aria-hidden="true">↗</span></a>
 </>}
 </nav></header>;
}
function PortfolioHero(){
 return <section id="top" aria-labelledby="hero-title" style={{...wrap,scrollMarginTop:72,paddingBlock:'clamp(44px, 8vw, 96px) clamp(33px, 6vw, 68px)'}}>
 <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:'clamp(24px, 5vw, 62px)'}}>
 <div style={{flex:'1.55 1 300px',maxWidth:630,minWidth:0}}>
 <p style={{...mono,margin:'0 0 16px'}}>Tennessee / Web3 community manager</p>
 <h1 id="hero-title" style={{...heading,fontSize:'clamp(2.9rem, 7.5vw, 6.25rem)',fontWeight:760,letterSpacing:'-.075em',lineHeight:'.97',margin:'0 0 16px'}}>I keep Web3 communities <span style={{color:C.blue}}>running.</span></h1>
 <p style={{...para,maxWidth:475,margin:'0 0 24px',fontSize:'clamp(16px, 2vw, 19px)'}}>I’m Tennessee. I’ve been active in Web3 since 2024. I moderate Telegram groups, support members day to day, and help crypto teams stay organized through launch week.</p>
 <div style={{display:'flex',gap:10,flexWrap:'wrap'}}><a style={action} href="#work">View selected work <span aria-hidden="true">↓</span></a><a style={btn} href="#contact">Work with me <span aria-hidden="true">↗</span></a></div>
 </div>
 <figure style={{flex:'1 1 240px',width:'100%',maxWidth:370,margin:0,background:'#f1f4f9',border:'1px solid '+C.line,borderRadius:12,overflow:'hidden'}}>
 <img src="./assets/tennessee.webp" width="640" height="640" alt="Tennessee’s illustrated black-and-white profile avatar" style={{display:'block',width:'100%',height:'auto',aspectRatio:'1 / 1',objectFit:'cover'}} fetchPriority="high"/>
 <figcaption style={{padding:'12px 15px',display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'}}><strong style={{fontSize:15,letterSpacing:'-.03em'}}>Tennessee</strong><span style={{...mono,fontSize:10}}>Telegram community work</span></figcaption>
 </figure></div>
 <div aria-label="Portfolio at a glance" style={{display:'flex',justifyContent:'space-between',gap:'8px 20px',flexWrap:'wrap',borderTop:'1px solid '+C.line,marginTop:'clamp(29px,5vw,56px)',paddingTop:13}}>
 <span style={{...mono,fontSize:11}}>40+ projects supported</span>
 <span style={{...mono,fontSize:11,color:C.muted}}>Moderation · Community operations · Launch support</span>
 </div></section>;
}
function NetworkLabel({id}){
 const network=projectLinks[id]?.network;
 return network?<span style={{background:C.tint,color:C.blue,borderRadius:5,fontSize:11,fontWeight:700,padding:'2px 6px',whiteSpace:'nowrap'}}>{network}</span>:null;
}
function SocialGlyph({label,monoColor=false}){
 const glyph=brandGlyphs[label];
 return <svg data-platform={glyph?.slug??'website'} aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" style={{display:'block',flexShrink:0}}>
 {glyph?<path fill={monoColor?'currentColor':glyph.fill} d={glyph.path}/>:<g fill="none" stroke="currentColor" strokeWidth="1.65"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M4.7 7.5h14.6M4.7 16.5h14.6"/></g>}
 </svg>;
}
const linkTile={display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:44,minHeight:44,boxSizing:'border-box',padding:7,border:'1px solid '+C.line,borderRadius:9,color:C.blue,background:'#f5f8fd',textDecoration:'none'};
function WorkLinks({id,name}){
 const links=projectLinks[id]?.links;
 if(!links?.length)return null;
 return <div role="group" aria-label={name+' project links'} style={{display:'flex',gap:'2px 5px',alignItems:'center',flexWrap:'wrap',marginTop:4}}>
 {links.map(([label,href])=><a key={label} aria-label={name+(label==='Website'?' website':' on '+label)} title={label} href={href} target="_blank" rel="noopener noreferrer" style={linkTile}><SocialGlyph label={label}/></a>)}
 </div>;
}
function GroupPreview({id,name,onExpand}){
 const preview=groupAvatar(id);
 const avatarStyle={width:60,height:60,display:'grid',placeItems:'center',flexShrink:0,borderRadius:11,background:C.tint,objectFit:'cover',boxSizing:'border-box'};
 return <a href={'./assets/evidence-full/'+id+'.webp'} aria-label={'Expand evidence for '+name} onClick={onExpand} style={{display:'flex',alignItems:'center',gap:11,minWidth:0,color:C.ink,textDecoration:'none',borderRadius:10,background:'#f6f8fc',padding:9}}>
 {preview?<img src={preview} data-group-avatar={id} alt="" width="60" height="60" loading="lazy" decoding="async" style={avatarStyle}/>:<span aria-hidden="true" style={{...avatarStyle,color:C.blue,fontWeight:800,fontSize:22}}>1%</span>}
 <div style={{minWidth:0}}><h3 style={{lineHeight:1.2,fontSize:17,letterSpacing:'-.03em',overflowWrap:'anywhere',margin:'0 0 3px'}}>{name}</h3>
 <span style={{fontSize:12,fontWeight:700,color:C.blue}}>{id==='mystery'?'Expand evidence · 2 images':'Expand evidence ↗'}</span></div>
 </a>;
}
export default function App(){
 const [selected,setSelected]=useState(null), [zoomed,setZoomed]=useState(false), [slideIndex,setSlideIndex]=useState(0);
 const dialog=useRef(null), previous=useRef(null), evidenceScroll=useRef(null);
 const slides=selected?evidenceSlides(selected.id,selected.name):[];
 const slide=slides[slideIndex]??slides[0];
 function moveSlide(index){setSlideIndex(index);setZoomed(false);evidenceScroll.current?.scrollTo(0,0);}
 useEffect(()=>{
  if(!window.IntersectionObserver||!Element.prototype.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.animate([{opacity:.6,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:430,easing:'ease-out'});observer.unobserve(entry.target)};}),{threshold:.14});
  document.querySelectorAll('[data-reveal]').forEach(node=>observer.observe(node));
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{if(selected&&!dialog.current.open){dialog.current.showModal();evidenceScroll.current?.scrollTo(0,0);}},[selected]);
 return <><PortfolioHeader/>
 <main id="main" tabIndex={-1}>
 <PortfolioHero/>
 <section id="work" style={{...wrap,scrollMarginTop:68,paddingBlock:'65px 75px',borderTop:'1px solid '+C.line}}>
 <div data-reveal style={{display:'flex',alignItems:'end',justifyContent:'space-between',gap:22,flexWrap:'wrap',marginBottom:23}}>
 <div><p style={mono}>01 / Community work</p><h2 style={heading}>Proof of work</h2></div>
 <p style={{...para,maxWidth:360,margin:0}}>Tap a project preview to expand the full Telegram screenshot and see the role. Member counts are historical snapshots, not growth claims.</p>
 </div>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:11}}>
 {samples.map(({id,name,role,members})=><article key={id} style={{...box,padding:13,display:'flex',flexDirection:'column'}}>
 <GroupPreview id={id} name={name} onExpand={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!dialog.current?.showModal)return;e.preventDefault();previous.current=e.currentTarget;setSlideIndex(0);setSelected({id,name,role,members});}}/>
 <p style={{...para,fontSize:13,margin:'10px 0 5px'}}>{role} · {new Intl.NumberFormat('en').format(members)} members <NetworkLabel id={id}/></p>
 {projectNotes[id]&&<p style={{...para,fontSize:13,margin:'0 0 5px'}}>{projectNotes[id]}</p>}
 <div style={{marginTop:'auto'}}><WorkLinks id={id} name={name}/></div>
 </article>)}
 </div>
 <p style={{...para,fontSize:13}}>Each sample shows the full Telegram screen as captured. The role labels don’t imply current access or project endorsement. Project links are transcribed from the screenshots.</p>
 <aside data-reveal id="public-profiles" aria-labelledby="profiles" style={{scrollMarginTop:72,borderTop:'1px solid '+C.line,marginTop:30,paddingTop:16}}>
 <h3 id="profiles" style={{margin:'0 0 5px'}}>Public profiles</h3>
 <p style={{...para,margin:'0 0 12px',fontSize:14}}>Open Tennessee’s profile directly on Telegram or X.</p>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,250px),1fr))',gap:12,maxWidth:800}}>
 {profiles.map(({name,asset,href,handle,width,height})=><a href={href} key={name} rel="noopener noreferrer" target="_blank" aria-label={'Open Tennessee’s '+name+' profile, '+handle} style={{...box,padding:11,color:C.ink,display:'flex',flexDirection:'column',gap:10,textDecoration:'none',minWidth:0,background:'#fcfdff'}}>
 <div style={{display:'flex',alignItems:'center',gap:9,minWidth:0}}>
 <img src={'./assets/profile-avatar-'+asset+'.webp'} alt="" width="54" height="54" loading="lazy" decoding="async" style={{display:'block',borderRadius:'50%',objectFit:'cover',flexShrink:0,background:C.tint}}/>
 <div style={{minWidth:0,flex:1}}><strong style={{display:'block',lineHeight:1.3}}>Tennessee</strong><span style={{...para,fontSize:13,overflowWrap:'anywhere'}}>{handle}</span></div>
 <span style={{background:C.tint,borderRadius:8,padding:8}}><SocialGlyph label={name}/></span>
 </div>
 <img src={'./assets/profile-'+asset+'.webp'} width={width} height={height} loading="lazy" decoding="async" alt={name==='X'?'Public X bio: Degen, community manager and management service.':'Public Telegram bio: Degen, available for moderation services.'} style={{width:'100%',height:'auto',display:'block',borderRadius:7}}/>
 <span style={{display:'block',padding:'2px 0',marginTop:'auto',fontSize:14,fontWeight:750,color:C.blue}}>{'Open '+name+' profile'} <span aria-hidden="true">↗</span></span>
 </a>)}</div></aside>
 </section>
 <section id="services" data-reveal style={{scrollMarginTop:68,background:C.tint,borderBlock:'1px solid '+C.line,paddingBlock:60}}>
 <div style={wrap}><p style={mono}>02 / Available for</p><h2 style={heading}>How I can help</h2>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,230px),1fr))',gap:18,marginTop:25}}>
 {services.map(([title,info],i)=><article key={title} style={{borderTop:'2px solid #a8b9dc',paddingTop:14}}><span style={mono}>0{i+1}</span><h3 style={{letterSpacing:'-.035em',margin:'7px 0'}}>{title}</h3><p style={para}>{info}</p></article>)}</div></div>
 </section>
 <section id="contact" data-reveal style={{...wrap,scrollMarginTop:68,paddingBlock:65}}>
 <p style={mono}>03 / Contact</p><h2 style={heading}>Let’s talk</h2><p style={{...para,maxWidth:390}}>Tell me what you’re building, where your community hangs out, and what you need help with.</p>
 <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{profiles.map((p,i)=><a key={p.name} href={p.href} style={i===0?action:btn}><SocialGlyph label={p.name} monoColor={i===0}/>{i===0?'Message on Telegram':'Find me on X'}</a>)}</div>
 </section></main>
 <footer style={{...wrap,borderTop:'1px solid '+C.line,display:'flex',justifyContent:'space-between',gap:10,paddingBlock:22}}><span style={mono}>Tennessee / Portfolio</span><a href="#top" style={{color:C.blue,fontSize:14}}>Back to top ↑</a></footer>
 <dialog ref={dialog} aria-labelledby="evidence-title" onClose={()=>{setSelected(null);setSlideIndex(0);setZoomed(false);previous.current?.focus()}} style={{...box,width:'min(820px, calc(100% - 24px))',maxHeight:'calc(100dvh - 24px)',padding:'clamp(8px, 2.5vw, 20px)',overflow:'hidden',color:C.ink}}>
 {selected&&<div style={{display:'flex',flexDirection:'column',gap:8,maxHeight:'calc(100dvh - 70px)'}}>
 <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',gap:10}}>
 <div><h2 id="evidence-title" style={{fontSize:'clamp(18px, 4vw, 24px)',lineHeight:1.15,margin:'2px 0 5px'}}>{selected.name}</h2>
 <p style={{...para,fontSize:13,margin:0}}>{selected.role} · {new Intl.NumberFormat('en').format(selected.members)} members <NetworkLabel id={selected.id}/></p></div>
 <form method="dialog" style={{margin:0,flexShrink:0}}><button style={btn} aria-label="Close evidence">Close ×</button></form></div>
 <div aria-label="Evidence image options" role="group" style={{display:'flex',gap:8,flexWrap:'wrap'}}>
 <button type="button" style={btn} aria-controls="evidence-scroll" aria-pressed={zoomed} onClick={()=>{setZoomed(x=>!x);evidenceScroll.current?.scrollTo(0,0);}}>{zoomed?'Fit screenshot':'Zoom in'}</button>
 <a href={slide.path} target="_blank" rel="noopener noreferrer" style={btn}>Open full size ↗</a>
 </div>
 <WorkLinks id={selected.id} name={selected.name}/>
 {slides.length>1&&<div role="group" aria-label="Evidence images" style={{display:'flex',gap:6,alignItems:'center',flexWrap:'wrap'}}>
 <button type="button" style={{...btn,minHeight:34}} onClick={()=>moveSlide((slideIndex+1)%slides.length)}>{slideIndex===0?'Next image →':'← Previous image'}</button>
 <span role="status" style={{...para,fontSize:13}}>{slideIndex+1} of {slides.length} · {slide.label}</span>
 </div>}
 {slide.note&&<p style={{...para,fontSize:12,margin:0}}>{slide.note}</p>}
 <div ref={evidenceScroll} id="evidence-scroll" role="region" aria-label="Full Telegram evidence screenshot" tabIndex={zoomed?0:undefined} style={{flex:'1 1 auto',minHeight:0,overflow:'auto',background:'#eef3ff',borderRadius:7,overscrollBehavior:'contain'}}>
 <img src={slide.path} alt={slide.alt} style={zoomed?{width:'max(100%, 700px)',height:'auto',maxWidth:'none',display:'block'}:{width:'100%',height:'auto',maxHeight:'min(69dvh, 780px)',objectFit:'contain',display:'block'}}/>
 </div></div>}
 </dialog></>;
}