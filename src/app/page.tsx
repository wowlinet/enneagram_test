'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowRight, Check, Clock3, FileText, ListChecks, Plus, ShieldCheck, Sunrise, X } from 'lucide-react'
import { personalityTypes } from '@/data/personality-types'
import s from './home.module.css'

import { palette, Start, SymbolArt } from '@/components/Design'

const steps = [
  ['Answer 45 questions', 'Rate how much each statement sounds like you on an ordinary day. Go with your first instinct.'],
  ['Read your free report', 'See your closest match, compare all nine scores, and explore your strengths and growth areas.'],
  ['Explore a deeper reading', 'Preview how a professional report connects your type to relationships, work, and daily decisions.'],
]
const faq = [
  ['Is the Enneagram test free?', 'Yes. You can take the full test and read your basic report without an account or credit card. The professional report is an optional paid upgrade, currently available to preview.'],
  ['What does my type mean?', 'Your type describes a pattern of motivations that may help explain your choices. Use it as a starting point for reflection. This test does not provide a clinical diagnosis.'],
  ['What if two types score almost the same?', 'Read both descriptions and compare the reasons behind your actions. For example, you might help a colleague because you value connection or because you feel responsible for the outcome.'],
  ['Where are my results saved?', 'Your answers and results are saved in this browser. Bookmark your results page to return on the same device. Clearing site data will remove them.'],
]

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null)
  const [pro, setPro] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const type = personalityTypes[selected ?? 1]
  function preview(index: number | null, professional = false) {
    setSelected(index)
    setPro(professional)
    dialog.current?.showModal()
  }

  return <div className={s.home}>
    <section className={s.hero}>
      <Image className={s.art} src="/reflection.webp" alt="" width={1536} height={1024} priority unoptimized/>
      <div className={s.wrap}>
        <div className={s.label}><Sunrise size={25} strokeWidth={1.6}/> Free Enneagram Test</div>
        <h1>Discover your<br/>Enneagram <em>type</em></h1>
        <p>Understand what drives you, how you connect with others, and where you can grow. Get your personalized report for free.</p>
        <div className={s.actions}><Start/><button onClick={()=>preview(null)}><FileText size={19}/>View sample report</button></div>
        <div className={s.facts}><span><Clock3/>5–10 minutes</span><span><ListChecks/>45 questions</span><span><ShieldCheck/>No sign-up</span></div>
      </div>
    </section>

    <section id="types" className={s.types}>
      <div className={s.wrap}>
        <h2>Explore the nine types</h2>
        <div className={s.grid}>
          {personalityTypes.map((item,i)=><button key={item.type_number} style={{color:palette[i]}} onClick={()=>preview(i)}>
            <SymbolArt index={i}/><small>Type {i+1}</small><strong>{item.title.slice(4)}</strong>
          </button>)}
        </div>
      </div>
    </section>

    <section id="how" className={s.how}>
      <div className={s.wrap}>
        <h2>How it works</h2>
        <div className={s.steps}>{steps.map(([title,body],i)=><div key={title}><small>0{i+1}</small><h3>{title}</h3><p>{body}</p></div>)}</div>
        <Start/>
      </div>
    </section>

    <section id="reports" className={s.reports}>
      <h2>Inside your report</h2>
      <div className={s.cards}>
        {[['Your closest type and motivation','Your scores across all nine types','Personal strengths and growth areas'],['Everything in the basic report','Patterns in relationships and at work','A guided practice plan for your type']].map((items,i)=>
          <article key={i}><small>{i ? 'Paid upgrade · Preview' : 'Free with your test'}</small>
            <h3>{i ? 'Professional' : 'Basic'} report</h3>
            {items.map(item=><p key={item}><Check size={18}/>{item}</p>)}
            <button onClick={()=>preview(null,!!i)}>View {i ? 'professional' : 'basic'} sample <ArrowRight size={18}/></button>
          </article>)}
      </div>
    </section>

    <section id="faq" className={s.faq}>
      <h2>Frequently asked questions</h2>
      {faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}
    </section>
    <dialog ref={dialog} className={s.modal} aria-labelledby="preview-title" onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <article>
        <button className={s.close} aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
        <small>{selected === null ? 'Sample report · ' : ''}Type {type.type_number}</small>
        <h2 id="preview-title">{type.title}</h2>
        {selected === null && <div className={s.toggle}>
          {['Basic · Free','Professional · Paid'].map((name,i)=><button key={name} aria-pressed={pro===!!i} onClick={()=>setPro(!!i)}>{name}</button>)}
        </div>}
        {pro ? <>
          <h4>Relationships</h4><p>You may say yes to feel close to someone, then feel hurt when they miss your own needs. Try making one request as clearly as you would offer help.</p>
          <h4>At work</h4><p>When a teammate falls behind, ask “Would you like a sounding board or a hand with the task?” Give them room to choose before taking on extra work.</p>
          <h4>This week’s practice</h4><p>Pause before your next three favors. Write down what you want to give and what you hope to receive. At the end of the week, notice which offers left you energized.</p>
        </> : <>
          <p>{type.description}</p>
          {selected===null && <div className={s.chart}>{[14,24,18,12,9,16,13,10,19].map((score,i)=><div key={i}><span>{score}</span><i style={{height:score*2.5}}/>{i+1}</div>)}</div>}
          <h4>Strengths</h4><p>{type.strengths.slice(0,2).join(' · ')}</p>
          <h4>Growth areas</h4><p>{type.growth_areas.slice(0,2).join(' · ')}</p>
        </>}
        <Start/>
      </article>
    </dialog>
  </div>
}
