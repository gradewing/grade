import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, Links, Meta, Outlet, Scripts } from "react-router";
import { Icon } from "./icons";
import "./styles.css";

export const serviceLinks = [
  ["productos", "Productos"], ["mantenimiento", "Mantenimiento"],
  ["inspecciones", "Inspecciones de industria"], ["modernizaciones", "Modernizaciones"],
  ["instalacion", "Edificios sin ascensor"], ["auxiliares", "Servicios auxiliares"],
  ["cabinas", "Puertas y cabinas"], ["accesibilidad", "Accesibilidad"]
];

export function Brand() {
  return <Link className="brand" to="/" aria-label="Ascensories, inicio">
    <span className="brand-mark"><Icon name="lift"/></span>
    <span>Ascensories<span className="brand-dot">.</span></span>
  </Link>;
}

const information: Record<string, string> = {
  "Política de privacidad": "La información del formulario se utiliza para atender tu solicitud. Los datos del responsable y los plazos de conservación están pendientes de completar.",
  "Política de cookies": "Este sitio guarda tu elección de preferencias en el navegador. Puedes cambiarla desde el pie de página.",
  "Aviso legal": "Los datos legales de Ascensories están pendientes de completar.",
  "Política de calidad": "La información sobre la política de calidad de Ascensories está pendiente de completar.",
  "Certificados": "Los certificados de Ascensories se incorporarán cuando estén disponibles.",
  "Trabaja con nosotros": "Para consultar oportunidades de colaboración, utiliza el formulario de contacto."
};

export function PreviewLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [cookies, setCookies] = useState(false);
  const [info, setInfo] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    try { setCookies(!localStorage.getItem("ascensories-preferences")); } catch {}
  }, []);
  useEffect(() => {
    if (info && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [info]);
  function choose(value: string) {
    try { localStorage.setItem("ascensories-preferences", value); } catch {}
    setCookies(false);
  }
  function closeMenu() { setOpen(false); if (menu.current) menu.current.open = false; }
  function showInfo(title: string) { setInfo(title); }
  return <div className="site">
    <div className="utility"><div className="container utility-inner"><span>Ascensores y accesibilidad</span><a href="#contacto">Atención y presupuestos <Icon name="up"/></a></div></div>
    <header className="site-header"><div className="container header-inner">
      <Brand />
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Cerrar" : "Menú"} <Icon name={open ? "close" : "menu"}/></button>
      <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label="Navegación principal">
        <details ref={menu} className="nav-details"><summary>Servicios <span className="chevron"/></summary>
          <div className="nav-panel">{serviceLinks.map(([id, label]) => <a key={id} href={"/#" + id} onClick={closeMenu}>{label}</a>)}</div>
        </details>
        <a href="/#proyectos" onClick={closeMenu}>Proyectos</a>
        <a href="/#nosotros" onClick={closeMenu}>Nosotros</a>
        <a className="nav-cta" href="/#contacto" onClick={closeMenu}>Contacto <Icon name="arrow"/></a>
      </nav>
    </div></header>
    {children}
    <footer className="site-footer"><div className="container footer-main">
      <div><Brand/><p>Ascensores y soluciones de accesibilidad.</p></div>
      <div className="footer-links"><a href="/#servicios">Servicios</a><a href="/#preguntas">Preguntas frecuentes</a><button type="button" onClick={() => showInfo("Trabaja con nosotros")}>Trabaja con nosotros</button></div>
      <div className="footer-links">{["Política de calidad","Certificados","Política de privacidad","Política de cookies","Aviso legal"].map(t => <button key={t} type="button" onClick={() => showInfo(t)}>{t}</button>)}</div>
    </div><div className="container footer-bottom"><span>Ascensories</span><button type="button" onClick={() => setCookies(true)}>Preferencias de cookies</button></div></footer>
    {cookies && <aside className="cookie-notice" aria-label="Preferencias de cookies">
      <div><strong>Preferencias de cookies</strong><p>Guarda tu elección para futuras visitas.</p></div>
      <div className="cookie-actions"><button type="button" className="cookie-secondary" onClick={() => showInfo("Política de cookies")}>Leer más</button><button type="button" className="cookie-secondary" onClick={() => choose("rechazar")}>Rechazar</button><button type="button" className="cookie-accept" onClick={() => choose("aceptar")}>Aceptar</button></div>
    </aside>}
    <dialog ref={dialog} className="info-dialog" onClose={() => setInfo("")} onClick={e => { if(e.target === e.currentTarget) dialog.current?.close(); }}>
      <button type="button" className="dialog-close" aria-label="Cerrar" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
      <h2>{info}</h2><p>{information[info]}</p>
      {info === "Trabaja con nosotros" && <a className="button" href="/#contacto" onClick={() => dialog.current?.close()}>Ir al contacto <Icon name="arrow"/></a>}
    </dialog>
  </div>;
}
export function Layout({ children }: { children: ReactNode }) {
  return <html lang="es"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><Meta/><Links/></head>
    <body><PreviewLayout>{children}</PreviewLayout><Scripts/></body></html>;
}
export function HydrateFallback() { return <main className="loading">Ascensories</main>; }
export default function App() { return <Outlet/>; }
