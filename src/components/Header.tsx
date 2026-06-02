"use client"

interface HeaderProps {
  scrollToSection: (sectionId: string) => void
}

export default function Header({ scrollToSection }: HeaderProps) {
  const navItems = [
    { id: "top", label: "Inicio" },
    { id: "sobre", label: "Sobre" },
    { id: "habilidades", label: "Stack" },
    { id: "projetos", label: "Projetos" },
    { id: "contato", label: "Contato" },
  ]

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto w-full max-w-6xl rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-3 shadow-[0_8px_40px_rgba(0,0,0,.35)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3 md:hidden">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group text-left"
            aria-label="Voltar para o topo"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-300/80">Portfolio</p>
            <h1 className="text-lg font-semibold text-white transition-colors group-hover:text-cyan-300">Vitor Braga</h1>
          </button>

          <button
            onClick={() => scrollToSection("contato")}
            className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-3.5 py-2 text-xs font-medium text-slate-950 transition hover:brightness-110"
            aria-label="Ir para contato"
          >
            Contato
          </button>
        </div>

        <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group justify-self-start text-left"
            aria-label="Voltar para o topo"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-300/80">Portfolio</p>
            <h1 className="text-lg font-semibold text-white transition-colors group-hover:text-cyan-300 lg:text-xl">Vitor Braga</h1>
          </button>

          <nav className="flex items-center justify-center gap-2" aria-label="Navegacao principal desktop">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => (item.id === "top" ? window.scrollTo({ top: 0, behavior: "smooth" }) : scrollToSection(item.id))}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-200"
                aria-label={item.id === "top" ? "Ir para o topo" : `Ir para seção ${item.label}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => scrollToSection("contato")}
            className="justify-self-end rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:brightness-110"
            aria-label="Ir para contato"
          >
            Vamos conversar
          </button>
        </div>

        <nav className="mt-3 flex items-center justify-start gap-2 overflow-x-auto pb-1 md:hidden" aria-label="Navegacao principal mobile">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => (item.id === "top" ? window.scrollTo({ top: 0, behavior: "smooth" }) : scrollToSection(item.id))}
              className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-200"
              aria-label={item.id === "top" ? "Ir para o topo" : `Ir para seção ${item.label}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}