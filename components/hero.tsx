"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsVisible(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            transition: "transform 0.3s ease-out",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            transition: "transform 0.3s ease-out",
            animationDelay: "2s",
          }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid md:grid-cols-[1fr,auto] gap-8 md:gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-2">
                <p className="text-primary text-sm md:text-base font-mono">
                  <span className="inline-block animate-pulse">▸</span> Hello, I am
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold gradient-text text-balance">
                  Yanis SADOUN
                </h1>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-muted-foreground text-balance">
                  Développeur Full Stack
                </h2>
              </div>

              <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {
                  "Étudiant en Master Informatique spécialisé en Génie Logiciel. Passionné par la création d'applications web évolutives avec des technologies modernes ."
                }
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" asChild className="group relative overflow-hidden">
                  <a href="#contact">
                    <span className="relative z-10">Me Contacter</span>
                    <span className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="group border-primary/50 hover:border-primary bg-transparent"
                >
                  <a href="/cv-yanis-sadoun.pdf" download="CV-Yanis-SADOUN.pdf">
                    <Download size={18} className="mr-2 group-hover:translate-y-1 transition-transform" />
                    <span>Télécharger CV</span>
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="group border-primary/50 hover:border-primary bg-transparent"
                >
                  <a href="#projects">
                    <span>Voir mes projets</span>
                  </a>
                </Button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <a
                  href="https://github.com/sadyanis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://linkedin.com/in/yanis-sadoun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:sadounyanis5@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label="Email"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="relative group md:order-last order-first mx-auto md:mx-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-glow"></div>
              <div className="relative">
                <Image
                  src="/professional-headshot-of-a-young-male-software-dev.jpg"
                  alt="Yanis SADOUN"
                  width={300}
                  height={300}
                  className="rounded-full border-4 border-background shadow-2xl transition-transform duration-300 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 md:mt-24 animate-bounce">
          <a href="#about" aria-label="Scroll to about section" className="hover:text-primary transition-colors">
            <ArrowDown className="text-muted-foreground" size={32} />
          </a>
        </div>
      </div>
    </section>
  )
}
