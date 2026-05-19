import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Tentang', href: '#about' },
    { label: 'Layanan', href: '#services' },
    { label: 'Tim', href: '#team' },
    { label: 'Kontak', href: '#contact' },
  ]

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 py-3'
        : 'bg-transparent py-6'
    }`}>
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 bg-violet-600 blur-sm opacity-70 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-8 h-8 bg-violet-600 flex items-center justify-center">
              <span className="font-display text-white text-sm font-bold">S</span>
            </div>
          </div>
          <div>
            <span className="font-display text-white font-bold text-xl tracking-tight">
              Sandbox
            </span>
            <span className="font-korean text-violet-400 text-xs ml-1.5 opacity-60">샌드박스</span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="nav-link">{l.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden md:inline-flex btn-primary text-xs px-5 py-2.5">
          시작하기 →
        </a>

        {/* Mobile */}
        <button className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block w-5 h-px bg-zinc-300 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-zinc-300 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-zinc-300 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-72' : 'max-h-0'}`}>
        <ul className="flex flex-col px-6 pt-3 pb-5 gap-4 bg-zinc-950 border-b border-zinc-800">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="text-zinc-400 hover:text-white text-sm font-medium transition-colors"
                onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn-primary text-xs px-4 py-2.5 w-fit"
              onClick={() => setMenuOpen(false)}>시작하기 →</a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar