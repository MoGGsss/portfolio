import { useEffect } from 'react';

let rafId = null;
const listeners = new Set();

function flush() {
  rafId = null;
  const y = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (y / docHeight) * 100 : 0;
  listeners.forEach((fn) => fn({ y, progress }));
}

function onScroll() {
  if (rafId === null) {
    rafId = requestAnimationFrame(flush);
  }
}

export function subscribeScroll(callback) {
  listeners.add(callback);
  if (listeners.size === 1) {
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  flush();
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}
