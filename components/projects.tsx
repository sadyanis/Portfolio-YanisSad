"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Code2, Github } from 'lucide-react'
import Image from "next/image"

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "Application de Rencontres Basée sur les goûts Musicaux",
      role: "Développeur Backend - DevOps",
      period: "Mars 2025 - Mai 2025",
      description:
        "Développement d'une plateforme de rencontres basée sur des microservices qui met en relation les utilisateurs en fonction de leurs préférences musicales.",
      technologies: ["Spring Boot", "Docker", "Kubernetes", "Kafka", "Keycloak", "PostgreSQL", "GitLab CI"],
      highlights: ["Architecture Microservices", "API REST", "Authentification & Autorisation"],
      image: "/modern-dating-app-interface-with-music-player-and-.jpg",
      gradient: "from-pink-500 to-rose-500",
      githubUrl: "https://github.com/sadyanis/RelationManager",
    },
    {
      title: "Plateforme de Jeux de Plateau Multijoueurs",
      role: "Développeur Full Stack / Product Owner",
      period: "Février 2025 - Juin 2025",
      description:
        "Création d'une plateforme en ligne pour les jeux de plateau multijoueurs avec gameplay en temps réel et gestion des utilisateurs.",
      technologies: ["Symfony", "Twig", "TailwindCSS", "JavaScript", "Docker", "GitLab CI", "PHPUnit"],
      highlights: ["Jeu en Temps Réel", "Authentification Utilisateur", "Design Responsive"],
      image: "/online-multiplayer-board-game-platform-with-game-b.jpg",
      gradient: "from-blue-500 to-cyan-500",
      githubUrl: "https://github.com/sadyanis/Agora",
    },
    {
      title: "Service de Gestion de Flux RSS",
      role: "Développeur Full Stack / Scrum Master",
      period: "Avril 2025 - Mai 2025",
      description: "Création d'un service REST pour la gestion et le traitement de flux RSS avec transformations XML.",
      technologies: ["Java", "Spring Boot", "REST", "XML", "XSD", "XSLT", "XQuery", "Postman"],
      highlights: ["API REST", "Traitement XML", "Déploiement Cloud"],
      image: "/rss-feed-reader-dashboard-with-article-cards-and-f.jpg",
      gradient: "from-orange-500 to-amber-500",
      githubUrl: "https://github.com/sadyanis/RSS25SB",
    },
    {
      title: "Quarto Game",
      role: "Développeur Front-End",
      period: "Janvier 2024 - Avril 2024",
      description:
        "Conception et développement d’un jeu de Quarto en ligne intégrant une IA utilisant des algorithmes de recherche (NegaMax, Alpha-Beta).",
      technologies: ["Next.js", "React", "Node.js", "Cypress", "Jest","React Testing Library"],
      highlights: ["Jeu Quarto", "Qualité du Code", "tests E2E"],
      image: "/FAXDNKKKBQIIJ3Q-3923591582.jpg",
      gradient: "from-purple-500 to-indigo-500",
      githubUrl: "https://github.com/sadyanis/Quarto_Game",
    },
    {
      title: "Outil de Synchronisation de Fichiers",
      role: "Développeur Java",
      period: "Avril 2025 - Mai 2025",
      description: "Développement d'une application desktop inspirée de Rsync pour une synchronisation efficace des fichiers.",
      technologies: ["Java", "JavaFX", "Maven"],
      highlights: ["Application Desktop", "Gestion de Fichiers", "Optimisation des Performances"],
      image: "/file-synchronization-desktop-app-with-folder-tree-.jpg",
      gradient: "from-green-500 to-emerald-500",
      githubUrl: "https://github.com/sadyanis/JSync",
    },
    {
      title: "Application de Modélisation UML",
      role: "Développeur Java Desktop",
      period: "Janvier 2024 - Avril 2024",
      description:
        "Création d'une application desktop pour créer et gérer des diagrammes UML avec une interface utilisateur conviviale.",
      technologies: ["Java", "JavaFX", "Maven", "JUnit", "SonarLint"],
      highlights: ["Diagrammes UML", "Qualité du Code", "Tests Unitaires"],
      image: "/uml-diagram-editor-with-class-diagrams-and-modelin.jpg",
      gradient: "from-purple-500 to-indigo-500",
      githubUrl: "https://github.com/sadyanis/uml-modeling-app",
    },
  ]

  return (
    <section id="projects" ref={sectionRef} className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-balance">Projets Phares</h2>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 group relative"
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />

                <div className="relative h-48 md:h-64 overflow-hidden bg-muted">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Code2 className="text-white" size={64} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <h3 className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-primary">{project.role}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={16} />
                        <span>{project.period}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground bg-transparent transition-all duration-300"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        Voir sur GitHub
                      </a>
                    </Button>
                  </div>

                  <p className="text-base text-muted-foreground leading-relaxed">{project.description}</p>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Technologies :</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="text-xs hover:bg-primary hover:text-primary-foreground transition-all duration-200 cursor-pointer"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Points Clés :</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.highlights.map((highlight) => (
                          <Badge
                            key={highlight}
                            variant="outline"
                            className="text-xs border-primary/50 hover:border-primary hover:bg-primary/10 transition-all duration-200 cursor-pointer"
                          >
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
