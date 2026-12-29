import { useEffect, type RefObject } from "react";

type MotionContext = { revert: () => void };
type Gsap = {
  registerPlugin: (...plugins: unknown[]) => void;
  context: (fn: () => void, scope: Element) => MotionContext;
  fromTo: (targets: unknown, from: object, to: object) => unknown;
};
let pending: Promise<Gsap | null> | undefined;
function loadMotion() {
  if (!pending) {
    const core = "gsap";
    const trigger = "gsap/ScrollTrigger";
    pending = Promise.all([
      import(/* @vite-ignore */ core),
      import(/* @vite-ignore */ trigger)
    ]).then(([g, t]) => {
      const gsap = (g.gsap || g.default) as Gsap;
      gsap.registerPlugin(t.ScrollTrigger || t.default);
      return gsap;
    }).catch(() => null);
  }
  return pending;
}
export function usePageMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: MotionContext | undefined;
    let observer: IntersectionObserver | undefined;
    let active = true;
    function clear() {
      context?.revert();
      observer?.disconnect();
      ref.current?.querySelectorAll(".motion-seen").forEach(node => node.classList.remove("motion-seen"));
    }
    function start() {
      clear();
      const el = ref.current;
      if (!el) return;
      if (media.matches) { el.dataset.motionEngine = "reduced"; return; }
      loadMotion().then(gsap => {
        if (!active || media.matches || !ref.current) return;
        const el = ref.current;
        el.dataset.motionEngine = gsap ? "gsap" : "css";
        if (!gsap) {
          if ("IntersectionObserver" in window) {
            observer = new IntersectionObserver(entries => entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add("motion-seen");
                observer?.unobserve(entry.target);
              }
            }), { threshold: .12 });
            el.querySelectorAll("[data-motion]").forEach(node => observer?.observe(node));
          }
          return;
        }
        context = gsap.context(() => {
          el.querySelectorAll<HTMLElement>("[data-motion]").forEach(node => {
            gsap.fromTo(node, { y: 20, opacity: .72 }, {
              y: 0, opacity: 1, duration: .65, ease: "power2.out",
              scrollTrigger: { trigger: node, start: "top 94%", once: true }
            });
          });
        }, el);
      });
    }
    start();
    media.addEventListener("change", start);
    return () => { active = false; clear(); media.removeEventListener("change", start); };
  }, [ref]);
}
export function useSlideMotion(ref: RefObject<HTMLElement | null>, slide: number) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    let context: MotionContext | undefined;
    if (!media.matches) loadMotion().then(gsap => {
      if (!active || media.matches || !ref.current) return;
      const el = ref.current;
      if (!gsap) { el.classList.add("slide-fallback"); return; }
      context = gsap.context(() => {
        gsap.fromTo(el.querySelectorAll("[data-slide-in]"), { y: 14, opacity: .65 },
          { y: 0, opacity: 1, duration: .55, stagger: .06, ease: "power2.out" });
      }, el);
    });
    return () => { active = false; context?.revert(); ref.current?.classList.remove("slide-fallback"); };
  }, [ref, slide]);
}
