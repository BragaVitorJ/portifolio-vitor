"use client"

import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Sobre from "@/components/Sobre"
import Habilidades from "@/components/Habilidades"
import Projetos from "@/components/Projetos"
import Contato from "@/components/Contato"
import Footer from "@/components/Footer"

export default function Portfolio() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[radial-gradient(circle_at_top,_#132644_0%,_#090f1d_45%,_#05070d_100%)] text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:linear-gradient(to_right,rgba(148,163,184,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-[32rem] h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

      <Header scrollToSection={scrollToSection} />

      <main className="relative z-10">
        <Hero />
        <Sobre />
        <Habilidades />
        <Projetos />
        <Contato />
      </main>

      <Footer />
    </div>
  )
}
