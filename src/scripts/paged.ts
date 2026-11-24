// Progressive reveal of long lists. Everything is in the DOM (SEO, no-JS); only the display is limited.
// <section data-paged data-size-mobile="3" data-size-desktop="6"> with items [data-page-item] and a [data-more] button alone in its wrapper (hidden by default, shown by this script).
// Without data-size-desktop, the whole list is shown on desktop.
// Optional filter: [data-filter="x"] buttons (aria-pressed) show only items whose data-category is x ("all" shows everything). The buttons start hidden and are revealed here, so without JS everything is listed.
const mobile = window.matchMedia('(max-width: 640px)');

document.querySelectorAll<HTMLElement>('[data-paged]').forEach((root) => {
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-page-item]'));
  const button = root.querySelector<HTMLButtonElement>('[data-more]');
  const wrap = button?.parentElement;
  if (!button || !wrap) return;

  const sizeMobile = Number(root.dataset.sizeMobile) || 3;
  const sizeDesktop = Number(root.dataset.sizeDesktop) || items.length;
  const size = () => (mobile.matches ? sizeMobile : sizeDesktop);

  const filters = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  let current = 'all';
  let shown = size();
  const render = () => {
    const visible = items.filter((el) => current === 'all' || el.dataset.category?.split(' ').includes(current));
    items.forEach((el) => (el.hidden = !visible.includes(el) || visible.indexOf(el) >= shown));
    wrap.hidden = shown >= visible.length;
  };

  if (filters.length) {
    (filters[0].parentElement as HTMLElement).hidden = false;
    filters.forEach((btn) =>
      btn.addEventListener('click', () => {
        current = btn.dataset.filter ?? 'all';
        shown = size();
        filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      }),
    );
  }

  button.addEventListener('click', () => {
    shown += size();
    render();
  });
  // Rotating or resizing across the breakpoint never hides what was already revealed.
  mobile.addEventListener('change', () => {
    shown = Math.max(shown, size());
    render();
  });
  render();
});
