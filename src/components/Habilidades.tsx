const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML"],
  },
  {
    title: "Backend",
    items: ["Node.js", "REST APIs", "Arquitetura de integracao"],
  },
  {
    title: "Banco de Dados",
    items: ["MySQL", "Firebird", "MongoDB", "Modelagem e otimizacao"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "Deploy", "React Native"],
  },
]

export default function Habilidades() {
  return (
    <section id="habilidades" className="scroll-mt-32 px-4 py-20 sm:scroll-mt-36">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Stack</p>
          <h2 className="mt-2 text-2xl font-medium text-white sm:text-3xl">Tecnologias que uso no dia a dia</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-xl">
              <h3 className="mb-4 text-lg font-semibold text-cyan-200">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}