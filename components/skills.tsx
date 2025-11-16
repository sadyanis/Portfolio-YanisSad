"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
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

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "PHP", "Java", "Python", "C", "C#"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Front-end",
      skills: ["React", "Angular", "HTML", "CSS", "TailwindCSS", "Bootstrap"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Back-end",
      skills: ["Spring Boot", "Symfony", "Node.js", "FastAPI", "Flask", "Java EE"],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB"],
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "DevOps & Tools",
      skills: ["Docker", "Kubernetes", "GitLab CI", "GitHub Actions", "Kafka", "Grafana", "Prometheus"],
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      title: "Currently Learning",
      skills: [".NET", "Azure", "Swift"],
      gradient: "from-yellow-500 to-amber-500",
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-balance">Technical Skills</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                className="p-6 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group relative overflow-hidden"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                />

                <h3 className="text-lg font-semibold mb-4 text-primary group-hover:text-foreground transition-colors">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="text-xs hover:bg-primary hover:text-primary-foreground transition-all duration-200 cursor-pointer transform hover:scale-105"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            <Card className="p-6 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
              <h4 className="text-2xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">5+</h4>
              <p className="text-sm text-muted-foreground">Years of Experience</p>
            </Card>
            <Card className="p-6 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
              <h4 className="text-2xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">15+</h4>
              <p className="text-sm text-muted-foreground">Technologies Mastered</p>
            </Card>
            <Card className="p-6 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
              <h4 className="text-2xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">10+</h4>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
