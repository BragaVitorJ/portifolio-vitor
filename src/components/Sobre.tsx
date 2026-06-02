export default function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-32 px-4 py-12 sm:scroll-mt-36 sm:py-14">
      <div className="mx-auto w-full max-w-5xl rounded-2xl border border-white/10 bg-slate-900/45 p-6 backdrop-blur-xl sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-200/85">Sobre</p>
            <h2 className="mt-2 text-lg font-medium text-white sm:text-xl">Perfil objetivo</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Desenvolvedor Full Stack focado em aplicacoes web, integracoes de API e entregas de alto valor.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 md:max-w-[18rem] md:justify-end">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">React</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">Next.js</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">TypeScript</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">Node.js</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">REST APIs</span>
          </div>
        </div>
      </div>
    </section>
  )
}