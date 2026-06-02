import { Github, Linkedin, Mail, MessageCircle } from "lucide-react"

export default function Contato() {
  const links = [
    {
      label: "Email",
      value: "vitorbragajs@gmail.com",
      href: "mailto:vitorbragajs@gmail.com",
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "/in/vitor-devjr",
      href: "https://www.linkedin.com/in/vitor-devjr/",
      icon: Linkedin,
    },
    {
      label: "GitHub",
      value: "@BragaVitorJ",
      href: "https://github.com/BragaVitorJ",
      icon: Github,
    },
    {
      label: "WhatsApp",
      value: "Enviar mensagem",
      href: "https://wa.me/5537999382235",
      icon: MessageCircle,
    },
  ]

  return (
    <section id="contato" className="scroll-mt-32 px-4 pb-20 pt-10 sm:scroll-mt-36">
      <div className="mx-auto w-full max-w-6xl rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Contato</p>
          <h2 className="mt-2 text-2xl font-medium text-white sm:text-3xl">Vamos construir algo grande juntos</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Aberto a novos desafios em desenvolvimento web full stack, projetos freelance e oportunidades em times de produto.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => {
            const Icon = item.icon

            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
                className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-400/10"
                aria-label={`Acessar ${item.label}`}
              >
                <div className="mb-4 inline-flex rounded-xl border border-cyan-300/25 bg-cyan-300/10 p-2 text-cyan-200">
                  <Icon size={18} />
                </div>
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-slate-100 group-hover:text-cyan-100">{item.value}</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}