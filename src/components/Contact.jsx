import { useState } from 'react'

const offices = [
  { city: 'Seoul (HQ)', ko: '서울 본사', address: 'Teheran-ro 427, Gangnam-gu, Seoul 06159 🇰🇷', phone: '+82 2 1234 5678' },
  { city: 'Jakarta (Asia Hub)', ko: '자카르타', address: 'Sahid Sudirman Center Lt. 15, Jakarta 10220 🇮🇩', phone: '+62 21 8080 9090' },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', company: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.message) setSent(true)
  }

  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag mb-5 justify-center">연락처 — Kontak</div>
          <h2 className="font-display text-4xl md:text-6xl text-white mb-3">
            Wujudkan ide <em className="text-violet-400 not-italic neon-text">bersama kami.</em>
          </h2>
          <p className="font-korean text-zinc-600 text-sm">함께 미래를 만들어 갑시다</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {offices.map((o) => (
              <div key={o.city} className="glow-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <p className="font-mono text-[10px] text-violet-400 uppercase tracking-widest">{o.city}</p>
                  <span className="font-korean text-zinc-600 text-[10px]">{o.ko}</span>
                </div>
                <p className="font-body text-sm text-zinc-400 leading-relaxed mb-1">{o.address}</p>
                <p className="font-body text-sm text-zinc-300 font-medium">{o.phone}</p>
              </div>
            ))}

            <div className="bg-zinc-900 border border-violet-500/20 p-5">
              <p className="font-korean text-zinc-600 text-[10px] mb-1">이메일</p>
              <p className="font-mono text-violet-400 text-sm mb-1">hello@sandboxtech.io</p>
              <p className="font-body text-zinc-600 text-xs">Respon dalam 1x24 jam</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[{l:'LinkedIn',k:'링크드인'},{l:'Twitter',k:'트위터'},{l:'GitHub',k:'깃허브'}].map((s) => (
                <div key={s.l} className="glow-card p-3 text-center cursor-pointer group">
                  <p className="font-mono text-[9px] text-zinc-500 group-hover:text-violet-400 transition-colors uppercase">{s.l}</p>
                  <p className="font-korean text-[8px] text-zinc-700 mt-0.5">{s.k}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="h-full min-h-96 bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center text-center p-12 relative overflow-hidden">
                <div className="absolute inset-0"
                  style={{ background: 'radial-gradient(circle at center, rgba(124,58,237,0.1) 0%, transparent 60%)' }} />
                <div className="w-16 h-16 border border-violet-500/40 bg-violet-500/10 flex items-center justify-center mb-5 relative z-10">
                  <span className="text-violet-400 text-3xl">✓</span>
                </div>
                <p className="font-korean text-zinc-500 text-sm mb-2">감사합니다</p>
                <h3 className="font-display text-3xl text-white mb-3">Terima Kasih!</h3>
                <p className="font-body text-zinc-500 text-sm max-w-xs">Tim kami akan menghubungi Anda dalam 1x24 jam kerja.</p>
                <button onClick={() => { setSent(false); setForm({ name:'', company:'', email:'', service:'', message:'' }) }}
                  className="mt-6 border border-zinc-700 hover:border-violet-500 text-zinc-400 hover:text-white px-6 py-2.5 text-xs font-body transition-all duration-200">
                  Kirim pesan lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-8 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">Nama *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="John Doe"
                      className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 font-body text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500 transition-colors" />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">Perusahaan</label>
                    <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="PT Maju Bersama"
                      className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 font-body text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500 transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="john@email.com"
                    className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 font-body text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500 transition-colors" />
                </div>
                <div>
                  <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">Layanan</label>
                  <select name="service" value={form.service} onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 font-body text-sm text-zinc-400 focus:outline-none focus:border-violet-500 transition-colors appearance-none">
                    <option value="">— Pilih layanan —</option>
                    <option>SandboxOS Platform</option>
                    <option>AI & Machine Learning</option>
                    <option>Cloud Infrastructure</option>
                    <option>Fintech Solutions</option>
                    <option>Developer Tools</option>
                    <option>Cybersecurity</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">Pesan *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                    placeholder="Ceritakan ide atau kebutuhan teknologi Anda..."
                    className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 font-body text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500 transition-colors resize-none" />
                </div>
                <button type="submit" className="btn-primary w-full justify-center py-4">
                  시작하기 — Kirim Pesan →
                </button>
                <p className="font-mono text-[10px] text-zinc-700 text-center">* Form simulasi — tidak terhubung ke backend</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact