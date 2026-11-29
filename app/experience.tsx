"use client"
import { useRef } from "react"
import { motion } from "motion/react"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

interface ExperienceItem {
  id: number
  kind: string
  organization: string
  role: string
  date: string
  description: string
  skills: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    kind: "EDUCATION",
    organization: "Universitas Multimedia Nusantara",
    role: "Bachelor of Informatics",
    date: "2024 — Present",
    description:
      "Studying Informatics with coursework in software engineering, artificial intelligence, machine learning, database systems, and web & mobile development.",
    skills: ["GPA 3.65 / 4.00", "Software Engineering", "AI & ML", "Database Systems"],
  },
  {
    id: 2,
    kind: "WORK EXPERIENCE",
    organization: "Miss Susan Learning Center",
    role: "Tutor",
    date: "2025 — Present",
    description:
      "Teaching Mathematics, Physics, and ICT to middle and high school students following international curricula; adapting methods and materials to individual student needs.",
    skills: ["Mathematics", "Physics", "ICT", "International Curricula"],
  },
  {
    id: 3,
    kind: "COMMUNITY SERVICE",
    organization: "UMN Community Service Program",
    role: "Project Member",
    date: "2026",
    description:
      "Coordinated between faculty and participants, managed attendance and data collection, and supported activity logistics.",
    skills: ["Project Coordination", "Data Collection", "Logistics"],
  },
  {
    id: 4,
    kind: "ORGANIZATION",
    organization: "COMMFEST 2025",
    role: "Charity Division Member",
    date: "2025",
    description:
      "Contacted potential sponsors, developed sub-event programs, and served as PIC for participant groups during the event.",
    skills: ["Sponsorship", "Program Planning", "Event PIC"],
  },
  {
    id: 5,
    kind: "ORGANIZATION",
    organization: "FIKOM NIGHT 2025",
    role: "Treasurer",
    date: "2025",
    description:
      "Managed income and expenditure records, monitored funding needs, and prepared financial accountability reports.",
    skills: ["Financial Management", "Budgeting", "Accountability Reports"],
  },
  {
    id: 6,
    kind: "WORK EXPERIENCE",
    organization: "KOCIL Jakarta",
    role: "Barista & Cook",
    date: "2024 — 2025",
    description:
      "Supported food and beverage preparation, inventory management, order handling, and daily café operations.",
    skills: ["F&B Operations", "Inventory Management", "Customer Service"],
  },
  {
    id: 7,
    kind: "ORGANIZATION",
    organization: "COMMFEST 2024",
    role: "Competition Division Member",
    date: "2024",
    description:
      "Designed a pitching competition program, structured participant rules and flow, and helped coordinate event execution.",
    skills: ["Pitching Program", "Competition Rules", "Event Execution"],
  },
]

const highlights = [
  {
    year: "2025 · COMPETITION",
    title: "2nd Place Winner",
    description: "CIMB Niaga Software Engineering Pitching Competition",
  },
  {
    year: "2025 · HUAWEI ICT ACADEMY",
    title: "HCIA-openGauss V1.0 Course",
    description: "Database fundamentals, architecture, deployment & operations",
  },
  {
    year: "2025 · HUAWEI ICT ACADEMY",
    title: "HCIA-AI V4.0 Course",
    description: "Artificial intelligence, machine learning, deep learning, and AI frameworks",
  },
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="experience"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-border"
      ref={containerRef}
    >
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-secondary-accent uppercase mb-4">
            Journey &amp; Milestones
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
            Education &amp; Experience
          </h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative group/list flex flex-col">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.08 }}
            className="group/item relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 -mx-6 md:-mx-8 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-40 group-hover/list:blur-[2px] hover:bg-foreground hover:shadow-lg border border-transparent hover:border-border"
          >
            <div className="md:col-span-1 pt-1 md:pt-2 flex flex-col gap-1">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                {exp.date}
              </span>
              <span className="text-[11px] font-bold tracking-wider text-secondary-accent uppercase">
                {exp.kind}
              </span>
            </div>

            <div className="md:col-span-3 flex flex-col">
              <h4 className="text-2xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:text-primary transition-colors">
                {exp.role}
              </h4>
              <h5 className="text-sm font-bold text-secondary-accent tracking-wide uppercase mb-6">
                {exp.organization}
              </h5>

              <p className="text-base text-text-primary/85 font-medium leading-relaxed mb-6">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs font-bold bg-foreground text-secondary-accent px-3 py-1.5 rounded-lg border border-border uppercase tracking-wider group-hover/item:border-secondary-accent/40 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Highlights & Certifications */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20">
        <FadeDown>
          <div className="mb-8 border-b border-border pb-4 border-l-4 border-l-accent pl-4">
            <h4 className="text-lg md:text-xl font-bold text-text-primary">
              Highlights &amp; Certifications
            </h4>
          </div>
        </FadeDown>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, idx) => (
            <FadeUp key={idx} delay={idx * 0.1}>
              <div className="h-full p-6 rounded-2xl bg-foreground border border-border hover:border-accent transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-[11px] font-bold tracking-widest text-accent uppercase block mb-3">
                    {item.year}
                  </span>
                  <h5 className="text-lg font-black text-text-primary tracking-tight mb-2">
                    {item.title}
                  </h5>
                  <p className="text-sm font-medium text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
