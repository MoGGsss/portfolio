const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 100}%`,
  top: `${(i * 23 + 11) % 100}%`,
  size: i % 3 === 0 ? 'w-1.5 h-1.5' : 'w-1 h-1',
  delay: `${(i % 8) * 0.7}s`,
  duration: `${4 + (i % 5)}s`,
}));

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-slate-950">
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid opacity-30 animate-grid-drift"
        style={{ maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 80%)' }}
      />

      <div className="absolute top-[-15%] left-[-10%] w-[55%] h-[55%] rounded-full bg-cyan-500/20 blur-[120px] animate-aurora" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[50%] h-[50%] rounded-full bg-blue-600/15 blur-[110px] animate-aurora-2" />
      <div
        className="absolute top-[35%] right-[10%] w-[35%] h-[35%] rounded-full bg-violet-500/10 blur-[90px] animate-aurora"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="absolute bottom-[20%] left-[5%] w-[28%] h-[28%] rounded-full bg-cyan-400/10 blur-[80px] animate-aurora-2"
        style={{ animationDelay: '-3s' }}
      />

      {particles.map((p) => (
        <span
          key={p.id}
          className={`absolute rounded-full bg-cyan-400/40 animate-particle ${p.size}`}
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/60" />
    </div>
  );
}
