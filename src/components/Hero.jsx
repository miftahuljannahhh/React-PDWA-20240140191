const Hero = () => {
  const stats = [
    { num: '3M+', label: '사용자', sub: 'Pengguna Aktif' },
    { num: '50+', label: '제품', sub: 'Produk' },
    { num: '120+', label: '팀원', sub: 'Tim Global' },
    { num: '$40M', label: '투자', sub: 'Pendanaan' },
  ]

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-zinc-950 pt-20">

      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.06) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-pink-600/8 rounded-full blur-2xl pointer-events-none" />

      {/* Korean decorative text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-2 opacity-10 select-none pointer-events-none">
        <div className="w-px h-16 bg-violet-400" />
        <p className="font-korean text-violet-300 text-xs tracking-[0.5em] writing-mode-vertical"
          style={{ writingMode: 'vertical-rl' }}>
          서울 · 자카르타 · 미래를 향해
        </p>
        <div className="w-px h-16 bg-violet-400" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative py-16 w-full">

        {/* Top badge */}
        <div className="inline-flex items-center gap-3 border border-violet-500/30 bg-violet-500/5 px-4 py-2 mb-10">
          <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
          <span className="font-mono text-[10px] text-violet-400 tracking-widest uppercase">
            Series B · $40M · Seoul × Jakarta
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Korean subtitle */}
            <p className="font-korean text-zinc-500 text-sm mb-3 tracking-widest">
              미래를 코딩하다 — Mengkode Masa Depan
            </p>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white mb-6">
              Inovasi Tanpa
              <br />
              <span className="text-violet-400 italic neon-text">Batas</span> untuk
              <br />
              Masa Depan.
            </h1>

            <p className="font-body text-zinc-400 text-lg leading-relaxed mb-10 max-w-lg">
              Sandbox adalah startup teknologi asal Seoul yang membangun ekosistem digital
              untuk menghubungkan ide-ide brilian dengan dunia nyata.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#services" className="btn-primary">Lihat Layanan →</a>
              <a href="#about" className="btn-ghost">Tentang Kami</a>
            </div>

            {/* Trust line */}
            <div className="flex items-center gap-3 mt-10">
              <div className="flex -space-x-2">
                {['DS', 'DM', 'JP', 'CS'].map((i, idx) => (
                  <div key={i}
                    className="w-7 h-7 rounded-full border-2 border-zinc-950 flex items-center justify-center text-[8px] font-bold text-white"
                    style={{ background: ['#7c3aed','#6d28d9','#5b21b6','#4c1d95'][idx] }}>
                    {i}
                  </div>
                ))}
              </div>
              <p className="font-body text-xs text-zinc-500">
                Dipercaya <span className="text-violet-400 font-medium">3 juta+</span> pengguna di Asia
              </p>
            </div>
          </div>

          {/* Right: terminal-style card */}
          <div className="hidden lg:block">
            <div className="bg-zinc-900 border border-zinc-800 rounded-none overflow-hidden shadow-2xl shadow-violet-950/50">
              {/* Terminal bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800 border-b border-zinc-700">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="font-mono text-[10px] text-zinc-500 ml-2">sandbox_os — terminal</span>
              </div>
              {/* Terminal content */}
              <div className="p-6 font-mono text-sm space-y-3">
                <p><span className="text-violet-400">→</span> <span className="text-zinc-500">system</span> <span className="text-white">initializing sandbox...</span></p>
                <p><span className="text-green-400">✓</span> <span className="text-zinc-400">AI engine</span> <span className="text-green-400">online</span></p>
                <p><span className="text-green-400">✓</span> <span className="text-zinc-400">cloud infra</span> <span className="text-green-400">connected</span></p>
                <p><span className="text-green-400">✓</span> <span className="text-zinc-400">fintech core</span> <span className="text-green-400">ready</span></p>
                <p><span className="text-blue-400">→</span> <span className="text-zinc-400">users online</span> <span className="text-white">3,241,892</span> <span className="text-violet-400 animate-pulse">■</span></p>
                <p><span className="text-yellow-400">→</span> <span className="text-zinc-400">location</span> <span className="text-white">Seoul 🇰🇷 · Jakarta 🇮🇩</span></p>
                <div className="border-t border-zinc-800 mt-4 pt-4">
                  <p className="text-zinc-600 text-xs"># 샌드박스 기술 주식회사</p>
                  <p className="text-zinc-600 text-xs"># Sandbox Technologies Inc.</p>
                  <p className="text-violet-400 text-xs mt-2 animate-pulse">_</p>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="flex gap-3 mt-4">
              {[
                { label: 'Series B', val: '$40M', color: 'violet' },
                { label: 'Users', val: '3M+', color: 'blue' },
                { label: 'Uptime', val: '99.9%', color: 'green' },
              ].map((b) => (
                <div key={b.label} className="flex-1 bg-zinc-900 border border-zinc-800 p-3 text-center hover:border-violet-500/50 transition-all duration-300">
                  <p className={`font-display text-lg font-bold ${b.color === 'violet' ? 'text-violet-400' : b.color === 'blue' ? 'text-blue-400' : 'text-green-400'}`}>{b.val}</p>
                  <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">{b.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-20 bg-zinc-800">
          {stats.map((s) => (
            <div key={s.label} className="bg-zinc-950 px-8 py-6 hover:bg-zinc-900 transition-colors duration-300 group">
              <p className="font-korean text-zinc-600 text-xs mb-1 group-hover:text-violet-400 transition-colors">{s.label}</p>
              <p className="font-display text-3xl text-white font-bold mb-1">{s.num}</p>
              <p className="font-body text-xs text-zinc-500">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero