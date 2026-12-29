import {useEffect,useState} from 'react'
import {AnimatePresence,MotionConfig,motion} from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import OpeningScreen from './components/OpeningScreen'
import RussianPoemSection from './components/RussianPoemSection'
import LoveMessagesSection from './components/LoveMessagesSection'
import InteractiveHeartSection from './components/InteractiveHeartSection'
import FinalSection from './components/FinalSection'
import {ParticleBackground} from './components/Effects'
export default function App(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{
  if(!open||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update)
  const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick)
  return()=>{gsap.ticker.remove(tick);lenis.destroy()}
 },[open])
 return <MotionConfig reducedMotion="user">
  <ParticleBackground/>
  <AnimatePresence mode="wait">
   {!open?<OpeningScreen key="o" onOpen={()=>{scrollTo(0,0);setOpen(true)}}/>:
   <motion.main key="m" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1.6}}>
    <RussianPoemSection/><LoveMessagesSection/><InteractiveHeartSection/><FinalSection/>
   </motion.main>}
  </AnimatePresence>
 </MotionConfig>
}
