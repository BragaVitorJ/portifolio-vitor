export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-slate-400">© {new Date().getFullYear()} Vitor Braga. Desenvolvedor Full Stack Web.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-200"
          aria-label="Voltar ao topo da página"
        >
          Voltar ao topo
        </button>
      </div>
    </footer>
  )
}