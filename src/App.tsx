import {useEffect,useState,useRef} from 'react'
import type {FormEvent,MouseEvent} from 'react'
import './App.css'

const WA='https://wa.me/5561991782199'
const GH='https://github.com/Karen-RB27'
const IG='https://www.instagram.com/kbsolutions.dev/'
const LI='https://www.linkedin.com/in/karen-rocha-716aa8302'

const nav=[['Início','inicio'],['Sobre','sobre'],['Serviços','servicos'],['Projetos','projetos'],['Tecnologias','tecnologias'],['Contato','contato']]
const services=[
  ['01','Sistemas personalizados','Software que se adapta à rotina do seu negócio.','⌘'],
  ['02','Sistemas web','Plataformas acessíveis, modernas e responsivas.','▤'],
  ['03','Aplicações para celular','Experiências digitais na palma da mão.','▯'],
  ['04','Automação','Menos tarefas repetitivas, mais tempo para o essencial.','↻'],
  ['05','Sites profissionais','Presença digital funcional e autêntica.','↗'],
  ['06','Dados e integrações','Organize informações e conecte ferramentas.','◇'],
  ['07','Suporte e evolução','Melhorias conforme o escopo contratado.','+']
]
const projects=[
  {name:'CDC Finanças',type:'Sistemas',desc:'Projeto relacionado à organização e ao acompanhamento de informações financeiras.',art:'finance',goal:'Facilitar a visualização e a organização de informações financeiras.'},
  {name:'Pokédex',type:'Aplicações',desc:'Aplicação interativa inspirada no universo Pokémon.',art:'dex',goal:'Explorar informações em uma interface digital interativa.'},
  {name:'Biscoito da Sorte',type:'Criativos',desc:'Experiência interativa inspirada em mensagens da sorte.',art:'fortune',goal:'Criar uma experiência simples, leve e divertida.'},
  {name:'Folha de Ponto',type:'Sistemas',desc:'Projeto voltado à organização de registros de jornada de trabalho.',art:'clock',goal:'Facilitar a organização e o acompanhamento de jornadas.'}
]
const stack=[
  ['01 / LÓGICA E SERVIDORES',['Java','Spring Boot','C#','ASP.NET Core','Python']],
  ['02 / INTERFACES',['React','TypeScript','JavaScript']],
  ['03 / APLICATIVOS',['React Native','Flutter']],
  ['04 / INOVAÇÃO',['Inteligência Artificial','Automação']]
] as const
const steps=[
  ['Entendimento','Conhecer o problema.'],
  ['Planejamento','Definir escopo e prioridades.'],
  ['Desenvolvimento','Transformar ideias em código.'],
  ['Testes','Validar funcionalidades.'],
  ['Entrega','Orientar a utilização.'],
  ['Evolução','Melhorar conforme o escopo.']
]
const roles=['Desenvolvedora de ponta a ponta','Desenvolvedora de Software','Criadora de soluções digitais']

function Art({kind}:{kind:string}){
  if(kind==='finance') return <div className="cover-design finance-design" aria-hidden="true"><div className="cover-word">FINANÇAS</div><div className="finance-panel"><div className="mini-heading">Visão financeira <span>✦</span></div><div className="finance-bars">{[30,52,42,70,58,88,100].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div><div className="mini-footer">Organização • Planejamento</div></div><div className="finance-coin">R$</div></div>
  if(kind==='dex') return <div className="cover-design dex-design" aria-hidden="true"><div className="cover-word">EXPLORAR</div><div className="dex-device"><div className="dex-light"/><div className="dex-screen"><div className="dex-ball"><i/></div></div><div className="dex-controls"><b>✚</b><span>● ●</span></div></div><div className="dex-tag">CATÁLOGO DIGITAL<br/><b>Descubra.</b></div></div>
  if(kind==='fortune') return <div className="cover-design fortune-design" aria-hidden="true"><div className="cover-word">SORTE</div><svg className="fortune-cookie" viewBox="0 0 260 180"><defs><linearGradient id="cookieShade" x1="0" y1="0" x2=".5" y2="1"><stop stopColor="#ffdcaa"/><stop offset=".52" stopColor="#c48a57"/><stop offset="1" stopColor="#75402f"/></linearGradient></defs><path d="M28 98C16 28 86 12 130 58C174 12 244 28 232 98C225 146 169 160 130 112C91 160 35 146 28 98Z" fill="url(#cookieShade)" stroke="#eac095" strokeWidth="2"/><path d="M130 58Q111 91 130 112" fill="none" stroke="#75402f" strokeWidth="5"/><path d="M47 84Q62 43 105 60M157 60Q206 43 215 84" fill="none" stroke="#ffe3b8" strokeWidth="3" opacity=".5"/></svg><div className="fortune-paper">Grandes ideias começam<br/>com pequenos passos. ✦</div><span className="fortune-star">✧</span></div>
  return <div className="cover-design clock-design" aria-hidden="true"><div className="cover-word">TEMPO</div><div className="time-watch"><div className="watch-face">{Array.from({length:12},(_,i)=><i key={i} style={{transform:`rotate(${i*30}deg)`}}/>)}<b/><em/><span/></div></div><div className="time-ticket"><small>JORNADA DE TRABALHO</small><strong>Organização</strong><span>✓ Registro de ponto</span></div></div>
}
export default function App(){
  const [menu,setMenu]=useState(false)
  const [active,setActive]=useState('inicio')
  const [progress,setProgress]=useState(0)
  const [role,setRole]=useState(0)
  const [filter,setFilter]=useState('Todos')
  const [selected,setSelected]=useState<typeof projects[number]|null>(null)
  const [problem,setProblem]=useState(0)
  const dialog=useRef<HTMLDialogElement>(null)

  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer=reduced?undefined:window.setInterval(()=>setRole(r=>(r+1)%roles.length),3000)
    const update=()=>{
      const max=document.documentElement.scrollHeight-innerHeight
      setProgress(max>0?scrollY/max:0)
      let id='inicio'
      nav.forEach(([,key])=>{ if((document.getElementById(key)?.getBoundingClientRect().top??Infinity)<170) id=key })
      setActive(id)
    }
    update()
    addEventListener('scroll',update,{passive:true})
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target) } }),{threshold:.08})
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
    return()=>{ clearInterval(timer); removeEventListener('scroll',update); observer.disconnect() }
  },[])

  useEffect(()=>{ if(selected && !dialog.current?.open) dialog.current?.showModal() },[selected])

  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const d=new FormData(e.currentTarget)
    window.open(WA+'?text='+encodeURIComponent(`Olá, KB SOLUTIONS! Sou ${d.get('nome')}.\nEmpresa: ${d.get('empresa')||'Não informada'}\nServiço: ${d.get('servico')}\nNecessidade: ${d.get('mensagem')}`),'_blank','noopener,noreferrer')
  }

  function glow(e:MouseEvent<HTMLElement>){
    const r=e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`)
    e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`)
  }

  const problems=[
    ['Processos manuais','Automação de tarefas'],
    ['Informações desorganizadas','Sistemas de gestão'],
    ['Sistemas desconectados','Integrações personalizadas'],
    ['Falta de controle','Painéis e relatórios'],
    ['Necessidades específicas','Software sob medida']
  ]

  return <>
    <a className="skip" href="#inicio">Pular para conteúdo</a>
    <header>
      <div className="progress" style={{width:`${progress*100}%`}}/>
      <div className="nav wrap">
        <a href="#inicio" className="brand"><img src="/logo.png" alt="KB SOLUTIONS"/><b>KB<span>.</span> SOLUTIONS</b></a>
        <button className="menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="navigation">{menu?'Fechar ×':'Menu ☰'}</button>
        <nav id="navigation" className={menu?'open':''}>{nav.map(([label,id])=><a key={id} className={active===id?'active':''} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      </div>
    </header>

    <main>
      <section id="inicio" className="hero" onMouseMove={glow}>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><i/> ESTÚDIO INDEPENDENTE DE SOFTWARE <span> / BR</span></div>
            <h1>Ideias em<br/>código<span>.</span><br/><em>Soluções</em><br/>na prática<span>.</span></h1>
            <div className="role" key={role}>{roles[role]} <span>_</span></div>
            <p>Olá, sou <strong>Karen Rocha Brigagão.</strong> Desenvolvo sistemas e aplicações sob medida pela KB SOLUTIONS, unindo tecnologia e necessidades reais.</p>
            <div className="actions">
              <a className="button primary" href="#projetos">Explore meus projetos <b>↗</b></a>
              <a className="button ghost" href="#contato">Conte seu desafio <b>→</b></a>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-meta"><span>FIGURA 01 — IDENTIDADE</span><span>16° S / GO</span></div>
            <div className="orbit o1"/><div className="orbit o2"/><div className="orbit o3"/>
            <div className="logo-disc"><img src="/logo.png" alt="Logo oficial KB SOLUTIONS"/></div>
            <div className="float-code">
              <div><i/><i/><i/><small>solucao.ts</small></div>
              <code><span>const</span> ideia = {'{'}<br/> &nbsp;foco: <b>'seu negócio'</b>,<br/> &nbsp;construir: <span>true</span><br/>{'}'};</code>
            </div>
            <div className="float-label">✳ &nbsp; PENSAR. DESENVOLVER. TRANSFORMAR.</div>
            <div className="art-bottom">DESENVOLVIMENTO INDEPENDENTE <span>↗</span></div>
          </div>
        </div>
        <div className="wrap hero-foot"><span>VALPARAÍSO DE GOIÁS · BRASIL</span><a href="#sobre">EXPLORAR ↓</a><div><a href={GH}>GitHub ↗</a><a href={LI}>LinkedIn ↗</a><a href={IG}>Instagram ↗</a></div></div>
      </section>

      <div className="marquee" aria-hidden="true"><div>{Array.from({length:2},(_,i)=><span key={i}>SOFTWARE SOB MEDIDA <b>✳</b> DESENVOLVIMENTO COMPLETO <b>✳</b> WEB E APLICATIVOS <b>✳</b> AUTOMAÇÃO <b>✳</b> </span>)}</div></div>

      <section id="sobre" className="wrap section reveal">
        <div className="kicker">01 / IDENTIDADE</div>
        <div className="about">
          <div className="identity">
            <div className="identity-top">DESENVOLVEDORA / GO · BR</div>
            <div className="initials">KR<span>.</span></div>
            <div className="identity-bottom">KAREN ROCHA BRIGAGÃO <span>↗</span></div>
          </div>
          <div>
            <h2>Prazer, eu sou<br/>a <em>Karen.</em></h2>
            <p>Desenvolvedora de software de sistemas web e aplicativos e responsável pela KB SOLUTIONS. Acredito que a tecnologia deve simplificar processos e criar novas possibilidades.</p>
            <p>Minha trajetória reúne suporte de TI, atividades administrativas na área tecnológica, experiência como profissional em treinamento e projetos pessoais.</p>
            <div className="signature">Karen Rocha <span> / desenvolvedora de software</span></div>
          </div>
        </div>
        <div className="timeline">{[['Secretaria de Educação','Estágio em suporte de TI'],['AV TECH','Treinamento profissional em tecnologia'],['CIOPS','Administrativo de TI'],['KB SOLUTIONS','Projetos e soluções digitais']].map(([a,b],i)=><div key={a}><small>0{i+1} /</small><h3>{a}</h3><p>{b}</p></div>)}</div>
      </section>

      <section className="manifesto">
        <div className="wrap reveal">
          <div className="kicker">02 / KB SOLUTIONS</div>
          <h2>Seu negócio não precisa se adaptar ao sistema<span>.</span><br/><em>O sistema precisa se adaptar ao seu negócio.</em></h2>
          <p>Uma empresa independente de tecnologia, com atendimento direto, comunicação clara e desenvolvimento personalizado.</p>
        </div>
      </section>

      <section id="servicos" className="wrap section reveal">
        <div className="kicker">03 / SERVIÇOS</div>
        <div className="section-title">
          <h2>O que podemos<br/><em>construir juntos?</em></h2>
          <p>Da primeira ideia à evolução da solução. Tecnologia alinhada às suas necessidades.</p>
        </div>
        <div className="bento">{services.map(([n,t,d,s],i)=><a key={n} className={'service service-'+i} href={WA+'?text='+encodeURIComponent('Olá! Gostaria de conversar sobre '+t)} target="_blank" rel="noreferrer" onMouseMove={glow}><div className="service-top"><small>{n} / SERVIÇO</small><span>↗</span></div><div className="service-symbol">{s}</div><h3>{t}</h3><p>{d}</p></a>)}</div>
        <div className="problem">
          <div>
            <div className="kicker">DO PROBLEMA À SOLUÇÃO</div>
            <h3>O que precisa melhorar?</h3>
            {problems.map(([p],i)=><button key={p} className={problem===i?'chosen':''} onClick={()=>setProblem(i)} aria-pressed={problem===i}>{p}<span>→</span></button>)}
          </div>
          <div className="answer" key={problem}><small>UMA POSSIBILIDADE</small><div>↗</div><h3>{problems[problem][1]}</h3><a href="#contato">Vamos conversar →</a></div>
        </div>
      </section>

      <section id="projetos" className="project-section">
        <div className="wrap section reveal">
          <div className="kicker">04 / PROJETOS</div>
          <div className="section-title">
            <h2>Ideias que<br/><em>ganharam vida.</em></h2>
            <p>Uma seleção de projetos da minha trajetória em desenvolvimento de software.</p>
          </div>
          <div className="filters">{['Todos','Sistemas','Aplicações','Criativos'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)} className={filter===f?'chosen':''}>{f}</button>)}</div>
          <div className="project-grid">{projects.filter(p=>filter==='Todos'||p.type===filter).map(p=><button className="project" key={p.name} onClick={()=>setSelected(p)}>
            <div className={'project-art '+p.art}>
              <small>0{projects.indexOf(p)+1} / ILUSTRAÇÃO</small>
              <div className="project-glow"/>
              <Art kind={p.art}/>
              <div className="project-chip">{p.type}</div>
              <span>↗</span>
            </div>
            <div className="project-info">
              <div>
                <small>{p.type}</small>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
              <span>↗</span>
            </div>
          </button>)}</div>
          <div className="next"><span>✳</span><div><h3>A próxima grande ideia já está em construção...</h3><p>Novos projetos em desenvolvimento.</p></div><a className="button ghost" href={GH} target="_blank" rel="noreferrer">Explorar meu GitHub ↗</a></div>
        </div>
      </section>

      <section id="tecnologias" className="wrap section reveal">
        <div className="kicker">05 / TECNOLOGIAS</div>
        <div className="section-title"><h2>Meu universo<br/><em>tecnológico.</em></h2><p>Ferramentas e conhecimentos em evolução constante.</p></div>
        <div className="tech-grid">{stack.map(([g,items])=><div className="tech" key={g}><small>{g}</small>{items.map(t=><span key={t}>{t}</span>)}</div>)}</div>
        <div className="process"><div className="kicker">06 / PROCESSO</div><h2>Do pensamento <em>à entrega.</em></h2><div className="steps">{steps.map(([t,d],i)=><div key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div>
        <div className="values"><h3>Mais do que código.<br/><em>Compromisso.</em></h3><div>{['Atendimento direto','Desenvolvimento sob medida','Comunicação clara','Visão técnica e consultiva','Responsabilidade','Aprendizado contínuo'].map(v=><span key={v}>✳ &nbsp;{v}</span>)}</div></div>
        <p className="audience">Para pequenas empresas, restaurantes, lojas, startups, profissionais autônomos e prestadores de serviços que querem digitalizar processos.</p>
      </section>

      <section id="contato" className="contact">
        <div className="wrap section reveal">
          <div className="kicker">07 / CONTATO</div>
          <h2>Sua próxima grande ideia<br/>começa com uma <em>conversa.</em></h2>
          <div className="contact-grid">
            <div>
              <p>Tem um desafio que pode ser resolvido com tecnologia? Vamos construir essa solução juntos.</p>
              <div className="social-list">{[['Instagram', '@kbsolutions.dev', IG],['WhatsApp','(61) 99178-2199',WA],['E-mail','kbsolutions27@gmail.com','mailto:kbsolutions27@gmail.com'],['LinkedIn','Karen Rocha Brigagão',LI],['GitHub','Karen-RB27',GH]].map(([label,text,url])=><a key={label} href={url} target={url.startsWith('mailto:')?undefined:'_blank'} rel="noreferrer"><small>{label}</small><span>{text}</span><b>↗</b></a>)}</div>
            </div>
            <form onSubmit={submit}>
              <h3>Conte seu desafio</h3>
              <label>Nome<input name="nome" required placeholder="Seu nome" autoComplete="name"/></label>
              <label>Empresa (opcional)<input name="empresa" placeholder="Seu negócio" autoComplete="organization"/></label>
              <label>Serviço<select name="servico">{services.map(s=><option key={s[0]}>{s[1]}</option>)}<option>Outro / ainda não sei</option></select></label>
              <label>O que você precisa?<textarea name="mensagem" required rows={4} placeholder="Descreva sua ideia ou necessidade"/></label>
              <button className="button primary" type="submit">Enviar pelo WhatsApp ↗</button>
              <small>Os dados não são armazenados neste site.</small>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer className="wrap">
      <a className="brand" href="#inicio"><img src="/logo.png" alt=""/> KB SOLUTIONS</a>
      <span>© {new Date().getFullYear()} · Pensar. Desenvolver. Transformar.</span>
      <a href="#inicio">Voltar ao topo ↑</a>
    </footer>

    <dialog ref={dialog} onClose={()=>setSelected(null)}>{selected&&<>
      <button className="close" aria-label="Fechar detalhes" onClick={()=>dialog.current?.close()}>×</button>
      <div className={'project-art '+selected.art}><div className="project-glow"/><Art kind={selected.art}/><div className="project-chip">{selected.type}</div></div>
      <small>{selected.type}</small>
      <h2>{selected.name}</h2>
      <p>{selected.desc}</p>
      <h3>Objetivo</h3>
      <p>{selected.goal}</p>
      <small>Ilustração conceitual. Tecnologias e resultados específicos não confirmados.</small>
      <a href={GH} className="button ghost" target="_blank" rel="noreferrer">Ver perfil no GitHub ↗</a>
    </>}</dialog>
  </>
}
