import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../hooks/useScroll';

export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    return subscribeScroll(({ progress }) => {
      if (barRef.current) {
        barRef.current.style.width = `${progress}%`;
      }
    });
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-0.5 z-[60] bg-slate-800">
      <div
        ref={barRef}
        className="h-full w-0 bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-500 bg-[length:200%_auto] animate-gradient shadow-[0_0_10px_rgba(34,211,238,0.5)]"
      />
    </div>
  );
}
