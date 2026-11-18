const STAGGER_MS = 70;
const STAGGER_CAP_MS = 350;

function siblingIndex(el: Element): number {
  const siblings = Array.from(el.parentElement?.children ?? []).filter((n) =>
    n.hasAttribute('data-reveal')
  );
  return Math.max(0, siblings.indexOf(el));
}

function initReveal() {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const delay = Math.min(siblingIndex(el) * STAGGER_MS, STAGGER_CAP_MS);
        el.style.transitionDelay = `${delay}ms`;
        el.setAttribute('data-shown', '1');
        obs.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -6% 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReveal);
} else {
  initReveal();
}
