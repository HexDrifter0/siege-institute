/** Horizontal error shake for a form field; does nothing with reduced motion. */
export function shakeField(target: string | HTMLElement | null) {
  if (typeof document === 'undefined') return;
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  el.classList.remove('si-shake');
  void el.offsetWidth;
  el.classList.add('si-shake');
  el.addEventListener('animationend', () => el.classList.remove('si-shake'), { once: true });
}
