import {useState} from 'react'
import {motion} from 'framer-motion'
import {Burst,FloatingPetals} from './Effects'
export default function OpeningScreen({onOpen}){
 const [go,setGo]=useState(false)
 const open=()=>{setGo(true);setTimeout(onOpen,1900)}
 return <motion.div className="opening" exit={{opacity:0,filter:'blur(12px)'}} transition={{duration:1.3}}>
  <FloatingPetals/>
  <motion.h1 className="bigA" initial={{opacity:0,scale:.85}} animate={go?{opacity:0,scale:1.6,filter:'blur(18px)'}:{opacity:1,scale:1}} transition={{duration:1.8}}>A</motion.h1>
  <motion.p initial={{opacity:0,y:14}} animate={{opacity:go?0:1,y:0}} transition={{delay:go?0:1.2,duration:1.2}}>Бу фақат сан учун...</motion.p>
  <motion.button className="btn" disabled={go} onClick={open} initial={{opacity:0}} animate={{opacity:go?0:1}} transition={{delay:go?0:2.6,duration:1}}>Сюрпризни очиш</motion.button>
  {go&&<Burst/>}
 </motion.div>
}
