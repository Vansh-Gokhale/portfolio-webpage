"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Description */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-bold text-foreground text-balance">Vansh Gokhale</h1>
              <p className="text-xl sm:text-2xl text-muted-foreground text-balance">
                Web3 Developer & Blockchain Enthusiast
              </p>
              <p className="text-lg text-muted-foreground text-pretty">
                Building the future of decentralized applications with Next.js, Solidity, and cutting-edge Web3
                technologies. Passionate about creating innovative solutions in the blockchain space.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 9344618341</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>vanshgokhale17@gmail.com</span>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start space-x-6">
              <a
                href="https://www.linkedin.com/in/vansh-gokhale-680ab1281/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://github.com/Vansh-Gokhale"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://x.com/vansh_gokhale17"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                View My Work
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")}>
                Get In Touch
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-[640px] h-[640px] rounded-2xl overflow-hidden shadow-2xl border-4 border-background">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vansh-pkSTIsMQ3fqLI1znXSnT7ek0sDO6Fk.png"
                  alt="Vansh Gokhale - Web3 Developer"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover"
                  priority
                  style={{
                    filter: "contrast(1.1) brightness(1.05)",
                    mixBlendMode: "multiply",
                  }}
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full opacity-80"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
