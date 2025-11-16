"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from 'lucide-react'

export function Experience() {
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

  const education = [
    {
      degree: "Master Informatique option Génie Informatique et Logiciels",
      institution: "Université de Rouen Normandie",
      location: "Rouen, France",
      period: "2024 - 2026",
    },
    {
      degree: "Licence en Informatique Générale",
      institution: "Université de Rouen Normandie",
      location: "Rouen, France",
      period: "2023 - 2024",
    },
    {
      degree: "Master 1 Informatique option Système d'Information Avancée",
      institution: "Université de Bejaia",
      location: "Algérie",
      period: "2019 - 2023",
    },
  ]

  const languages = [
    { language: "Français", level: "Langue Maternelle (C2)" },
    { language: "Anglais", level: "Professionnel (B2)" },
  ]

  return (
    <section id="experience" ref={sectionRef} className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-balance">Formation & Langues</h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Formation</h3>
              {education.map((edu, index) => (
                <Card
                  key={index}
                  className="p-6 hover:border-primary transition-all duration-300 hover:shadow-lg"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-base font-medium text-muted-foreground">{edu.institution}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Langues</h3>
              {languages.map((lang, index) => (
                <Card
                  key={index}
                  className="p-6 hover:border-primary transition-all duration-300 hover:shadow-lg"
                  style={{ transitionDelay: `${(education.length + index) * 100}ms` }}
                >
                  <h4 className="text-lg font-semibold mb-2">{lang.language}</h4>
                  <Badge variant="secondary">{lang.level}</Badge>
                </Card>
              ))}

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h4 className="text-lg font-semibold mb-3">Atouts</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Autonome et proactif</li>
                  <li>• Apprentissage rapide et adaptabilité</li>
                  <li>• Rigueur et capacité d'organisation</li>
                  <li>• Collaboration en équipe</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
