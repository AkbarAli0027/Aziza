import {useEffect,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {Heart} from 'lucide-react'
import {Burst} from './Effects'
export default function InteractiveHeartSection(){
 const [step,setStep]=useState(0)
 useEffect(()=>{if(step!==1)return;const t=setTimeout(()=>setStep(2),2200);return()=>clearTimeout(t)},[step])
 return <section className="ask">
  <h2>Азиза, санга битта саволим бор...</h2>
  <button className={`heart s${step}`} onClick={()=>setStep(s=>s||1)} aria-label="Юракни босинг">
   {[0,1,2,3,4,5].map(i=><Heart key={i} style={{'--z':i}} fill="currentColor" strokeWidth={.3}/>)}
  </button>
  {step===2&&<Burst/>}
  <div className="answer" aria-live="polite"><AnimatePresence mode="wait">
   {step>0&&<motion.p key={step} initial={{opacity:0,y:20,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0}} transition={{duration:.8}}>{step===1?'Биласанми, мани энг кота омадим нима?':'Бу — сани учратганим, Азиза. ❤️'}</motion.p>}
  </AnimatePresence></div>
 </section>
}
