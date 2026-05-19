const milestones = [
  { year: '2020', ko: '창립', title: 'Sandbox Didirikan', desc: 'Lahir dari apartemen kecil di Gangnam, Seoul — tiga founder muda dengan satu mimpi besar.' },
  { year: '2021', ko: '투자', title: 'Seed Funding $2M', desc: 'Mendapat pendanaan dari KakaoVentures & Softbank. Kantor Jakarta dibuka.' },
  { year: '2022', ko: '출시', title: 'Peluncuran SandboxOS', desc: '500.000 pengguna dalam 3 bulan. Platform kami mengubah cara bisnis bekerja.' },
  { year: '2024', ko: '확장', title: 'Series B & Asia Expansion', desc: '$40M Series B. Ekspansi ke Tokyo, Singapura, dan seluruh Asia Tenggara.' },
]

const About = () => (
  <section id="about" className="py-24 bg-zinc-900">
    <div className="max-w-6xl mx-auto px-6">
      {/* Header */}
      <div className="grid md:grid-cols-2 gap-10 items-end mb-16 pb-16 border-b border-zinc-800">
        <div>
          <div className="section-tag mb-5">Tentang Kami</div>
          <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">
            Bukan sekadar startup —
            <br />
            <em className="text-violet-400 not-italic neon-text">pengubah dunia.</em>
          </h2>
        </div>
        <div>
          <p className="font-korean text-zinc-500 text-sm mb-3">우리의 이야기</p>
          <p className="font-body text-zinc-400 leading-relaxed">
            Sandbox lahir dari keyakinan bahwa teknologi seharusnya memberdayakan semua orang.
            Dari Seoul ke Jakarta, kami membangun masa depan digital Asia.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Values */}
        <div>
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-6">
            핵심 가치 — Nilai Kami
          </p>
          <div className="space-y-px">
            {[
              { num: '01', ko: '빠른 실행', label: 'Move Fast', desc: 'Bergerak cepat, belajar lebih cepat, iterasi tanpa henti' },
              { num: '02', ko: '공감', label: 'Empathy', desc: 'Membangun dengan memahami kebutuhan nyata pengguna' },
              { num: '03', ko: '책임감', label: 'Ownership', desc: 'Setiap orang bertanggung jawab penuh atas pekerjaannya' },
              { num: '04', ko: '영향력', label: 'Impact', desc: 'Setiap fitur harus memberi dampak nyata bagi jutaan orang' },
            ].map((v) => (
              <div key={v.num}
                className="flex items-start gap-5 p-5 bg-zinc-950 border border-zinc-800 hover:border-violet-500/40 transition-all duration-300 group cursor-default">
                <span className="font-mono text-2xl text-zinc-700 group-hover:text-violet-500 transition-colors font-bold flex-shrink-0">{v.num}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-display text-white text-base">{v.label}</p>
                    <span className="font-korean text-zinc-600 text-xs">{v.ko}</span>
                  </div>
                  <p className="font-body text-sm text-zinc-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-6">
            우리의 여정 — Perjalanan Kami
          </p>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-zinc-800" />
            <div className="space-y-6">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 group">
                  <div className="relative flex-shrink-0 z-10">
                    <div className="w-10 h-10 bg-zinc-950 border border-zinc-700 group-hover:border-violet-500 flex flex-col items-center justify-center transition-all duration-300">
                      <span className="font-korean text-violet-400 text-[8px] leading-none">{m.ko}</span>
                      <span className="font-mono text-white text-[8px] font-bold">{m.year}</span>
                    </div>
                  </div>
                  <div className="pb-4 pt-1">
                    <p className="font-display text-white text-base mb-1 group-hover:text-violet-300 transition-colors">{m.title}</p>
                    <p className="font-body text-sm text-zinc-500 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="mt-8 border border-violet-500/20 bg-violet-500/5 p-6 relative overflow-hidden">
            <div className="absolute top-2 right-4 font-display text-8xl text-violet-500/10 select-none leading-none">"</div>
            <p className="font-display text-zinc-300 text-base italic leading-relaxed">
              "모든 코드 한 줄은 더 나은 세상을 향한 한 걸음입니다."
            </p>
            <p className="font-body text-zinc-500 text-xs mt-1 mb-3">"Setiap baris kode adalah selangkah menuju dunia yang lebih baik."</p>
            <p className="font-mono text-violet-400 text-[10px] uppercase tracking-widest">— Do San Kim, CEO</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default About