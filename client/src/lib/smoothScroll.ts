import type Lenis from "@studio-freight/lenis";

let scroller: Lenis | null = null;

export function setSmoothScroller(instance: Lenis | null) {
  scroller = instance;
}

export function scrollToSection(target: HTMLElement, reducedMotion: boolean) {
  if (scroller) {
    scroller.scrollTo(target, {
      offset: -112,
      immediate: reducedMotion,
      duration: 1.1,
    });
    return;
  }

  target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
}
