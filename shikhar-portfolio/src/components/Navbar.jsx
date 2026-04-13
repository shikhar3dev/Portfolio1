import { portfolioData } from '../config/portfolioData'

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40">
      <nav className="mx-auto mt-4 flex w-[92%] max-w-6xl items-center justify-between rounded-full border border-white/20 bg-slate-950/45 px-5 py-3 backdrop-blur-xl">
        <a href="#hero" className="font-display text-sm uppercase tracking-[0.3em] text-cyan-100">
          {portfolioData.personal.name}
        </a>
        <div className="hidden gap-5 md:flex">
          {portfolioData.navigation.links.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
