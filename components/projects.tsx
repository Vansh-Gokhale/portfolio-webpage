import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "NFT PATENT",
      subtitle: "DU Hacks 4",
      description:
        "Developed a React.js frontend with seamless smart contract integration for NFT-based patents. Optimized data handling and UI responsiveness for smooth user experience.",
      technologies: ["React.js", "Solidity", "Smart Contracts", "NFT", "Web3"],
      role: "Frontend, Backend & Blockchain Developer",
      highlights: [
        "Seamless smart contract integration",
        "Optimized data handling and UI responsiveness",
        "Applied DSA concepts for efficient patent storage and retrieval",
      ],
    },
    {
      title: "Decentralized Music Streaming dApp",
      subtitle: "Personal Project",
      description:
        "Built an interactive music streaming platform with NFT-based ownership. Integrated OpenSea APIs and designed scalable UI for global accessibility.",
      technologies: ["React.js", "HTML", "CSS", "OpenSea API", "NFT", "Smart Contracts"],
      role: "Blockchain Developer",
      highlights: [
        "NFT-based music ownership system",
        "OpenSea API integration",
        "Scalable UI for global accessibility",
        "Secure smart contracts and frontend performance",
      ],
    },
  ]

  return (
    <section id="projects" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Showcasing my work in Web3 and blockchain development, from NFT platforms to decentralized applications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow h-full">
              <CardHeader>
                <div className="space-y-2">
                  <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                  <p className="text-accent font-medium">{project.subtitle}</p>
                  <p className="text-sm text-muted-foreground">{project.role}</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{project.description}</p>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Key Highlights:</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <Button size="sm" variant="outline" className="flex items-center gap-2 bg-transparent">
                    <Github className="h-4 w-4" />
                    Code
                  </Button>
                  <Button size="sm" className="flex items-center gap-2 bg-secondary hover:bg-secondary/90">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
