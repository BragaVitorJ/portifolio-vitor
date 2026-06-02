import Image from "next/image"

export default function Hero() {
  return (
    <section className="px-4 pb-20 pt-32 md:pt-36">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="animate-reveal space-y-7">
          <p className="inline-flex rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-cyan-200">
            Desenvolvedor Full Stack Web
          </p>

          <h2 className="text-3xl font-medium leading-snug text-white sm:text-4xl lg:text-5xl">
            Desenvolvedor Full Stack
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              pronto para acelerar seu produto
            </span>
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Entrego aplicacoes web ponta a ponta com React, Next.js, TypeScript e Node.js, unindo performance,
            qualidade de codigo e impacto real no negocio.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#habilidades"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              Ver stack
            </a>
            <a
              href="#projetos"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/60 hover:text-cyan-200"
            >
              Ver projetos
            </a>
          </div>
        </div>

        <div className="animate-float mx-auto w-full max-w-sm">
          <div className="relative rounded-[2rem] border border-cyan-200/20 bg-slate-900/70 p-4 shadow-[0_30px_80px_rgba(8,47,73,.45)] backdrop-blur-xl">
            <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan-400/25 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-blue-500/25 blur-2xl" />

            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10">
              <Image
                src="/foto_perfil2.png"
                alt="Foto de perfil de Vitor Braga"
                width={480}
                height={560}
                priority
                className="h-[420px] w-full object-cover"
              />
            </div>

            <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-cyan-200/80">
              Disponivel para oportunidades em desenvolvimento web
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}