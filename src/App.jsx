import React, { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, Facebook, Linkedin, Youtube, ArrowRight, ArrowLeft, ArrowUpRight, Plane, MessageCircle, ChevronDown, Send, CheckCircle2, ClipboardCheck, Info, Sparkles, AlertTriangle, RotateCcw, Globe2, Car, FileCheck2, Briefcase, Layers3, HeartHandshake, ShieldCheck } from "lucide-react";
import { departments, values } from "./data";
import { canadaProgram, canadaHeroImage } from "./canadaData";
import { eligibilityQuestions, eligibilityDisclaimer } from "./eligibilityData";

const waNumber = "22996895780"; // Numéro WhatsApp officiel : +229 96 89 57 80 (format international sans « + » pour wa.me).
const whatsappLink = `https://wa.me/${waNumber}?text=${encodeURIComponent("Bonjour NANNIN GROUP, je souhaite obtenir des informations.")}`;

const departmentIcons = {
  "nan-nin-travel": Plane,
  "mobilite-internationale": Globe2,
  "nan-nin-auto-ecole": Car,
  "nan-nin-assistance": FileCheck2,
  "nan-nin-services-b2b": Briefcase
};

const valueIcons = [Layers3, HeartHandshake, ShieldCheck, Globe2];

function Header() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("Français");
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isCanada = pathname.startsWith("/programme-canada");

  return <>
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="top-contact">
          <span className="top-label"><i className="status-dot"/> Cabinet multiservices · Cotonou, Bénin</span>
          <a href="tel:+22996591818"><Phone size={13}/> +229 96 59 18 18</a>
          <a href="mailto:contact@nanningroup.com"><Mail size={13}/> contact@nanningroup.com</a>
        </div>
        <div className="top-right">
          <button className="language" onClick={() => setLang(lang === "Français" ? "English" : "Français")}>{lang === "Français" ? "FR" : "EN"} <ChevronDown size={12}/></button>
          <span className="top-divider"/>
          <a aria-label="Facebook" href="#social"><Facebook size={14}/></a>
          <a aria-label="LinkedIn" href="#social"><Linkedin size={14}/></a>
          <a aria-label="YouTube" href="#social"><Youtube size={14}/></a>
        </div>
      </div>
    </div>
    <header className="main-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <div className="brand-mark"><img src="/logo.jpeg" alt="Logo NAN NIN GROUP"/></div>
          <div><strong>NAN NIN <b>GROUP</b></strong><small>L’avenir se construit avec vous.</small></div>
        </Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X/> : <Menu/>}</button>
        <nav className={open ? "nav open" : "nav"}>
          <Link className={isHome ? "active" : ""} to="/#accueil" onClick={() => setOpen(false)}>Accueil</Link>
          <Link to="/#apropos" onClick={() => setOpen(false)}>À propos</Link>
          <Link to="/#departements" onClick={() => setOpen(false)}>Départements</Link>
          <Link className={isCanada ? "active" : ""} to="/programme-canada" onClick={() => setOpen(false)}>Programme Canada</Link>
          <Link to="/#contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link className="nav-cta" to="/#devis" onClick={() => setOpen(false)}>Demander un devis <ArrowUpRight size={14}/></Link>
        </nav>
      </div>
    </header>
  </>;
}

function Hero() {
  return <section className="hero" id="accueil">
    <div className="hero-bg"></div>
    <div className="container hero-content">
      <div className="hero-copy">
        <span className="hero-kicker"><i className="status-dot"/> Groupe multiservices · Cotonou</span>
        <h1>Vos projets,<br/><em>sans frontières.</em></h1>
        <p>Voyage, mobilité internationale, formation, démarches et solutions B2B : cinq expertises réunies pour faire avancer vos ambitions.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#departements">Explorer nos départements <ArrowRight size={16}/></a>
          <a className="btn btn-ghost" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Parler à un conseiller</a>
        </div>
        <div className="hero-proof">
          <div><strong>5</strong><span>départements</span></div>
          <div><strong>1</strong><span>interlocuteur unique</span></div>
          <div><strong>BJ</strong><span>ancrage local, vision internationale</span></div>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-photo"><img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85" alt=""/></div>
        <div className="hero-card hero-card-top"><span className="hero-card-icon"><Globe2 size={18}/></span><div><strong>Mobilité internationale</strong><span>Canada · Campus France · Dubaï</span></div></div>
        <div className="hero-card hero-card-bottom"><strong>5</strong><div><span>départements</span><small>Un seul partenaire</small></div></div>
      </div>
    </div>
    <div className="hero-band"><div className="container hero-band-inner">
      <span>Billetterie &amp; voyages</span><i/>
      <span>Mobilité internationale</span><i/>
      <span>Auto-école</span><i/>
      <span>Assistance administrative</span><i/>
      <span>Solutions B2B</span>
    </div></div>
  </section>;
}

function About() {
  return <section className="section about-section" id="apropos">
    <div className="container about-grid">
      <div className="about-media">
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85" alt="L’équipe NAN NIN GROUP"/>
        <div className="about-badge"><strong>5</strong><span>départements<br/>à votre service</span></div>
      </div>
      <div className="about-copy">
        <span className="eyebrow">QUI SOMMES-NOUS</span>
        <h2>Un groupe. Cinq expertises.<br/><em>Une même exigence.</em></h2>
        <p>Basé à Cotonou, au Bénin, NAN NIN GROUP est un groupe multiservices dédié à vos projets de voyage, d’études, de mobilité et de formation. Cinq expertises complémentaires réunies au sein d’un même partenaire de confiance, au service de votre réussite.</p>
        <h3 className="about-vision-title">5 départements, une vision commune</h3>
        <p className="about-vision-text">Faciliter les voyages, recruter et accompagner la mobilité, former, simplifier les démarches et assister à la création, à la gestion et au développement des entreprises.</p>
        <ul className="about-list">
          <li>Un interlocuteur unique pour des besoins variés</li>
          <li>Un accompagnement administratif complet (formalités, ANIP)</li>
          <li>Des solutions professionnelles et des partenariats B2B</li>
          <li>Un ancrage local fort et un rayonnement international</li>
        </ul>
        <div className="about-stats">
          <div><strong>5</strong><span>départements</span></div>
          <div><strong>1</strong><span>interlocuteur dédié</span></div>
          <div><strong>BJ</strong><span>vers l’international</span></div>
        </div>
        <div className="about-actions">
          <a className="btn btn-red" href="#departements">Nos départements <ArrowRight size={15}/></a>
          <a className="btn btn-outline" href="#devis">Demander un devis</a>
        </div>
      </div>
    </div>
  </section>;
}

function Departments() {
  return <section className="section departments" id="departements">
    <div className="container">
      <div className="section-heading"><span></span><div><span className="eyebrow">NOS EXPERTISES</span><h2>Cinq départements, une seule adresse</h2><p>Une offre complète pour tous vos projets, au Bénin comme à l’international.</p></div><span></span></div>
      <div className="department-grid">
        {departments.map((d) => {
          const Icon = departmentIcons[d.slug] || Sparkles;
          return <article className="department-card" key={d.number}>
            <div className="department-image"><img src={d.image} alt={d.title}/><span className="department-icon"><Icon size={20}/></span><span className="department-number">{d.number}</span></div>
            <div className="department-body"><small>{d.subtitle}</small><h3>{d.title}</h3><p>{d.description}</p><Link to={"/departements/" + d.slug}><span>Découvrir</span><ArrowUpRight size={16}/></Link></div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

function WhyUs() {
  return <section className="why-section" id="pourquoi">
    <div className="container">
      <div className="why-head">
        <div>
          <span className="eyebrow light">POURQUOI NAN NIN GROUP</span>
          <h2>Une exécution sérieuse.<br/><em>Une énergie nouvelle.</em></h2>
        </div>
        <p>Nous combinons proximité locale, rigueur administrative et réseau international pour transformer vos projets en résultats concrets.</p>
      </div>
      <div className="why-values">{values.map((v,i)=>{
        const Icon = valueIcons[i] || Sparkles;
        return <div className="value" key={i}><span className="value-index">0{i+1}</span><div className="value-icon"><Icon size={21}/></div><h3>{v.title}</h3><p>{v.text}</p></div>;
      })}</div>
      <div className="why-cta"><div><small>Votre partenaire de confiance</small><strong>au Bénin et à l’international.</strong></div><a className="btn btn-light" href="#devis">Demander un devis <ArrowRight size={15}/></a></div>
    </div>
  </section>;
}

function Partners() {
  const partners = ["AIR FRANCE", "Canada", "Campus France", "BÉNIN RÉVÉLÉ", "ANIP", "Google"];
  return <section className="section partners" id="partenaires"><div className="container">
    <div className="section-heading"><span></span><div><span className="eyebrow">ÉCOSYSTÈME</span><h2>Un réseau qui ouvre des portes</h2><p>Des références et des partenaires au service de vos ambitions.</p></div><span></span></div>
    <div className="partner-row">{partners.map((p,i)=><div className={`partner-logo partner-${i}`} key={p}><span>{String(i+1).padStart(2,"0")}</span>{p}</div>)}</div>
    <p className="partner-note">Logos et mentions présentés à titre d’illustration, à confirmer avant publication.</p>
  </div></section>;
}

function TestimonialsNews() {
  return <section className="section testimonial-news" id="actualites"><div className="container two-column">
    <div><div className="section-heading left"><span></span><div><span className="eyebrow">TÉMOIGNAGES</span><h2>Ils nous font confiance</h2></div></div>
      <div className="testimonial-card"><div className="avatar">A</div><div><b className="quote">“</b><p>Une équipe attentive et professionnelle, à l’écoute de mes besoins. Je recommande NAN NIN GROUP !</p><strong>— Client accompagné</strong></div></div>
    </div>
    <div><div className="section-heading left"><div><span className="eyebrow">À LA UNE</span><h2>Actualités</h2></div><a href="#contact">Nous contacter <ArrowRight size={13}/></a></div>
      <article className="news-card"><img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80" alt="Avion en vol"/><div><small>INTERNATIONAL</small><h3>De nouvelles opportunités pour vos projets à l’international</h3><p>Contactez notre équipe pour découvrir nos services et bénéficier d’un accompagnement.</p><a href="#contact">En savoir plus <ArrowRight size={14}/></a></div></article>
    </div>
  </div></section>;
}

function QuoteContact() {
  const [sent, setSent] = useState(false);
  const selectedService = new URLSearchParams(window.location.search).get("service") || "";
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent("Demande de devis — NANNIN GROUP");
    const body = encodeURIComponent(`Nom : ${f.get("name")}\nEmail : ${f.get("email")}\nDépartement : ${f.get("service")}\nMessage : ${f.get("message")}`);
    window.location.href = `mailto:contact@nanningroup.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <section className="contact-section" id="devis"><div className="container contact-grid">
    <div className="contact-copy"><span className="eyebrow light">PARLONS DE VOTRE PROJET</span><h2>Construisons<br/><em>l’avenir ensemble.</em></h2><p>Vous avez un projet de voyage, d’études, de formation ou besoin d’une assistance ? Notre équipe est à votre écoute.</p>
      <div className="contact-details">
        <div className="contact-detail"><Mail/><div><small>Email général</small><a href="mailto:contact@nanningroup.com">contact@nanningroup.com</a></div></div>
        <div className="contact-detail"><Mail/><div><small>Email mobilité</small><a href="mailto:mobility@nanningroup.com">mobility@nanningroup.com</a></div></div>
        <div className="contact-detail"><Phone/><div><small>Bureau</small><a href="tel:+22996591818">+229 96 59 18 18</a></div></div>
        <div className="contact-detail"><MapPin/><div><small>Adresse</small><strong>Cotonou, Bénin</strong></div></div>
      </div>
      <a className="btn btn-ghost" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle/> Écrire sur WhatsApp</a>
    </div>
    <form className="quote-form" onSubmit={submit} id="contact"><div className="form-head"><span className="form-kicker">DEVIS GRATUIT</span><h3>Parlez-nous de votre projet</h3><p>Décrivez votre besoin, nous vous répondrons avec une proposition adaptée.</p></div>
      <div className="form-row">
        <label>Nom complet<input name="name" required autoComplete="name" placeholder="Votre nom"/></label>
        <label>Email<input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.com"/></label>
      </div>
      <label>Département<select name="service" defaultValue={selectedService}><option value="" disabled>Choisir un service</option>{departments.map(d=><option key={d.number}>{d.title}</option>)}</select></label>
      <label>Votre message<textarea name="message" required rows="4" placeholder="Parlez-nous de votre projet..."/></label>
      <button className="btn btn-primary submit-btn" type="submit"><Send size={16}/> Envoyer ma demande</button>
      {sent && <small className="form-note">Votre application email va s’ouvrir pour envoyer la demande.</small>}
      <small className="form-note">Le formulaire ouvre votre logiciel de messagerie. Un système d’envoi automatique pourra être connecté ultérieurement.</small>
    </form>
  </div></section>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <div className="brand">
          <div className="brand-mark"><img src="/logo.jpeg" alt="Logo NAN NIN GROUP"/></div>
          <div><strong>NAN NIN <b>GROUP</b></strong><small>L’avenir se construit avec vous.</small></div>
        </div>
        <p>Un groupe multiservices pour accompagner vos ambitions au Bénin et à l’international.</p>
      </div>
      <div><h4>Nos coordonnées</h4><a href="tel:+22996591818"><Phone size={14}/> Bureau : +229 96 59 18 18</a><a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={14}/> WhatsApp : +229 96 89 57 80</a><a href="mailto:contact@nanningroup.com"><Mail size={14}/> contact@nanningroup.com</a><a href="mailto:mobility@nanningroup.com"><Mail size={14}/> mobility@nanningroup.com</a><p><MapPin size={14}/> Cotonou, Bénin</p></div>
      <div><h4>Liens utiles</h4><Link to="/#apropos">À propos</Link><Link to="/#departements">Nos départements</Link><Link to="/programme-canada">Programme Canada</Link><Link to="/programme-canada/eligibilite">Test d’éligibilité Canada</Link><Link to="/#partenaires">Nos partenaires</Link><Link to="/#devis">Demander un devis</Link></div>
      <div id="social"><h4>Suivez-nous</h4><div className="socials"><a href="#social"><Facebook/></a><a href="#social"><Linkedin/></a><a href="#social"><Youtube/></a><a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle/></a></div></div>
    </div>
    <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} NANNIN GROUP. Tous droits réservés.</span><span><a href="#legal">Mentions légales</a> · <a href="#privacy">Politique de confidentialité</a></span><em>L’avenir se construit avec vous.</em></div></div>
  </footer>;
}

function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [hash]);
}

export default function App() {
  useHashScroll();
  return <><Header/><main><Hero/><About/><Departments/><WhyUs/><Partners/><TestimonialsNews/><QuoteContact/></main><Footer/><a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Contacter sur WhatsApp"><MessageCircle/><span>Contactez-nous<br/>sur WhatsApp</span></a></>;
}

export function DepartmentPage() {
  const { slug } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  const department = departments.find((d) => d.slug === slug);
  if (!department) return <Navigate to="/" replace />;

  const departmentWhatsapp = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Bonjour NANNIN GROUP, je souhaite obtenir des informations sur ${department.title}.`)}`;
  const quoteLink = `/?service=${encodeURIComponent(department.title)}#devis`;

  return <>
    <Header/>
    <main className="department-page">
      <section className="dept-hero">
        <div className="dept-hero-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(6,36,81,.96) 0%,rgba(6,36,81,.78) 55%,rgba(6,36,81,.35) 100%),url("${department.image}")` }}/>
        <div className="container dept-hero-inner">
          <nav className="breadcrumb"><Link to="/">Accueil</Link><span>/</span><Link to="/#departements">Nos départements</Link><span>/</span><strong>{department.title}</strong></nav>
          <span className="dept-badge">Département {department.number}</span>
          <h1>{department.title}</h1>
          <p className="dept-subtitle">{department.subtitle}</p>
          <p className="dept-lead">{department.presentation}</p>
          <div className="dept-hero-actions">
            <Link className="btn btn-primary" to={quoteLink}><Send size={16}/> Demander un devis</Link>
            <a className="btn btn-ghost" href={departmentWhatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Contacter ce département</a>
          </div>
          <div className="dept-hero-meta"><span><MapPin size={14}/> Cotonou, Bénin</span><span><CheckCircle2 size={14}/> Accompagnement personnalisé</span><span><ShieldCheck size={14}/> Informations claires et transparentes</span></div>
        </div>
      </section>

      <section className="section dept-intro">
        <div className="container dept-intro-grid">
          <div>
            <div className="section-heading left"><span></span><div><span className="eyebrow">LE DÉPARTEMENT</span><h2>Présentation</h2></div></div>
            <p className="dept-text">{department.presentation}</p>
            <p className="dept-text">Au sein de NANNIN GROUP, ce département s’appuie sur une équipe attentive et sur un réseau de partenaires fiables pour vous offrir un accompagnement clair, personnalisé et sécurisé.</p>
            {department.notice && <div className="dept-notice"><Info size={18}/><p>{department.notice}</p></div>}
          </div>
          <div className="dept-intro-media">
            <img src={department.image} alt={department.title}/>
            <div className="dept-intro-tag"><Sparkles size={16}/> {department.subtitle}</div>
          </div>
        </div>
      </section>

      <section className="section dept-services">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">CE QUE NOUS FAISONS</span><h2>Nos services détaillés</h2><p>{department.subtitle}</p></div><span></span></div>
          <div className="service-grid">
            {department.services.map((service, i) => <article className="service-card" key={i}>
              <span className="service-index">{String(i + 1).padStart(2, "0")}</span>
              <p>{service}</p>
            </article>)}
          </div>
        </div>
      </section>

      {department.slug === "mobilite-internationale" && <section className="canada-teaser">
        <div className="container canada-teaser-inner">
          <div>
            <span className="eyebrow">PROGRAMME DÉDIÉ</span>
            <h2>Travaillez au Canada : programme agricole &amp; agroalimentaire</h2>
            <p>Recrutement éthique pour les professions TEER 5 (CNP 85100, 85101, 95109) : voie légale avec employeur désigné, EIMT et permis de travail fermé. Profils éligibles, processus en 5 étapes et engagements transparents.</p>
          </div>
          <div className="canada-teaser-actions">
            <Link className="btn btn-red" to="/programme-canada">Découvrir le programme <ArrowRight size={15}/></Link>
            <Link className="btn btn-outline" to="/programme-canada/eligibilite">Tester mon éligibilité <ArrowRight size={15}/></Link>
          </div>
        </div>
      </section>}

      <section className="section dept-advantages">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">VOS AVANTAGES</span><h2>Pourquoi nous confier votre projet ?</h2><p>Une approche claire, du premier échange au suivi.</p></div><span></span></div>
          <div className="advantage-list">
            {department.advantages.map((advantage, i) => <div className="advantage" key={i}><CheckCircle2 size={20}/><span>{advantage}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section dept-conditions">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">AVANT DE DÉMARRER</span><h2>Conditions d’accès aux prestations</h2><p>Les informations à prévoir pour bien démarrer</p></div><span></span></div>
          <ul className="condition-list">
            {department.conditions.map((condition, i) => <li key={i}><ClipboardCheck size={19}/><span>{condition}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="dept-cta">
        <div className="container">
          <span className="eyebrow">UN PROJET EN TÊTE ?</span>
          <h2>Parlons de votre besoin avec {department.title}</h2>
          <p>Notre équipe vous répond rapidement et vous propose une solution adaptée.</p>
          <div className="dept-hero-actions">
            <Link className="btn btn-red" to={quoteLink}><Send size={16}/> Demander un devis</Link>
            <a className="btn btn-outline light" href={departmentWhatsapp} target="_blank" rel="noreferrer"><MessageCircle className="whatsapp"/> Écrire sur WhatsApp</a>
          </div>
          <Link className="dept-back" to="/#departements"><ArrowLeft size={14}/> Retour à tous les départements</Link>
        </div>
      </section>
    </main>
    <Footer/>
    <a className="floating-whatsapp" href={departmentWhatsapp} target="_blank" rel="noreferrer" aria-label="Contacter sur WhatsApp"><MessageCircle/><span>Contactez-nous<br/>sur WhatsApp</span></a>
  </>;
}

export function CanadaPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const p = canadaProgram;
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent("Bonjour NANNIN GROUP, je souhaite vérifier mon éligibilité au programme agricole Canada.")}`;
  const quoteLink = `/?service=${encodeURIComponent("Mobilité internationale")}#devis`;

  return <>
    <Header/>
    <main>
      <section className="dept-hero canada-hero">
        <div className="dept-hero-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(6,36,81,.96) 0%,rgba(6,36,81,.82) 55%,rgba(6,36,81,.45) 100%),url("${canadaHeroImage}")` }}/>
        <div className="container dept-hero-inner">
          <nav className="breadcrumb"><Link to="/">Accueil</Link><span>/</span><Link to="/departements/mobilite-internationale">Mobilité internationale</Link><span>/</span><strong>Programme Canada</strong></nav>
          <span className="dept-badge">{p.badge}</span>
          <h1>{p.title1}<br/>{p.title2}</h1>
          <p className="dept-subtitle">{p.title3}</p>
          <p className="dept-lead">{p.subtitle}</p>
          <div className="canada-pills">{p.pills.map((pill) => <span key={pill}>{pill}</span>)}</div>
          <div className="dept-hero-actions">
            <Link className="btn btn-red" to="/programme-canada/eligibilite">Vérifier mon éligibilité <ArrowRight size={16}/></Link>
            <a className="btn btn-whatsapp" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Parler sur WhatsApp</a>
          </div>
          <div className="canada-stats">{p.stats.map((s) => <div key={s.k}><strong>{s.k}</strong><span>{s.v}</span></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">NOTRE MISSION</span><h2>{p.mission.title}</h2><p>{p.mission.label}</p></div><span></span></div>
          <div className="canada-prose"><p>{p.mission.p1}</p><p>{p.mission.p2}</p></div>
          <div className="canada-cards">{p.mission.cards.map((c) => <article className="canada-card" key={c.t}><span className="canada-card-icon">{c.icon}</span><h3>{c.t}</h3><p>{c.d}</p></article>)}</div>
        </div>
      </section>

      <section className="section dept-services">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">PROFILS RECHERCHÉS</span><h2>{p.eligible.title}</h2><p>{p.eligible.label} — {p.eligible.subtitle}</p></div><span></span></div>
          <div className="profile-grid">{p.eligible.profiles.map((pr) => <article className="profile-card" key={pr.code}><span className="profile-code">{pr.code}</span><h3>{pr.role}</h3><ul>{pr.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul></article>)}</div>
          <div className="canada-checklist"><h3><ClipboardCheck size={18}/> {p.eligible.checklist.t}</h3><ul className="condition-list">{p.eligible.checklist.items.map((it, i) => <li key={i}><CheckCircle2 size={18}/><span>{it}</span></li>)}</ul></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">LE PARCOURS</span><h2>{p.process.title}</h2><p>{p.process.label}</p></div><span></span></div>
          <div className="process-list">{p.process.steps.map((s) => <article className="process-step" key={s.n}><span className="process-number">{s.n}</span><div><h3>{s.t}</h3><p>{s.d}</p></div><span className="process-dur">{s.dur}</span></article>)}</div>
        </div>
      </section>

      <section className="section dept-advantages">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">TRANSPARENCE</span><h2>{p.doDont.title}</h2><p>Nos engagements</p></div><span></span></div>
          <div className="do-dont-grid">
            <div><h3 className="do-title">✓ Ce que nous faisons</h3><ul className="do-dont-list">{p.doDont.do.map((x, i) => <li key={i}><CheckCircle2 size={18}/><span>{x}</span></li>)}</ul></div>
            <div><h3 className="dont-title">✕ Ce que nous ne faisons pas</h3><ul className="do-dont-list">{p.doDont.dont.map((x, i) => <li key={i}><X size={18}/><span>{x}</span></li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">EMPLOYEURS</span><h2>{p.partners.title}</h2><p>{p.partners.label}</p></div><span></span></div>
          <p className="canada-note">{p.partners.note}</p>
          <div className="employer-grid">{p.partners.list.map((e) => <article className="employer-card" key={e.name}><h3>{e.name}</h3><p>{e.loc}</p><small>{e.sector}</small><span>CNP {e.need}</span></article>)}</div>
        </div>
      </section>

      <section className="section dept-services">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">PRÉPARATION</span><h2>{p.cv.title}</h2><p>{p.cv.label}</p></div><span></span></div>
          <p className="canada-note">{p.cv.p}</p>
          <div className="service-grid">{p.cv.template.map((t, i) => <article className="service-card" key={i}><span className="service-index">{String(i + 1).padStart(2, "0")}</span><p>{t}</p></article>)}</div>
          <h3 className="canada-subtitle">Préparation</h3>
          <div className="advantage-list">{p.cv.prep.map((t, i) => <div className="advantage" key={i}><CheckCircle2 size={19}/><span>{t}</span></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="dept-notice canada-notice"><Info size={20}/><div><h3>{p.legal.title}</h3><p>{p.legal.text}</p><div className="canada-links">{p.legal.links.map((l) => <a key={l.h} href={l.h} target="_blank" rel="noreferrer">{l.l} ↗</a>)}</div></div></div>
        </div>
      </section>

      <section className="section dept-services">
        <div className="container">
          <div className="section-heading"><span></span><div><span className="eyebrow">FAQ</span><h2>{p.faq.title}</h2><p>{p.faq.label}</p></div><span></span></div>
          <div className="faq-list">{p.faq.items.map((f, i) => <details className="faq-item" key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>

      <section className="dept-cta">
        <div className="container">
          <span className="eyebrow">ÉLIGIBILITÉ</span>
          <h2>{p.cta.title}</h2>
          <p>{p.cta.subtitle}</p>
          <div className="dept-hero-actions">
            <Link className="btn btn-red" to="/programme-canada/eligibilite">Faire le test d’éligibilité <ArrowRight size={16}/></Link>
            <a className="btn btn-whatsapp" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Discuter sur WhatsApp</a>
            <Link className="btn btn-outline light" to={quoteLink}>Demander un devis</Link>
          </div>
          <div className="canada-cta-contacts"><a href={`mailto:${p.cta.email}`}>{p.cta.email}</a><span>·</span><span>{p.cta.address}</span></div>
          <Link className="dept-back" to="/departements/mobilite-internationale"><ArrowLeft size={14}/> Retour à Mobilité internationale</Link>
        </div>
      </section>
    </main>
    <Footer/>
    <a className="floating-whatsapp" href={waLink} target="_blank" rel="noreferrer" aria-label="Contacter sur WhatsApp"><MessageCircle/><span>Contactez-nous<br/>sur WhatsApp</span></a>
  </>;
}

/* ===== Test d’auto-éligibilité (programme agricole Canada) ===== */
const normalizeAnswer = (value) => String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

function questionAnswered(q, a) {
  if (!a) return false;
  if (q.type === "yesno") return a === "yes" || a === "no";
  if (q.type === "proof") return normalizeAnswer(a.description).length >= 10 && ["yes", "no"].includes(a.proof);
  if (q.type === "health") return ["yes", "no"].includes(a.capacity) && ["yes", "no"].includes(a.issues);
  return normalizeAnswer(a).length > 0;
}

function evaluateAnswer(q, a) {
  if (q.manual) return { ok: true, manual: true };
  switch (q.type) {
    case "yesno":
      return { ok: a === q.good };
    case "proof": {
      const text = normalizeAnswer(a?.description);
      return { ok: text.length >= 20 && /\d/.test(text) && a?.proof === "yes" };
    }
    case "health":
      return { ok: a?.capacity === "yes" && a?.issues === "no" };
    case "english": {
      const text = normalizeAnswer(a);
      return { ok: ["name", "farm", "lift", "25"].every((word) => text.includes(word)) };
    }
    case "model": {
      const text = normalizeAnswer(a);
      const understandsModel = ["employeur", "eimt", "cv", "cric", "permis"].every((word) => text.includes(word));
      const noVisaSale = text.includes("visa") && ["pas", "jamais", "aucun"].some((word) => text.includes(word));
      return { ok: understandsModel && noVisaSale };
    }
    default:
      return { ok: normalizeAnswer(a).length > 0 };
  }
}

function evaluateAll(answers) {
  const details = eligibilityQuestions.map((q) => ({ q, a: answers[q.id], ...evaluateAnswer(q, answers[q.id]) }));
  return {
    details,
    failures: details.filter((d) => !d.ok && !d.q.manual),
    manual: details.filter((d) => d.q.manual),
    passed: details.every((d) => d.ok)
  };
}

function answerLabel(q, a) {
  if (q.type === "yesno") return a === "yes" ? "Oui" : a === "no" ? "Non" : "Sans réponse";
  if (q.type === "proof") return `${a?.description || "Sans réponse"}${a?.proof === "yes" ? " — preuves disponibles : oui" : a?.proof === "no" ? " — preuves disponibles : non" : ""}`;
  if (q.type === "health") return `Capacité 10h / 25 kg : ${a?.capacity === "yes" ? "oui" : "non"} — Problèmes de santé : ${a?.issues === "yes" ? "oui" : "non"}`;
  return a || "Sans réponse";
}

function resultMessage(result) {
  const lines = [
    "Bonjour NANNIN GROUP, je viens de terminer le test d’auto-éligibilité « Programme agricole Canada ».",
    "",
    `Résultat indicatif : ${result.passed ? "pré-qualification positive (motivation à valider en entretien)" : "profil à compléter"}.`,
    "",
    "MES RÉPONSES",
    ...result.details.map((d) => `${d.q.id.toUpperCase()}. ${d.q.title} : ${answerLabel(d.q, d.a)}${d.q.manual ? " (à valider en entretien)" : d.ok ? " ✓" : " ✕"}`)
  ];
  if (result.failures.length) {
    lines.push("", "POINTS À RÉGULARISER", ...result.failures.map((d) => `- ${d.q.title} : ${d.q.failText}`));
  }
  lines.push("", "Je souhaite échanger avec votre équipe pour vérifier mon dossier.", "", eligibilityDisclaimer);
  return lines.join("\n");
}

export function EligibilityPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [step, setStep] = useState(-1); // -1 : introduction, 0..9 : questions, 10 : résultat
  const [answers, setAnswers] = useState({});
  const [attempted, setAttempted] = useState(false);

  const total = eligibilityQuestions.length;
  const q = eligibilityQuestions[step];
  const current = q ? answers[q.id] : undefined;
  const complete = q ? questionAnswered(q, current) : false;
  const result = step === total ? evaluateAll(answers) : null;
  const resultWaLink = result ? `https://wa.me/${waNumber}?text=${encodeURIComponent(resultMessage(result))}` : whatsappLink;

  const setAnswer = (value) => setAnswers((prev) => ({ ...prev, [q.id]: value }));
  const setField = (field, value) => setAnswers((prev) => ({ ...prev, [q.id]: { ...(prev[q.id] || {}), [field]: value } }));
  const goTo = (nextStep) => { setStep(nextStep); setAttempted(false); window.scrollTo(0, 0); };
  const startTest = () => { setAnswers({}); goTo(0); };
  const restart = () => { setAnswers({}); goTo(-1); };
  const next = () => {
    if (!complete) { setAttempted(true); return; }
    goTo(step + 1);
  };

  const choiceGroup = (legend, field) => <div className="elig-choice-wrap">
    {legend && <span className="elig-legend">{legend}</span>}
    <div className="elig-choice-group">
      {[["yes", "Oui"], ["no", "Non"]].map(([value, label]) => {
        const selected = field ? current?.[field] === value : current === value;
        return <button type="button" key={value} className={selected ? "elig-choice selected" : "elig-choice"} onClick={() => field ? setField(field, value) : setAnswer(value)}>{label}</button>;
      })}
    </div>
  </div>;

  return <>
    <Header/>
    <main className="eligibility-page">
      {step === -1 && <>
        <section className="dept-hero elig-hero">
          <div className="dept-hero-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(6,36,81,.96) 0%,rgba(6,36,81,.8) 60%,rgba(6,36,81,.45) 100%),url("${canadaHeroImage}")` }}/>
          <div className="container dept-hero-inner">
            <nav className="breadcrumb"><Link to="/">Accueil</Link><span>/</span><Link to="/programme-canada">Programme Canada</Link><span>/</span><strong>Test d’éligibilité</strong></nav>
            <span className="dept-badge">Test d’auto-éligibilité • 10 questions</span>
            <h1>Votre profil correspond-il au programme agricole Canada ?</h1>
            <p className="dept-subtitle">Une pré-qualification rapide, avant tout entretien.</p>
            <p className="dept-lead">Répondez aux 10 questions éliminatoires : passeport, expérience documentée, santé, anglais de base, budget et compréhension du modèle. Vos réponses sont résumées et envoyées à notre équipe sur WhatsApp.</p>
            <div className="dept-hero-actions">
              <button className="btn btn-red" onClick={startTest}>Commencer le test <ArrowRight size={16}/></button>
              <Link className="btn btn-outline light" to="/programme-canada"><ArrowLeft size={15}/> Retour au programme</Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="section-heading"><span></span><div><span className="eyebrow">LE PRINCIPE</span><h2>Comment ça marche ?</h2><p>10 questions, environ 5 minutes</p></div><span></span></div>
            <div className="canada-cards">
              <article className="canada-card"><span className="canada-card-icon">1</span><h3>Répondez honnêtement</h3><p>Chaque réponse est vérifiée automatiquement. Les critères bloquants sont signalés immédiatement.</p></article>
              <article className="canada-card"><span className="canada-card-icon">2</span><h3>Recevez un résultat indicatif</h3><p>Un résumé clair de votre profil, avec les points à régulariser avant toute suite.</p></article>
              <article className="canada-card"><span className="canada-card-icon">3</span><h3>Échangez avec notre équipe</h3><p>Envoyez le résumé sur WhatsApp. Vrai dossier et motivation sont confirmés en entretien.</p></article>
            </div>
            <div className="canada-checklist"><h3><ClipboardCheck size={18}/> Préparez ces éléments avant de commencer</h3><ul className="condition-list">
              <li><CheckCircle2 size={18}/><span>Votre passeport biométrique (année d’expiration)</span></li>
              <li><CheckCircle2 size={18}/><span>Une description de votre dernier travail physique (charge, heures)</span></li>
              <li><CheckCircle2 size={18}/><span>Photos/vidéos de travail et attestation du patron avec son numéro</span></li>
              <li><CheckCircle2 size={18}/><span>Le budget prévu (1 500 000 FCFA)</span></li>
            </ul></div>
            <div className="dept-notice elig-notice"><Info size={19}/><p>{eligibilityDisclaimer}</p></div>
          </div>
        </section>
      </>}

      {q && <>
        <section className="section elig-section">
          <div className="container elig-shell">
            <nav className="breadcrumb dark"><Link to="/">Accueil</Link><span>/</span><Link to="/programme-canada">Programme Canada</Link><span>/</span><strong>Test d’éligibilité</strong></nav>
            <div className="elig-top">
              <div><span className="eyebrow">QUESTION {String(step + 1).padStart(2, "0")} SUR {total}</span><h1>{q.title}</h1></div>
              <span className="elig-count">{step + 1}<small>/{total}</small></span>
            </div>
            <div className="elig-progress"><i style={{ width: `${((step + 1) / total) * 100}%` }}/></div>
            <div className="elig-card">
              <div className="elig-card-head">
                <span className="elig-qnum">{String(step + 1).padStart(2, "0")}</span>
                <div><h2>{q.text}</h2>{q.hint && <p className="elig-hint">{q.hint}</p>}</div>
              </div>

              <div className="elig-fields">
                {q.type === "yesno" && choiceGroup("Choisissez une réponse")}

                {q.type === "proof" && <>
                  <label className="elig-label">Décrivez votre dernier travail physique
                    <textarea rows="4" placeholder="Ex. : manœuvre sur une ferme, sacs de 25 kg, 8 h par jour, en extérieur…" value={current?.description || ""} onChange={(e) => setField("description", e.target.value)}/>
                  </label>
                  {choiceGroup("Avez-vous des photos/vidéos et une attestation de votre patron avec son numéro ?", "proof")}
                </>}

                {q.type === "health" && <>
                  {choiceGroup("Pouvez-vous travailler 10h debout sous -10°C ou +35°C et soulever 25kg toute la journée ?", "capacity")}
                  {choiceGroup("Avez-vous mal de dos chronique, hypertension ou problèmes respiratoires ?", "issues")}
                </>}

                {(q.type === "english" || q.type === "text" || q.type === "model") && <>
                  <label className="elig-label">Votre réponse
                    <textarea rows="3" placeholder={q.type === "english" ? "My name is…" : "Écrivez votre réponse avec vos mots…"} value={current || ""} onChange={(e) => setAnswer(e.target.value)}/>
                  </label>
                  {q.type === "model" && <div className="elig-expected"><strong>Réponse attendue :</strong> {q.expected}</div>}
                  {q.manual && <small className="elig-manual-note">Cette réponse ne bloque pas le test : elle sera évaluée en entretien par notre équipe.</small>}
                </>}
              </div>

              {attempted && !complete && <p className="elig-error"><AlertTriangle size={16}/> Veuillez répondre à cette question pour continuer.</p>}
              {complete && !q.manual && !evaluateAnswer(q, current).ok && <p className="elig-live-fail"><AlertTriangle size={16}/> <span><strong>Ce critère bloque la pré-qualification.</strong> {q.failText}</span></p>}

              <div className="elig-nav">
                <button className="btn btn-outline" onClick={() => goTo(step - 1)}><ArrowLeft size={15}/> Précédent</button>
                <button className="btn btn-red" onClick={next}>{step === total - 1 ? "Voir mon résultat" : "Question suivante"} <ArrowRight size={15}/></button>
              </div>
            </div>
            <p className="elig-disclaimer">{eligibilityDisclaimer}</p>
          </div>
        </section>
      </>}

      {result && <>
        <section className="section elig-result-section">
          <div className="container elig-shell">
            <nav className="breadcrumb dark"><Link to="/">Accueil</Link><span>/</span><Link to="/programme-canada">Programme Canada</Link><span>/</span><strong>Résultat</strong></nav>
            <div className={result.passed ? "elig-result-banner ok" : "elig-result-banner fail"}>
              <span className="elig-result-icon">{result.passed ? <CheckCircle2 size={30}/> : <AlertTriangle size={30}/>}</span>
              <div>
                <span className="eyebrow">RÉSULTAT INDICATIF</span>
                <h1>{result.passed ? "Pré-qualification positive" : "Profil à compléter"}</h1>
                <p>{result.passed
                  ? "Vos réponses automatiques sont compatibles avec le programme. Votre motivation (Q8) et vos pièces justificatives restent à valider en entretien avec notre équipe et le CRIC partenaire."
                  : "Certains critères éliminatoires ne sont pas remplis. Vous pouvez régulariser ces points puis refaire le test, ou contacter notre équipe pour examiner votre situation."}</p>
              </div>
            </div>

            {result.failures.length > 0 && <div className="elig-fail-list">
              <h2><AlertTriangle size={18}/> Points à régulariser</h2>
              {result.failures.map((d) => <div className="elig-fail-item" key={d.q.id}><strong>{d.q.id.toUpperCase()} — {d.q.title}</strong><p>{d.q.failText}</p></div>)}
            </div>}

            {result.manual.map((d) => <div className="elig-manual-result" key={d.q.id}><Info size={18}/><p><strong>Évaluation manuelle — {d.q.title} :</strong> « {answerLabel(d.q, d.a)} ». Notre équipe en discutera avec vous en entretien.</p></div>)}

            <div className="elig-recap">
              <h2>Récapitulatif de vos réponses</h2>
              <ul>{result.details.map((d) => <li key={d.q.id} className={!d.q.manual && !d.ok ? "bad" : ""}>
                <span className="elig-recap-icon">{d.q.manual ? <Info size={14}/> : d.ok ? <CheckCircle2 size={14}/> : <X size={14}/>}</span>
                <div><strong>{d.q.id.toUpperCase()} — {d.q.title}</strong><p>{answerLabel(d.q, d.a)}</p></div>
              </li>)}</ul>
            </div>

            <div className="elig-actions">
              <a className="btn btn-whatsapp" href={resultWaLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Envoyer mon résultat sur WhatsApp</a>
              <button className="btn btn-outline" onClick={restart}><RotateCcw size={15}/> Refaire le test</button>
              <Link className="btn btn-outline" to="/programme-canada">Voir le programme</Link>
            </div>
            <div className="dept-notice elig-notice"><Info size={19}/><p>{eligibilityDisclaimer}</p></div>
          </div>
        </section>
      </>}
    </main>
    <Footer/>
    <a className="floating-whatsapp" href={resultWaLink} target="_blank" rel="noreferrer" aria-label="Contacter sur WhatsApp"><MessageCircle/><span>Contactez-nous<br/>sur WhatsApp</span></a>
  </>;
}
