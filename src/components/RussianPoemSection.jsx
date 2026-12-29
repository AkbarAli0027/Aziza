import {motion} from 'framer-motion'
import {poem} from '../content'
const char={hide:{opacity:0,y:14,filter:'blur(8px)'},show:{opacity:1,y:0,filter:'blur(0px)'}}
function Line({text,mark,finale}){
 const from=mark?text.indexOf(mark):-1,to=from+(mark?.length||0);let n=0
 return <motion.p className={finale?'line finale':'line'} aria-label={text} initial="hide" whileInView="show" viewport={{once:true,amount:.8}} transition={{staggerChildren:.035}}>
  {text.split(' ').map((w,i)=>{const s=n;n+=w.length+1
   return <span key={i} aria-hidden><span className="word">{[...w].map((c,j)=><motion.span key={j} variants={char} transition={{duration:.7}} className={from>=0&&s+j>=from&&s+j<to?'hl':''}>{c}</motion.span>)}</span> </span>})}
 </motion.p>
}
export default function RussianPoemSection(){
 return <section className="poem" lang="ru">
  {poem.map(([t,m],i)=><div className="stanza" key={i}><Line text={t} mark={m} finale={i>3}/></div>)}
  <motion.svg className="rose" viewBox="0 0 100 160" initial="hide" whileInView="show" viewport={{once:true}}>
   {['M50 45c-9-2-9-14 2-13 14 2 10 24-5 22-20-3-18-35 7-34 28 2 28 48-3 52-30 3-44-24-28-47','M24 24c8-20 48-24 60 0 8 34-12 52-33 52S14 58 23 25','M50 77c4 25-4 50 2 80','M50 115c-10-18-25-18-33-14 6 15 20 20 33 14','M51 132c8-18 22-20 32-17-5 15-18 22-32 17'].map((d,i)=><motion.path key={i} d={d} variants={{hide:{pathLength:0,opacity:0},show:{pathLength:1,opacity:1}}} transition={{duration:2,delay:i*.4}}/>)}
  </motion.svg>
 </section>
}
