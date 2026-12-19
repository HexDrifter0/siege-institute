// Sliding "pill" behind the active tab. The front edge moves first and the
// back edge catches up. Pure CSS pseudo-element driven by CSS variables, so
// React never sees an extra DOM node.
export const GLIDE_SELECTOR = '.floor-tabs,.site-tabs,.side-tabs,.lang-switch,.nav-group-items';
const ACTIVE_SELECTOR = '.active,[aria-selected="true"],[aria-current="page"]';

export function positionPill(container: HTMLElement): void {
  const active = container.querySelector<HTMLElement>(ACTIVE_SELECTOR);
  if (!active || active.offsetParent === null) { container.classList.remove('gp-on'); return; }
  const c = container.getBoundingClientRect();
  const a = active.getBoundingClientRect();
  const left = a.left - c.left + container.scrollLeft;
  const top = a.top - c.top + container.scrollTop;
  const prev = Number(container.dataset.gpLeft ?? left);
  const prevTop = Number(container.dataset.gpTop ?? top);
  container.dataset.gpDir = left > prev || top > prevTop ? 'fwd' : left < prev || top < prevTop ? 'back' : (container.dataset.gpDir ?? 'fwd');
  container.dataset.gpLeft = String(left);
  container.dataset.gpTop = String(top);
  const s = container.style;
  s.setProperty('--gp-l', `${left}px`);
  s.setProperty('--gp-t', `${top}px`);
  s.setProperty('--gp-r', `${container.clientWidth - left - a.width}px`);
  s.setProperty('--gp-b', `${container.clientHeight - top - a.height}px`);
  container.classList.add('gp-on');
}

export function installGlidePills(root: Document = document): () => void {
  if (typeof window === 'undefined' || !('MutationObserver' in window)) return () => {};
  let frame = 0;
  const update = () => { frame = 0; root.querySelectorAll<HTMLElement>(GLIDE_SELECTOR).forEach(positionPill); };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const mo = new MutationObserver(schedule);
  mo.observe(root.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-selected', 'aria-current'] });
  window.addEventListener('resize', schedule, { passive: true });
  root.fonts?.ready.then(schedule).catch(() => {});
  schedule();
  return () => { mo.disconnect(); window.removeEventListener('resize', schedule); if (frame) cancelAnimationFrame(frame); };
}
