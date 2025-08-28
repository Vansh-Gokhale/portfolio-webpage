import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Core Team Member",
      company: "GeekCoders",
      location: "Chennai, Tamil Nadu, India",
      period: "October 2024 – Present",
      description: [
        "Organized coding sessions and workshops, boosting member engagement by 30%",
        "Conducted workshops on JavaScript, React.js, and DSA fundamentals",
        "Spearheaded community building and mentorship for junior developers",
        "Contributed to open-source Web3 projects and collaborated on dApps",
      ],
      skills: ["JavaScript", "React.js", "Web3", "Community Building", "Mentorship"],
    },
    {
      title: "Member: Web3",
      company: "CodeKrafters",
      location: "Chennai, Tamil Nadu, India",
      period: "November 2023 – Present",
      description: [
        "Participated in Web3 knowledge-sharing sessions and hackathons",
        "Collaborated on NFT and DeFi projects with algorithm optimization",
        "Mentored new members in smart contract development using Solidity",
        "Mentored junior developers in frontend development and Web3 integrations",
      ],
      skills: ["Solidity", "Smart Contracts", "NFT", "DeFi", "Frontend Development"],
    },
    {
      title: "Organiser",
      company: "Hacker House GOA",
      location: "Goa, India",
      period: "April 2024 – August 2024",
      description: [
        "Coordinated technical coding sessions on modern frontend frameworks",
        "Partnered with developers and companies on product engineering practices",
        "Fostered problem-solving culture among 250+ attendees",
      ],
      skills: ["Event Management", "Frontend Frameworks", "Product Engineering"],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            My journey in Web3 and blockchain development through various roles and communities
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-foreground">{exp.title}</CardTitle>
                    <p className="text-lg font-semibold text-accent">{exp.company}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
