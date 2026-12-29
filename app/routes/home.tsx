import { useEffect, useRef, useState } from "react";
import { Icon } from "../icons";
import { usePageMotion, useSlideMotion } from "../motion";
import { BuilderForm } from "../../src/components/BuilderForm";

export function meta() {
  return [{ title: "Ascensories | Ascensores y accesibilidad" }, { name: "description", content: "Instalación, mantenimiento, modernización y accesibilidad para edificios. Consulta tu proyecto con Ascensories." }];
}

const slides = [
  { title: "Ascensores para cada edificio.", text: "Instalación, mantenimiento y accesibilidad para comunidades y viviendas.", target: "#servicios", action: "Explorar servicios", caption: "Diseño de cabina" },
  { title: "Moderniza tu ascensor.", text: "Renueva la cabina y estudia las mejoras de tu instalación.", target: "#modernizaciones", action: "Ver modernizaciones", caption: "Fotografía de modernización" },
  { title: "Accesibilidad en tu edificio.", text: "Descubre plataformas y salvaescaleras para superar barreras de acceso.", target: "#accesibilidad", action: "Ver accesibilidad", caption: "Fotografía de accesibilidad" }
];

const primary = [
  { id: "instalacion", icon: "lift" as const, title: "Instalación de ascensores", text: "Ascensores interiores y exteriores para edificios que aún no disponen de ellos." },
  { id: "mantenimiento", icon: "tools" as const, title: "Mantenimiento y reparación", text: "Revisiones y asistencia técnica para cuidar el funcionamiento de tu ascensor." },
  { id: "accesibilidad", icon: "access" as const, title: "Soluciones de accesibilidad", text: "Plataformas y salvaescaleras adaptados a las necesidades de cada espacio." }
];
const more = [
  { id: "productos", title: "Productos", text: "Consulta las opciones de ascensores, elevadores y plataformas para tu edificio." },
  { id: "inspecciones", title: "Inspecciones de industria", text: "Infórmate sobre la preparación de tu instalación para las inspecciones periódicas." },
  { id: "modernizaciones", title: "Modernizaciones", text: "Estudia la renovación de la cabina, las puertas y otros elementos de tu ascensor." },
  { id: "auxiliares", title: "Servicios auxiliares", text: "Consulta las soluciones complementarias para elevadores y accesos." },
  { id: "cabinas", title: "Puertas y cabinas", text: "Explora opciones de acabados y configuraciones para las puertas y cabinas." }
];
const faq = [
  ["¿Se puede instalar un ascensor en un edificio sin espacio interior?", "La viabilidad depende del edificio. Podemos estudiar el hueco disponible y las posibles soluciones exteriores."],
  ["¿Qué información necesito para pedir presupuesto?", "Indica el tipo de edificio, las plantas y la necesidad que quieres resolver. Si tienes planos, menciona que dispones de ellos."],
  ["¿Puedo consultar ayudas para la instalación?", "Puedes solicitar orientación sobre las ayudas y opciones de financiación al describir tu proyecto."]
];

export default function Home() {
  const page = useRef<HTMLElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => { if (reduced.matches) setPlaying(false); };
    const onVisibility = () => setVisible(!document.hidden);
    onPreference();
    onVisibility();
    reduced.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .2 })
      : null;
    if (hero.current) observer?.observe(hero.current);
    return () => {
      reduced.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!playing || hovered || focusPaused || !visible || !inView) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % slides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [index, playing, hovered, focusPaused, visible, inView]);
  usePageMotion(page);
  useSlideMotion(hero, index);
  const slide = slides[index];
  useEffect(() => {
    function openTarget() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
    }
    function onLink(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin === window.location.origin && url.hash) {
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (target instanceof HTMLDetailsElement) target.open = true;
      }
    }
    openTarget();
    window.addEventListener("hashchange", openTarget);
    document.addEventListener("click", onLink);
    return () => { window.removeEventListener("hashchange", openTarget); document.removeEventListener("click", onLink); };
  }, []);
  function move(direction: number) { setIndex(current => (current + direction + slides.length) % slides.length); }

  return <main ref={page}>
    <section className="hero" ref={hero} aria-label="Soluciones de Ascensories" aria-roledescription="carrusel"
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(true); }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false); }}>
      <div className="hero-stage">
        <div className="hero-copy" key={index} aria-live={playing && !focusPaused ? "off" : "polite"}>
          <div className="hero-brand" data-slide-in>Ascensories</div>
          <h1 data-slide-in>{slide.title}</h1>
          <p data-slide-in>{slide.text}</p>
          <div data-slide-in><a className="button" href={slide.target} onClick={() => {
            const target = document.querySelector(slide.target);
            if (target instanceof HTMLDetailsElement) target.open = true;
          }}>{slide.action}<Icon name="arrow"/></a></div>
        </div>
        <figure className="hero-visual">
          {index === 0 ? <img src="/assets/ascensor-lobby.jpg" width="1536" height="1024" alt="Ascensor integrado en un vestíbulo de piedra natural"/> :
            <div className="hero-slot"><Icon name="image"/><span>{slide.caption}</span></div>}
          {index === 0 && <figcaption>{slide.caption}</figcaption>}
        </figure>
      </div>
      <div className="hero-controls"><div className="container controls-inner">
        <div className="slide-select" aria-label="Elegir diapositiva">{slides.map((s, i) => <button key={s.title} type="button" aria-label={"Diapositiva " + (i+1) + ": " + s.title} aria-pressed={i === index} onClick={() => setIndex(i)}><span>0{i+1}</span></button>)}</div>
        <div className="slide-arrows"><button type="button" className="rotation-toggle" onClick={() => { setPlaying(!playing); setFocusPaused(false); }} aria-label={playing ? "Pausar rotación automática" : "Reanudar rotación automática"}>{playing ? "Pausar" : "Reproducir"}</button><button type="button" aria-label="Diapositiva anterior" onClick={() => move(-1)}><Icon name="arrow" className="reverse"/></button><button type="button" aria-label="Diapositiva siguiente" onClick={() => move(1)}><Icon name="arrow"/></button></div>
      </div></div>
    </section>
    <section className="section container intro" id="servicios">
      <div className="intro-head" data-motion><h2>Empresa de ascensores</h2><p>Soluciones de elevación para comunidades y viviendas particulares.</p></div>
      <div className="service-list">{primary.map((s, i) => <article className="service-row" id={s.id} key={s.id} data-motion>
        <span className="service-number">0{i+1}</span><Icon name={s.icon} className="service-symbol"/>
        <div><h3>{s.title}</h3><p>{s.text}</p></div>
        <a className="row-action" href="#contacto" aria-label={"Consultar sobre " + s.title}><Icon name="up"/></a>
      </article>)}</div>
    </section>
    <section className="directory"><div className="section container directory-grid">
      <div data-motion><h2>Más soluciones</h2><p>Consulta los servicios y las opciones para tu instalación.</p></div>
      <div className="directory-list">{more.map(s => <details key={s.id} id={s.id}>
        <summary>{s.title}<span className="expand" aria-hidden="true"/></summary><p>{s.text}</p><a href="#contacto">Consultar este servicio</a>
      </details>)}</div>
    </div></section>
    <section className="section container projects" id="proyectos">
      <div className="section-line" data-motion><h2>Proyectos</h2><p>Instalaciones y modernizaciones.</p></div>
      <div className="project-grid">{["Instalaciones", "Modernizaciones"].map(name => <figure key={name}>
        <div className="photo-space"><Icon name="image"/><span>Espacio para fotografía</span></div><figcaption>{name}</figcaption>
      </figure>)}</div>
    </section>
    <section className="about" id="nosotros"><div className="section container about-grid">
      <h2 data-motion>Tu ascensor en buenas manos.</h2>
      <div><p>En Ascensories estudiamos las necesidades de tu edificio y te orientamos sobre instalación, mantenimiento y accesibilidad.</p>
      <a className="button" href="#contacto">Consultar proyecto <Icon name="arrow"/></a></div>
    </div></section>
    <section className="section container faq" id="preguntas">
      <h2 data-motion>Preguntas frecuentes</h2>
      <div className="directory-list">{faq.map(([q,a]) => <details key={q}><summary>{q}<span className="expand" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
    </section>
    <section className="contact-section" id="contacto"><div className="section container contact-grid">
      <div data-motion><h2>Solicita presupuesto.</h2><p>Cuéntanos qué necesitas y describe tu edificio.</p></div>
      <BuilderForm slug="presupuesto" submitLabel="Enviar solicitud" className="contact-form"/>
    </div></section>
  </main>;
}
