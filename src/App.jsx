import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { profile, socialProfiles, services, projects, experience, articles, getPage, normalizePath } from './data';

const navigation = [['inicio','Inicio','home'], ['perfil','Sobre mí','user'], ['proyectos','Proyectos','grid'], ['servicios','Servicios','terminal'], ['experiencia','Experiencia','briefcase'], ['blog','Notas técnicas','file'], ['contacto','Contacto','mail']];
const Button = ({ children, href, secondary = false, ...props }) => <a className={`button${secondary ? ' secondary' : ''}`} href={href} {...props}>{children}<Icon name="external" size={17}/></a>;

function Sidebar({ path }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(path === '/' ? 'inicio' : path.startsWith('/blog') ? 'blog' : path === '/sobre-mi' ? 'perfil' : 'servicios');
  const panel = useRef(null), toggle = useRef(null);
  useEffect(() => {
    if (path !== '/') return;
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: '-10% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current.querySelector('a').focus();
    function onKey(event) {
      if (event.key === 'Escape') { setOpen(false); toggle.current.focus(); }
      if (event.key === 'Tab') {
        const items = [toggle.current, ...panel.current.querySelectorAll('a')];
        const current = items.indexOf(document.activeElement);
        event.preventDefault(); items[(current + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', onKey); };
  }, [open]);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1061px)');
    const onChange = () => { if (query.matches) setOpen(false); };
    query.addEventListener('change', onChange); return () => query.removeEventListener('change', onChange);
  }, []);
  return <>
    <div className="mobile-bar"><a href="/" className="wordmark signature-name" aria-label="Jaime Berrios, inicio">Jaime Berrios</a><button ref={toggle} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button></div>
    {open && <div className="menu-shade" onClick={() => setOpen(false)} aria-hidden="true"/>}
    <aside className={`sidebar ${open ? 'is-open' : ''}`} id="navigation" ref={panel}>
      <a href="/" className="wordmark signature-name" aria-label="Jaime Berrios, inicio">Jaime Berrios</a>
      <div className="sidebar-profile"><img src={profile.photo} width="68" height="68" alt="Jaime Berrios"/><strong>Jaime Berrios<span> Sistemas & tecnología</span></strong></div>
      <span className="nav-label">EXPLORA EL PORTAFOLIO</span>
      <nav aria-label="Navegación principal">{navigation.map(([id,label,icon]) => <a key={id} href={id === 'blog' ? '/blog' : `${path === '/' ? '' : '/'}#${id}`} className={active === id ? 'selected' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}><Icon name={icon}/><span>{label}</span>{active === id && <span className="nav-dot"/>}</a>)}</nav>
      <div className="sidebar-bottom"><div className="location"><Icon name="pin" size={16}/> San Miguel, El Salvador</div><div className="socials" role="group" aria-label="Mis perfiles y redes sociales">{socialProfiles.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (abre en otra pestaña)`}>{name}<Icon name="external" size={13}/></a>)}</div><small>Curiosidad. Criterio. Soluciones.</small></div>
    </aside>
  </>;
}

function SectionHeading({ number, label, title, children }) { return <div className="section-heading"><div><p className="eyebrow"><span>{number}</span> {label}</p><h2>{title}</h2></div>{children && <p className="section-intro">{children}</p>}</div>; }

function Hero() { return <section className="hero" id="inicio">
  <div className="hero-top"><span>PORTAFOLIO PROFESIONAL</span><span><i/> Desde El Salvador</span></div>
  <div className="hero-layout"><div className="hero-copy"><p className="eyebrow">HOLA, SOY JAIME BERRIOS <span className="wave">✳</span></p><h1>Tecnología con<br/><em>sentido.</em><br/>Soluciones reales.</h1><p className="hero-description">Conecto sistemas, personas y procesos para resolver problemas y hacer que las cosas funcionen mejor.</p><div className="hero-actions"><Button href="#proyectos">Explora mi trabajo</Button><a href="#contacto" className="text-link">Hablemos <Icon name="arrow" size={17}/></a></div><div className="hero-specialties"><span>Sistemas</span><span>Infraestructura</span><span>Desarrollo web</span></div></div>
  <div className="portrait-composition"><div className="portrait-grid"/><span className="portrait-cross">+</span><div className="portrait-frame"><img src={profile.photo} width="600" height="600" alt="Jaime Berrios, profesional de sistemas y soporte" fetchPriority="high"/><div className="portrait-caption"><span>JAIME F. BERRIOS ORTIZ</span><span>13.48° N / 88.18° W</span></div></div><div className="portrait-note"><span className="note-icon"><Icon name="terminal" size={24}/></span><div>Una mirada técnica.<strong>Un enfoque humano.</strong></div><span className="note-dot"/></div><span className="portrait-index">01 / PERFIL</span></div></div>
  <div className="hero-bottom"><a href="#perfil">Conoce un poco más <span>↓</span></a><span>SOPORTE · REDES · WEB · ANALÍTICA</span></div>
  </section>; }

function Profile() { return <section id="perfil" className="section"><SectionHeading number="01" label="SOBRE MÍ" title={<>La tecnología funciona mejor<br/>cuando entiendes a las personas.</>}/><div className="profile-layout"><div><p className="large-copy">Soy Jaime, estudiante avanzado de Ingeniería en Sistemas y Computación, con una trayectoria que conecta la operación diaria con la tecnología.</p><p>En Grupo Lorena he crecido desde atención al cliente hasta liderazgo operativo y coordinación de marketing digital. Esa experiencia me ha enseñado a escuchar, diagnosticar y resolver con criterio.</p><a className="text-link" href="/sobre-mi">Más sobre mi recorrido <Icon name="arrow"/></a></div><div className="profile-facts"><div><strong>2020<span>→</span></strong><p>Inicio de mi trayectoria en Grupo Lorena</p></div><div><strong>4<span>roles</span></strong><p>Una evolución constante, del servicio a la estrategia</p></div></div></div><div id="habilidades" className="skills"><span>MI CAJA DE HERRAMIENTAS</span><div>{['Windows','Linux / SSH','Redes e IP','HTML / CSS / JS','Git / GitHub','SQL Server / MySQL','GA4 / GTM','Meta & Google Ads'].map(skill => <span key={skill}>{skill}</span>)}</div></div></section>; }

function ProjectVisual({ type }) { return <div className={`project-visual visual-${type}`} aria-hidden="true">
  {type === 'web' ? <div className="mini-browser"><div className="browser-bar"><i/><i/><i/><span>jaimeberrios.com</span></div><div className="browser-content"><div className="mini-sidebar"><b className="signature-name">Jaime Berrios</b><span>—<br/>—<br/>—</span></div><div><small>DISEÑO & DESARROLLO</small><strong>Ideas que<br/>toman forma<span>.</span></strong><b>Explorar ↗</b></div><div className="mini-orbit"/></div></div>
  : type === 'analytics' ? <div className="mini-chart"><div><span>DE LOS DATOS AL CRITERIO</span><Icon name="chart"/></div><strong>Una visión más clara.</strong><div className="chart-bars">{[25,40,32,56,45,69,62,82,74,94].map((height,i)=><i key={i} style={{height:height+'%'}}/>)}</div><small>OBSERVAR <span>ENTENDER</span> MEJORAR</small></div>
  : type === 'docs' ? <div className="mini-document"><span>GUÍA DE SOPORTE <Icon name="file"/></span><strong>El siguiente paso,<br/>siempre claro.</strong>{['Contexto e incidencia','Diagnóstico y solución','Seguimiento'].map((text,i)=><p key={text}><b>0{i+1}</b>{text}<Icon name="check" size={14}/></p>)}</div>
  : <div className="mini-network"><span className="network-center"><Icon name={type === 'support' ? 'terminal' : 'network'} size={37}/></span><span className="network-node node-one">{type === 'support' ? 'USUARIOS' : 'WEB'}</span><span className="network-node node-two">{type === 'support' ? 'SISTEMAS POS' : 'MEDICIÓN'}</span><span className="network-node node-three">{type === 'support' ? 'INVENTARIOS' : 'PLATAFORMAS'}</span><div className="network-ring"/><small>{type === 'support' ? 'CADA PARTE, CONECTADA.' : 'UN ECOSISTEMA DIGITAL.'}</small></div>}
  </div>; }

function Projects() { const [filter,setFilter] = useState('Todos'); const filtered = projects.filter(p => filter === 'Todos' || p.category === filter); return <section id="proyectos" className="section tinted"><SectionHeading number="02" label="PROYECTOS & ÁREAS DE TRABAJO" title="Del problema a la solución.">Una selección de enfoques en los que combino conocimiento técnico y experiencia operativa.</SectionHeading><div className="filter-list" role="group" aria-label="Filtrar proyectos">{['Todos','Web','Soporte','Analítica','Documentación'].map(category => <button key={category} aria-pressed={filter === category} onClick={()=>setFilter(category)}>{category}{category === 'Todos' && <small>05</small>}</button>)}</div><p className="sr-only" role="status">{filtered.length} proyectos</p><div className="projects-grid">{filtered.map((project,i)=><a className="project-card" key={project.title} href={'/'+project.slug}><ProjectVisual type={project.visual}/><div className="project-info"><span className="eyebrow">{project.label}</span><h3>{project.title}<Icon name="external"/></h3><p>{project.description}</p></div></a>)}</div></section>; }

function Services() { return <section className="section" id="servicios"><SectionHeading number="03" label="CÓMO PUEDO AYUDARTE" title="Menos fricción. Más continuidad.">Soluciones que parten de entender tu contexto y terminan con seguimiento claro.</SectionHeading><div className="services-list">{services.map(([icon,title,description,slug],i)=><a href={'/'+slug} key={slug}><span className="service-number">0{i+1}</span><span className="service-icon"><Icon name={icon} size={26}/></span><h3>{title}</h3><p>{description}</p><Icon name="external"/></a>)}</div><div className="method" id="metodo">{[['Diagnosticar','Entender el problema, el contexto y su impacto.'],['Resolver','Aplicar una solución y comprobar el resultado.'],['Documentar','Dejar claridad para el siguiente paso.']].map(([title,text],i)=><div key={title}><span>0{i+1} /</span><h3>{title}</h3><p>{text}</p></div>)}</div><div id="casos" className="case-note"><Icon name="network"/><p>Usuarios, sistemas POS, redes locales y activos digitales: mi enfoque es recuperar continuidad y dejar un camino claro para mantenerla.</p></div></section>; }

function Experience() { return <section id="experiencia" className="section tinted"><SectionHeading number="04" label="MI RECORRIDO" title="Crecer también es conectar puntos.">Cada etapa aporta una perspectiva: entender al usuario, coordinar equipos y mejorar procesos.</SectionHeading><div className="experience-layout"><div className="education"><span className="eyebrow">FORMACIÓN CONTINUA</span><h3>Ingeniería en Sistemas<br/>y Computación</h3><p>Universidad Dr. Andrés Bello</p><span className="education-date">2022 — Presente</span><hr/><h3>Diseñador Web</h3><p>UNIVO / USAID Puentes para el Empleo</p><span className="education-date">2019</span></div><div className="timeline">{experience.map(([date,title,description])=><article key={title}><span className="timeline-dot"/><div className="timeline-meta"><span>{date}</span><span>GRUPO LORENA</span></div><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>; }

function ArticleCards() { return <div className="articles-grid">{articles.map((article,i)=><a className="article-card" href={'/'+article.slug} key={article.slug}><span className="article-number">0{i+1}</span><div><span className="eyebrow">{article.slug.includes('google') ? 'ANALÍTICA DIGITAL' : 'SOPORTE & PROCESOS'} · 11 AGO 2026</span><h3>{article.title}</h3><p>{article.description}</p><span className="text-link">Leer nota <Icon name="arrow" size={17}/></span></div></a>)}</div>; }

function Notes() { return <section id="blog" className="section"><SectionHeading number="05" label="NOTAS TÉCNICAS" title="Aprender. Aplicar. Compartir.">Ideas y aprendizajes sobre tecnología, documentación y trabajo real.</SectionHeading><ArticleCards/><a href="/blog" className="text-link all-notes">Todas las notas <Icon name="arrow" size={17}/></a></section>; }

function Contact() {
  const [status,setStatus] = useState('idle');
  const [message,setMessage] = useState('');
  async function submit(event) {
    event.preventDefault(); if (status === 'sending') return;
    const form = event.currentTarget; const data = new FormData(form);
    setStatus('sending'); setMessage('Enviando tu mensaje…');
    try {
      const response = await fetch('/forms/contact.php', {method:'POST',body:data,signal:AbortSignal.timeout(15000)});
      const result = (await response.text()).trim();
      if (!response.ok || result !== 'OK') throw new Error('send');
      setStatus('success'); setMessage('Mensaje enviado. Gracias por escribirme.'); form.reset();
    } catch { setStatus('error'); setMessage('No se pudo enviar el mensaje. Puedes contactarme por LinkedIn.'); }
  }
  return <section id="contacto" className="section contact"><div className="contact-layout"><div><p className="eyebrow"><span>06</span> CONVERSEMOS</p><h2>Todo empieza<br/>con una buena<br/><em>conversación.</em></h2><p>¿Un problema técnico, una idea web o un proceso que necesita orden? Cuéntame.</p><a className="text-link" href={profile.linkedin}>También en LinkedIn <Icon name="external" size={16}/></a><span className="contact-location"><Icon name="pin" size={16}/> San Miguel, El Salvador</span></div><form onSubmit={submit} className="contact-form"><div className="form-row"><label>Tu nombre<input name="name" autoComplete="name" placeholder="¿Cómo te llamas?" maxLength={120} required/></label><label>Tu correo<input name="email" type="email" autoComplete="email" placeholder="hola@ejemplo.com" maxLength={254} required/></label></div><label>¿En qué puedo ayudarte?<select name="subject" defaultValue="" required><option value="" disabled>Selecciona un tema</option>{services.map(service=><option key={service[1]}>{service[1]}</option>)}<option>Otra consulta</option></select></label><label>Un poco sobre tu proyecto<textarea name="message" rows="4" placeholder="Cuéntame qué tienes en mente…" maxLength={6000} required/></label><div className="form-submit"><small>Tu mensaje llegará directamente a mi correo.</small><button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}<Icon name="arrow" size={17}/></button></div><p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p></form></div></section>;
}

function Detail({ page }) { return <><section className="detail-header"><a className="text-link" href={page.kind === 'article' ? '/blog' : '/#servicios'}>← {page.kind === 'article' ? 'Notas técnicas' : 'Volver al portafolio'}</a><p className="eyebrow">{page.kind === 'article' ? 'IDEAS & APRENDIZAJES' : page.slug === 'sobre-mi' ? 'MI PERFIL' : 'SOLUCIONES CON CRITERIO'}</p><h1>{page.title}</h1><p>{page.description}</p></section><div className="detail-layout"><article className="prose">{page.draft && <aside className="draft-notice">Borrador: esta nota está pendiente de completar con la experiencia del evento.</aside>}{page.blocks.map((block,i)=>block.type === 'list' ? <ul key={i}>{block.items.map(item=><li key={item}>{item}</li>)}</ul> : block.type === 'link' ? <Button href={block.href} key={i}>{block.text}</Button> : block.type === 'h2' ? <h2 key={i}>{block.text}</h2> : block.type === 'h3' ? <h3 key={i}>{block.text}</h3> : <p key={i}>{block.text}</p>)}</article><aside className="detail-aside"><img src={profile.photo} width="80" height="80" alt="Jaime Berrios"/><h3>Jaime Berrios</h3><p>Sistemas, soporte e infraestructura. Una mirada técnica con enfoque humano.</p><a href="/#contacto" className="text-link">Conversemos <Icon name="arrow" size={16}/></a><hr/><span className="eyebrow">EXPLORA TAMBIÉN</span>{services.filter(service=>service[3] !== page.slug).map(service=><a href={'/'+service[3]} key={service[3]}>{service[1]}<Icon name="external" size={14}/></a>)}</aside></div></>; }

export default function App({ path: rawPath = '/' }) {
  const path = normalizePath(rawPath); const page = getPage(path);
  return <><a href="#contenido" className="skip-link">Saltar al contenido</a><Sidebar path={path}/><main id="contenido" tabIndex={-1}>{path === '/' ? <><Hero/><Profile/><Projects/><Services/><Experience/><Notes/><Contact/></> : path === '/blog' ? <><section className="detail-header"><p className="eyebrow">EL CUADERNO DE JAIME</p><h1>Aprender es mejor<br/>cuando se comparte<span>.</span></h1><p>Notas prácticas sobre soporte, sistemas y medición digital.</p></section><section className="section"><ArticleCards/></section></> : page ? <Detail page={page}/> : <section className="detail-header"><p className="eyebrow">404 · PÁGINA NO ENCONTRADA</p><h1>Tomemos otro camino.</h1><p>La página que buscas no está disponible.</p><Button href="/">Volver al inicio</Button></section>}<footer><a href="/" className="footer-brand signature-name">Jaime Berrios</a><span>© {new Date().getFullYear()} · Hecho con intención, desde El Salvador.</span><a href="#contenido">Volver arriba ↑</a></footer></main></>;
}
