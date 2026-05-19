const Footer = () => {
  const year = new Date().getFullYear()
  const links = {
    '제품 — Produk': ['SandboxOS', 'AI & ML', 'Cloud', 'Fintech', 'Dev Tools'],
    '회사 — Perusahaan': ['Tentang Kami', 'Tim Kami', 'Karir', 'Blog'],
    '연락처 — Kontak': ['Seoul HQ', 'Jakarta Hub', 'hello@sandboxtech.io'],
  }

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      {/* CTA */}
      <div className="border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.08) 0%, transparent 60%)' }} />
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6 relative">
          <div>
            <p className="font-korean text-zinc-600 text-sm mb-2">지금 시작하세요</p>
            <h3 className="font-display text-3xl md:text-4xl text-white">
              Bergabung dengan <span className="text-violet-400 italic">3 juta+</span> pengguna.
            </h3>
          </div>
          <a href="#contact"
            className="flex-shrink-0 bg-violet-600 hover:bg-violet-500 text-white px-8 py-4 font-body font-semibold text-sm transition-colors duration-200 inline-flex items-center gap-2 shadow-lg shadow-violet-900/50">
            시작하기 — Mulai Gratis →
          </a>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 bg-violet-600 blur-sm opacity-60" />
                <div className="relative w-7 h-7 bg-violet-600 flex items-center justify-center">
                  <span className="font-display text-white text-xs font-bold">S</span>
                </div>
              </div>
              <div>
                <span className="font-display text-white font-bold text-lg">Sandbox</span>
                <span className="font-korean text-violet-400 text-xs ml-1.5 opacity-50">샌드박스</span>
              </div>
            </div>
            <p className="font-body text-zinc-500 text-xs leading-relaxed mb-5">
              Platform teknologi masa depan untuk Asia dan dunia. 서울에서 자카르타까지.
            </p>
            <div className="flex gap-2">
              {['in','tw','gh'].map((s) => (
                <div key={s} className="w-8 h-8 border border-zinc-700 flex items-center justify-center hover:border-violet-500 hover:bg-violet-500/10 transition-all duration-200 cursor-pointer">
                  <span className="font-mono text-[9px] text-zinc-500">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="font-mono text-[10px] text-violet-400 uppercase tracking-widest mb-4 leading-snug">{group}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="font-body text-xs text-zinc-500 hover:text-white transition-colors duration-200">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] text-zinc-600">© {year} Sandbox Technologies Inc. · 샌드박스 기술 주식회사</p>
          <p className="font-mono text-[10px] text-zinc-700 uppercase tracking-widest">Built with React + Vite + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer