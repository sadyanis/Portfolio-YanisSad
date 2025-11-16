"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Trophy, BookOpen, ChefHat } from 'lucide-react'

export function About() {
  const [isVisible, setIsVisible] = useState(false)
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

  const interests = [
    {
      icon: Trophy,
      title: "Échecs",
      description: "Pensée stratégique et résolution de problèmes",
      color: "from-amber-500 to-yellow-600",
    },
    {
      icon: BookOpen,
      title: "Romans Policiers",
      description: "Passion pour le mystère et la logique",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: ChefHat,
      title: "Cuisine",
      description: "Créativité et expérimentation",
      color: "from-orange-500 to-red-600",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-balance">À Propos</h2>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6">
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Je suis actuellement en Master Informatique avec une spécialisation en Génie Logiciel à l'Université de Rouen Normandie. Je suis activement à la recherche d'une alternance (rythme 2 semaines/2 semaines) en développement Full Stack.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Avec une solide base en technologies front-end et back-end, je me spécialise dans la création
                d'applications web modernes en utilisant des frameworks comme React, Angular, Spring Boot et Symfony.
                J'ai une expérience pratique de l'architecture microservices, de la conteneurisation et des pratiques
                DevOps.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Je suis reconnu pour être autonome, proactif et avoir une capacité d'apprentissage rapide. Je m'épanouis dans des environnements collaboratifs et j'aime relever des défis techniques complexes.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-semibold mb-6">Centres d'intérêt</h3>
              {interests.map((interest, index) => (
                <Card
                  key={interest.title}
                  className="p-4 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group cursor-pointer"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 bg-gradient-to-br ${interest.color} rounded-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <interest.icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        {interest.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{interest.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
