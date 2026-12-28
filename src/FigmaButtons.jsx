import React, {useEffect,useRef} from 'react';
import './figma-buttons.css';

// Native buttons keep keyboard activation and the pointer hit area stable.
export function ExploreFill({label='Explore MS Series',state='Interactive',disabled=false,onClick}) {
  return <button type="button" className="figma-button figma-fill" data-state={state} disabled={disabled} onClick={onClick}>
    <span className="figma-fill-body"><span className="figma-fill-origin" aria-hidden="true"/><span className="figma-fill-label">{label}</span></span>
  </button>;
}
export function OutlineTrace({label='Explore MS Series',state='Interactive',disabled=false,onClick}) {
  return <button type="button" className="figma-button figma-trace" data-state={state} disabled={disabled} onClick={onClick}>
    <span className="figma-trace-body">
      <span>{label}</span>
      <span className="figma-outline" aria-hidden="true">{[1,2,3,4].map(n=><span className={'figma-quarter q'+n} key={n}><span/></span>)}</span>
    </span>
  </button>;
}
export function SlidingUnderline({label='Explore MS Series',state='Interactive',disabled=false,onClick}) {
  const underline=useRef(null), animation=useRef(null), inside=useRef(false), focused=useRef(false), generation=useRef(0);
  const interactive=state==='Interactive';
  const isActive=()=>inside.current||focused.current;
  const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cancel(){generation.current++;animation.current?.cancel();animation.current=null;}
  function place(x){if(underline.current)underline.current.style.transform='translateX('+x+'%)';}
  async function slide(to,duration,from) {
    const el=underline.current;if(!el)return false;
    const start=from!==undefined?'translateX('+from+'%)':getComputedStyle(el).transform;
    cancel();const token=generation.current;place(to);
    if(reduce())return true;
    const a=el.animate([{transform:start},{transform:'translateX('+to+'%)'}],{duration,easing:'ease-out',fill:'none'});
    animation.current=a;
    try{await a.finished;}catch{return false;}
    if(token!==generation.current)return false;
    animation.current=null;return true;
  }
  function enter(){if(interactive&&!disabled){cancel();place(-100);void slide(0,280,-100);}}
  async function leave(){if(interactive&&!disabled){if(await slide(100,240))place(-100);}}
  async function click(e){if(interactive&&!disabled){
    if(isActive()){
      if(await slide(100,160)){place(-100);if(isActive())void slide(0,280,-100);}
    }else{cancel();place(-100);if(await slide(0,280,-100)&&!isActive())void leave();}
  }onClick?.(e);}
  useEffect(()=>{cancel();inside.current=false;focused.current=false;place(state==='Hover'?0:state==='Leave'||state==='Click out'?100:-100);return cancel;},[state,disabled]);
  return <button type="button" className="figma-link" disabled={disabled} onClick={click} onPointerEnter={e=>{if(e.pointerType!=='touch'){const before=isActive();inside.current=true;if(!before)enter();}}} onPointerLeave={()=>{inside.current=false;if(!isActive())void leave();}} onFocus={e=>{if(e.currentTarget.matches(':focus-visible')){const before=isActive();focused.current=true;if(!before)enter();}}} onBlur={()=>{focused.current=false;if(!isActive())void leave();}}>
    <span>{label}</span><span className="figma-underline" ref={underline} aria-hidden="true"/>
  </button>;
}
