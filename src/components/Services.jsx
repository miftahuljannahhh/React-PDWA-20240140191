const services = [
  { id: '01', ko: '플랫폼', title: 'SandboxOS Platform', desc: 'All-in-one platform untuk manajemen bisnis digital — HR, keuangan, hingga operasional dalam satu dashboard.', points: ['Smart dashboard', 'Real-time analytics', 'Multi-platform'], color: '#7c3aed' },
  { id: '02', ko: '인공지능', title: 'AI & Machine Learning', desc: 'Solusi kecerdasan buatan untuk otomasi proses bisnis dan pengambilan keputusan berbasis data.', points: ['Predictive analytics', 'NLP & chatbot', 'Computer vision'], color: '#2563eb' },
  { id: '03', ko: '클라우드', title: 'Cloud Infrastructure', desc: 'Infrastruktur cloud yang aman, scalable, dan hemat biaya. 99.9% uptime SLA guaranteed.', points: ['Auto-scaling', 'Multi-region', '99.9% uptime'], color: '#0891b2' },
  { id: '04', ko: '핀테크', title: 'Fintech Solutions', desc: 'Ekosistem pembayaran digital dan layanan keuangan terintegrasi untuk bisnis modern.', points: ['Payment gateway', 'Digital wallet', 'Open banking API'], color: '#059669' },
  { id: '05', ko: '개발 도구', title: 'Developer Tools', desc: 'SDK dan tools untuk developer membangun aplikasi lebih cepat di atas ekosistem Sandbox.', points: ['REST & GraphQL API', 'SDK multi-bahasa', 'Dev environment'], color: '#d97706' },
  { id: '06', ko: '보안', title: 'Cybersecurity', desc: 'Proteksi end-to-end untuk data dan infrastruktur digital dari ancaman siber modern.', points: ['Penetration testing', 'Zero-trust arch', 'Compliance audit'], color: '#dc2626' },
]

const Services = () => (
  <section id="services" className="py-24 bg-zinc-950">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <div className="section-tag mb-5">서비스 — Layanan Kami</div>
          <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">
            Solusi teknologi untuk
            <br />
            <span className="text-violet-400">setiap tantangan digital.</span>
          </h2>
        </div>
        <p className="font-body text-zinc-500 text-sm leading-relaxed max-w-xs">
          Ekosistem teknologi lengkap yang saling terintegrasi untuk mendorong pertumbuhan bisnis Anda.
        </p>
      </div>

      {/* Featured */}
      <div className="relative bg-zinc-900 border border-zinc-800 hover:border-violet-500/40 p-10 md:p-14 mb-5 overflow-hidden transition-all duration-500 group">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(124,58,237,0.1) 0%, transparent 60%)' }} />
        <div className="absolute top-6 right-8 font-korean text-8xl text-white/[0.03] select-none font-bold">플랫폼</div>
        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-zinc-500">01</span>
              <span className="font-korean text-violet-400 text-xs">플랫폼</span>
              <span className="bg-violet-500/20 text-violet-300 font-mono text-[9px] px-2 py-0.5 uppercase tracking-widest">Featured</span>
            </div>
            <h3 className="font-display text-3xl text-white mb-4">SandboxOS Platform</h3>
            <p className="font-body text-zinc-400 leading-relaxed">
              All-in-one platform untuk manajemen bisnis digital. Dari HR, keuangan, hingga operasional
              dalam satu dashboard yang powerful dan intuitif.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Smart Dashboard', 'AI Insights', 'Real-time Data', 'Team Collab', 'Auto Reports', 'Multi-platform'].map((f) => (
              <div key={f} className="bg-zinc-800 border border-zinc-700 p-3 text-center hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-200">
                <p className="font-body text-[10px] text-zinc-400 leading-snug">{f}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {services.slice(1).map((s) => (
          <div key={s.id} className="glow-card p-6 group cursor-default">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-zinc-600">{s.id}</span>
                <span className="font-korean text-[10px]" style={{ color: s.color + 'aa' }}>{s.ko}</span>
              </div>
              <div className="w-6 h-6 flex items-center justify-center rounded-full"
                style={{ background: s.color + '20' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
              </div>
            </div>
            <h3 className="font-display text-lg text-white mb-3 group-hover:text-violet-300 transition-colors">{s.title}</h3>
            <p className="font-body text-sm text-zinc-500 leading-relaxed mb-5">{s.desc}</p>
            <div className="border-t border-zinc-800 pt-4 space-y-1.5">
              {s.points.map((p) => (
                <div key={p} className="flex items-center gap-2 font-body text-xs text-zinc-600">
                  <span style={{ color: s.color }}>▸</span>{p}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Services