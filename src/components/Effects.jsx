import {useEffect,useRef} from 'react'
export function FloatingPetals({count=14}){
 return <div className="petals" aria-hidden>{Array.from({length:count},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${-i*1.7}s`,animationDuration:`${11+(i%5)*2}s`,scale:`${.5+(i%4)*.22}`}}/>)}</div>
}
export function ParticleBackground(){
 const ref=useRef()
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const c=ref.current,x=c.getContext('2d');let id
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size)
  const p=Array.from({length:55},()=>[Math.random(),Math.random(),Math.random()*1.6+.4])
  const draw=t=>{x.clearRect(0,0,c.width,c.height);p.forEach(([a,b,r],i)=>{x.globalAlpha=.25+.55*Math.abs(Math.sin(t/900+i));x.fillStyle=i%3?'#D8B477':'#F5A3BD';x.beginPath();x.arc(a*c.width,((b-t*r/90000)%1+1)%1*c.height,r,0,7);x.fill()});id=requestAnimationFrame(draw)}
  id=requestAnimationFrame(draw)
  const move=e=>{document.documentElement.style.setProperty('--mx',e.clientX+'px');document.documentElement.style.setProperty('--my',e.clientY+'px')}
  addEventListener('pointermove',move)
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move)}
 },[])
 return <><canvas ref={ref} className="dust"/><div className="glow"/></>
}
export function Burst(){
 return <div className="burst" aria-hidden>{Array.from({length:80},(_,i)=>{const t=i/80*Math.PI*2,k=1+(i%3)*.12
  return <i key={i} style={{'--x':`${16*Math.sin(t)**3*k*2.3}vmin`,'--y':`${-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*k*2.3}vmin`}}/>})}</div>
}
