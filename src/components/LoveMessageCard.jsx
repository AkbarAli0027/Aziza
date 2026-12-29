const deco={1:['🌹',1],2:['♥',12],3:['✦',24],6:['',10],10:['♥',1]}
export default function LoveMessageCard({n,text,last}){
 const v=last?10:n
 const [sym,count]=deco[v]||['',0]
 return <article className={`card c${v}`} tabIndex={0}>
  <div className="deco" aria-hidden>{Array.from({length:count},(_,i)=><i key={i} style={{left:`${(i*41+7)%95}%`,top:`${(i*29+9)%90}%`,animationDelay:`${-i*.6}s`}}>{sym}</i>)}</div>
  <span className="num">{n}</span><blockquote>{text}</blockquote>
 </article>
}
