import type { SVGProps } from "react";
type Name = "lift" | "arrow" | "up" | "tools" | "access" | "shield" | "clock" | "building" | "menu" | "close" | "image" | "check";
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: Name }) {
  const paths: Record<Name, React.ReactNode> = {
    lift: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 21V7h8v14M12 7v14M9 5h6"/></>,
    arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
    up: <><path d="M7 17 17 7M7 7h10v10"/></>,
    tools: <><path d="M14 5a5 5 0 0 0-5 7L3 18l3 3 6-6a5 5 0 0 0 7-6l-4 3-3-3 3-4z"/></>,
    access: <><circle cx="12" cy="4" r="2"/><path d="M4 8l8 3 8-3M12 11v5m0-2-5 7m5-7 5 7"/></>,
    shield: <><path d="M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6zM8 12l3 3 5-6"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></>,
    building: <><path d="M3 21h18M5 21V5l10-3v19m0-13 5 2v11M8 8h3m-3 4h3m-3 4h3"/></>,
    menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
    close: <><path d="m5 5 14 14M19 5 5 19"/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-6 4 4 3-3 5 5"/></>,
    check: <path d="m4 12 5 5L20 6"/>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
