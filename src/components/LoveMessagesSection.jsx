import {useEffect,useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {letters} from '../content'
import LoveMessageCard from './LoveMessageCard'
gsap.registerPlugin(ScrollTrigger)
export default function LoveMessagesSection(){
 const ref=useRef()
 useEffect(()=>{
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.utils.toArray('.card',ref.current).forEach((el,i)=>gsap.from(el,{opacity:0,y:70,rotateX:12,rotateZ:i%2?1.5:-1.5,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}))
  })
  return()=>mm.revert()
 },[])
 return <section className="letters" ref={ref}>
  <h2>Энди эса... қалбимдиги гаплар санга, Азиза ❤️</h2>
  <p className="sub">Балки бу гапларнинг ҳаммасини этиб беришга сўзларим етмас, лекин сан учун ёздим...</p>
  {letters.map((t,i)=><LoveMessageCard key={i} n={i+1} last={i===letters.length-1} text={t}/>)}
 </section>
}
