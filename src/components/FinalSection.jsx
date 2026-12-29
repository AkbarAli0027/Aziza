import {motion} from 'framer-motion'
import {FloatingPetals} from './Effects'
const Reveal=({children,className})=><motion.p className={className} initial={{opacity:0,y:30,filter:'blur(10px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.9}} transition={{duration:2}}>{children}</motion.p>
export default function FinalSection(){
 return <section className="final">
  <FloatingPetals count={20}/>
  <Reveal className="bigA">A</Reveal>
  <Reveal>Азиза, бу дунёда қанча гўзал нарсалар бўлмасин, мен учун энг гўзали — бу сенсан.</Reveal>
  <Reveal>Ҳар доим табассум қил. Чунки сани кулушинг жудаям ярашади... ❤️</Reveal>
  <Reveal className="sign">Сен учун, Азиза. Бутун қалбим билан. 🌹</Reveal>
 </section>
}
