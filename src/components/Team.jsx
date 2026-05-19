const team = [
  { name: 'Do San Kim', ko: '김도산', role: 'CEO & Co-Founder', exp: '8 tahun', initials: 'DS', color: '#7c3aed', area: 'Visionary & Product' },
  { name: 'Seo Dal Mi', ko: '서달미', role: 'COO & Co-Founder', exp: '7 tahun', initials: 'DM', color: '#2563eb', area: 'Operations & Growth' },
  { name: 'Han Ji Pyeong', ko: '한지평', role: 'CFO & Investor', exp: '12 tahun', initials: 'JP', color: '#0891b2', area: 'Finance & Strategy' },
  { name: 'Lee Chul San', ko: '이철산', role: 'CTO', exp: '10 tahun', initials: 'CS', color: '#059669', area: 'Engineering & AI' },
]

const Team = () => (
  <section id="team" className="py-24 bg-zinc-900">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <div className="section-tag mb-5">팀 — Tim Kami</div>
          <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">
            Para visioner di balik
            <br />
            <em className="text-violet-400 not-italic">Sandbox.</em>
          </h2>
        </div>
        <p className="font-body text-zinc-500 text-sm max-w-xs leading-relaxed">
          Dari Seoul ke Jakarta, bersatu oleh satu misi yang sama — mengubah dunia lewat teknologi.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {team.map((member) => (
          <div key={member.name} className="glow-card group overflow-hidden">
            {/* Avatar area */}
            <div className="relative h-44 flex items-center justify-center overflow-hidden bg-zinc-950">
              {/* Glow */}
              <div className="absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-40"
                style={{ background: `radial-gradient(circle at center, ${member.color}, transparent 70%)` }} />
              {/* Grid */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }} />
              {/* Initials */}
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 border flex items-center justify-center mx-auto mb-2 transition-all duration-300"
                  style={{ borderColor: member.color + '60', background: member.color + '15' }}>
                  <span className="font-display text-2xl font-bold" style={{ color: member.color }}>{member.initials}</span>
                </div>
                <p className="font-korean text-zinc-500 text-xs">{member.ko}</p>
              </div>
              {/* Area badge */}
              <div className="absolute bottom-3 left-3 right-3">
                <p className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest text-center">{member.area}</p>
              </div>
            </div>

            {/* Info */}
            <div className="p-5 bg-zinc-900">
              <h3 className="font-display text-base text-white mb-0.5">{member.name}</h3>
              <p className="font-body text-xs text-zinc-500 mb-4">{member.role}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: member.color }} />
                  <span className="font-mono text-[10px] text-zinc-600">{member.exp}</span>
                </div>
                <div className="border border-zinc-700 hover:border-violet-500 w-7 h-7 flex items-center justify-center transition-colors cursor-pointer">
                  <span className="font-mono text-[9px] text-zinc-500">in</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Investor bar */}
      <div className="mt-10 border border-zinc-800 bg-zinc-950 p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-korean text-zinc-600 text-xs mb-1">투자자</p>
            <p className="font-display text-white text-xl">Dipercaya investor kelas dunia.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 justify-center">
            {['KakaoVentures', 'SoftBank', 'Naver', 'Gojek', 'Samsung Next'].map((c) => (
              <span key={c} className="font-display text-sm text-zinc-600 hover:text-violet-400 transition-colors italic cursor-default">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Team