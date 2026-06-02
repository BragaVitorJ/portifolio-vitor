import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Engepar Engenharia (Site)",
    description: "Migracao de WordPress para Next.js.",
    stack: ["Next.js", "React", "Tailwind"],
    github: "https://github.com/felipecesar13/engepar",
    live: "https://engepar.eng.br/",
  },
  {
    title: "Baixar Processo (Frontend)",
    description: "Interface para download de processos judiciais.",
    stack: ["Next.js", "TypeScript", "ShadCN UI"],
    github: "https://github.com/BragaVitorJ/baixarProcesso-frontend",
    live: "https://www.baixarprocesso.com/",
  },
]

export default function Projetos() {
  return (
    <section id="projetos" className="scroll-mt-32 px-4 py-20 sm:scroll-mt-36">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Portfolio</p>
          <h2 className="mt-2 text-2xl font-medium text-white sm:text-3xl">Projetos em destaque</h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_8px_30px_rgba(2,6,23,.35)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/40"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/10 blur-2xl transition group-hover:bg-cyan-300/20" />

              <h3 className="relative text-xl font-semibold text-white">{project.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="relative mt-6 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-300/50 hover:text-cyan-200"
                  aria-label={`Ver codigo do projeto ${project.title} no GitHub`}
                >
                  <Github size={16} />
                  Codigo
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-300/20"
                  aria-label={`Ver projeto ${project.title} ao vivo`}
                >
                  <ExternalLink size={16} />
                  Acessar Aplicação
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
