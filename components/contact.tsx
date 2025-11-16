"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react"

export function Contact() {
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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "sadounyanis5@gmail.com",
      href: "mailto:sadounyanis5@gmail.com",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "07 58 43 69 77",
      href: "tel:+33758436977",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Rouen (76100), France",
      href: null,
      gradient: "from-orange-500 to-red-500",
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      value: "@sadyanis",
      href: "https://github.com/sadyanis",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Yanis SADOUN",
      href: "https://linkedin.com/in/yanis-sadoun",
      gradient: "from-blue-500 to-indigo-500",
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">{"Let's Connect"}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "I'm currently seeking an alternance position in Full Stack Development. Feel free to reach out if you'd like to discuss opportunities or collaborate on projects."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 space-y-6 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4 group cursor-pointer">
                  <div
                    className={`p-3 bg-gradient-to-br ${info.gradient} rounded-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <info.icon className="text-white" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-base font-medium hover:text-primary transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-base font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </Card>

            <Card className="p-8 space-y-6 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <h3 className="text-2xl font-semibold mb-6">Social Links</h3>
              {socialLinks.map((link, index) => (
                <div key={index} className="flex items-start gap-4 group cursor-pointer">
                  <div
                    className={`p-3 bg-gradient-to-br ${link.gradient} rounded-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <link.icon className="text-white" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">{link.label}</p>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium hover:text-primary transition-colors"
                    >
                      {link.value}
                    </a>
                  </div>
                </div>
              ))}

              <div className="pt-6">
                <Button className="w-full group relative overflow-hidden" size="lg" asChild>
                  <a href="mailto:sadounyanis5@gmail.com">
                    <Send size={18} className="mr-2 group-hover:translate-x-1 transition-transform" />
                    <span className="relative z-10">Send Email</span>
                    <span className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </a>
                </Button>
              </div>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30 max-w-2xl mx-auto hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              
              <p className="text-lg font-semibold mb-2 text-primary">Full Stack Developer</p>
              
            </Card>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-border text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Yanis SADOUN. Built with Next.js and TailwindCSS.
        </p>
      </footer>
    </section>
  )
}
