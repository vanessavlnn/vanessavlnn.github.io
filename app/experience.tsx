"use client"
import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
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

interface HighlightItem {
  id: string
  year: string
  title: string
  subtitle?: string
  description: string
  issueDate?: string
  certificateCode?: string
  certificatePreview: string
  certificateFile: string
  fileType: "PDF" | "IMAGE"
}

const educationItem: ExperienceItem = {
  id: 1,
  kind: "EDUCATION",
  organization: "Universitas Multimedia Nusantara",
  role: "Bachelor of Informatics",
  date: "2024 — Present",
  description:
    "5th-semester Informatics undergraduate (GPA 3.65/4.00) with coursework spanning Artificial Intelligence, Machine Learning, Deep Learning, Software Engineering, Database Systems, Algorithms & Data Structures, Advanced Web & Mobile Programming, Computer Security, and Human-Computer Interaction.",
  skills: [
    "GPA 3.65 / 4.00",
    "AI & Machine Learning",
    "Software Engineering",
    "Database Systems",
    "Computer Security",
  ],
}

const workExperiences: ExperienceItem[] = [
  {
    id: 2,
    kind: "WORK EXPERIENCE",
    organization: "Miss Susan Learning Center",
    role: "Tutor",
    date: "2025 — Present",
    description:
      "Teaching Mathematics, Physics, and ICT to middle and high school students under international curricula; adapting study methods, practice sets, and bilingual explanations (English & Indonesian) to individual academic targets.",
    skills: ["Mathematics", "Physics", "ICT", "Bilingual Teaching", "International Curricula"],
  },
  {
    id: 6,
    kind: "WORK EXPERIENCE",
    organization: "KOCIL Jakarta",
    role: "Barista & Cook",
    date: "2024 — 2025",
    description:
      "Handled food and beverage preparation, daily café operations, customer orders, and inventory stock opname while collaborating in a fast-paced environment and maintaining operational hygiene standards.",
    skills: ["Café Operations", "Stock Opname", "Customer Service", "Team Collaboration"],
  },
]

const campusOrganizations: ExperienceItem[] = [
  {
    id: 3,
    kind: "COMMUNITY SERVICE",
    organization: "UMN Community Service Program",
    role: "Project Member",
    date: "2026",
    description:
      "Acted as the communication liaison between lecturers and program participants, managed event administration including participant data and attendance recaps, and supported overall coordination and logistics.",
    skills: ["Project Coordination", "Administration", "Attendance & Data", "Stakeholder Liaison"],
  },
  {
    id: 4,
    kind: "ORGANIZATION",
    organization: "COMMFEST 2025",
    role: "Charity Division Member",
    date: "2025",
    description:
      "Prospected and contacted potential sponsors, developed a sub-event from concept to execution with zero initial funding, served as PIC for participant groups, and coordinated across committees for smooth delivery.",
    skills: ["Sponsorship Outreach", "Zero-Budget Planning", "Event PIC", "Team Coordination"],
  },
  {
    id: 5,
    kind: "ORGANIZATION",
    organization: "FIKOM NIGHT 2025",
    role: "Treasurer",
    date: "2025",
    description:
      "Managed and recorded event income and expenditure, monitored funding usage from preparation through execution, coordinated budgets with committees, and compiled the final financial accountability report (LPJ).",
    skills: ["Financial Management", "Budget Monitoring", "LPJ Reporting"],
  },
  {
    id: 7,
    kind: "ORGANIZATION",
    organization: "COMMFEST 2024",
    role: "Competition Division Member",
    date: "2024",
    description:
      "Designed a pitching competition program from concept to execution, structured competition flow, participant guidelines, and operational requirements, and coordinated with committee members throughout the event.",
    skills: ["Pitching Program", "Competition Flow", "Event Execution"],
  },
]

const highlights: HighlightItem[] = [
  {
    id: "cimb-niaga-pitching",
    year: "2025 · COMPETITION",
    title: "2nd Place Winner",
    subtitle: "CIMB NIAGA Software Engineering Pitching Competition",
    description:
      "Built and pitched a software application mockup, presenting the solution concept and value proposition to the judging panel.",
    issueDate: "2025",
    certificatePreview: "/certificates/cimb-niaga-2nd-place.png",
    certificateFile: "/certificates/cimb-niaga-2nd-place.pdf",
    fileType: "PDF",
  },
  {
    id: "hcia-opengauss",
    year: "2025 · HUAWEI ICT ACADEMY",
    title: "HCIA-openGauss V1.0",
    subtitle: "Certificate of Completion",
    description:
      "Covered relational database fundamentals, openGauss architecture, system deployment, and daily database operations.",
    issueDate: "October 29, 2025",
    certificateCode: "20251029000172",
    certificatePreview: "/certificates/hcia-opengauss-v1.jpg",
    certificateFile: "/certificates/hcia-opengauss-v1.jpg",
    fileType: "IMAGE",
  },
  {
    id: "hcia-ai",
    year: "2025 · HUAWEI ICT ACADEMY",
    title: "HCIA-AI V4.0",
    subtitle: "Certificate of Completion",
    description:
      "Covered core artificial intelligence, machine learning, deep learning principles, and modern AI development frameworks.",
    issueDate: "October 31, 2025",
    certificateCode: "ICT20251031003843",
    certificatePreview: "/certificates/hcia-ai-v4.jpg",
    certificateFile: "/certificates/hcia-ai-v4.jpg",
    fileType: "IMAGE",
  },
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedCert, setSelectedCert] = useState<HighlightItem | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null)
    }

    if (selectedCert) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedCert])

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

      {/* Education (Full-Width Landscape Card) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="group/item relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 rounded-2xl bg-foreground border border-border hover:border-primary hover:shadow-lg transition-all duration-500"
        >
          <div className="md:col-span-1 pt-1 md:pt-2 flex flex-col gap-1">
            <span className="text-xs font-bold tracking-widest text-primary uppercase">
              {educationItem.date}
            </span>
            <span className="text-[11px] font-bold tracking-wider text-secondary-accent uppercase">
              {educationItem.kind}
            </span>
          </div>

          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-2xl font-bold text-primary tracking-tight mb-1">
              {educationItem.role}
            </h4>
            <h5 className="text-sm font-bold text-secondary-accent tracking-wide uppercase mb-5">
              {educationItem.organization}
            </h5>

            <p className="text-base text-text-primary/85 font-medium leading-relaxed mb-6">
              {educationItem.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {educationItem.skills.map((skill, i) => (
                <span
                  key={i}
                  className="text-xs font-bold bg-background text-secondary-accent px-3 py-1.5 rounded-lg border border-border uppercase tracking-wider group-hover/item:border-secondary-accent/40 transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Work Experience & Campus Organizations (2 Vertical Portrait Columns) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        {/* Column 1: Work Experience */}
        <div className="flex flex-col">
          <FadeDown>
            <div className="mb-8 border-b border-border pb-4 border-l-4 border-l-primary pl-4 flex items-center justify-between">
              <h4 className="text-lg md:text-xl font-bold text-text-primary">
                Work Experience
              </h4>
              <span className="text-xs font-bold tracking-widest uppercase text-secondary-accent">
                {String(workExperiences.length).padStart(2, "0")} Roles
              </span>
            </div>
          </FadeDown>

          <div className="group/list flex flex-col gap-5">
            {workExperiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="group/item flex flex-col p-6 md:p-7 rounded-2xl bg-foreground border border-border hover:border-primary hover:shadow-lg transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-55"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold tracking-widest text-primary uppercase">
                    {exp.date}
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-secondary-accent uppercase bg-thirdary px-2.5 py-1 rounded-full border border-border">
                    {exp.kind}
                  </span>
                </div>

                <h5 className="text-xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:text-primary transition-colors">
                  {exp.role}
                </h5>
                <p className="text-xs font-bold text-secondary-accent tracking-wide uppercase mb-4">
                  {exp.organization}
                </p>

                <p className="text-sm text-text-primary/85 font-medium leading-relaxed mb-5">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-bold bg-background text-secondary-accent px-2.5 py-1 rounded-lg border border-border uppercase tracking-wider group-hover/item:border-secondary-accent/40 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Column 2: Campus Organizations & Community */}
        <div className="flex flex-col">
          <FadeDown delay={0.1}>
            <div className="mb-8 border-b border-border pb-4 border-l-4 border-l-accent pl-4 flex items-center justify-between">
              <h4 className="text-lg md:text-xl font-bold text-text-primary">
                Campus Organizations
              </h4>
              <span className="text-xs font-bold tracking-widest uppercase text-secondary-accent">
                {String(campusOrganizations.length).padStart(2, "0")} Activities
              </span>
            </div>
          </FadeDown>

          <div className="group/list flex flex-col gap-5">
            {campusOrganizations.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="group/item flex flex-col p-6 md:p-7 rounded-2xl bg-foreground border border-border hover:border-accent hover:shadow-lg transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-55"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold tracking-widest text-accent uppercase">
                    {exp.date}
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-secondary-accent uppercase bg-thirdary px-2.5 py-1 rounded-full border border-border">
                    {exp.kind}
                  </span>
                </div>

                <h5 className="text-xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:text-primary transition-colors">
                  {exp.role}
                </h5>
                <p className="text-xs font-bold text-secondary-accent tracking-wide uppercase mb-4">
                  {exp.organization}
                </p>

                <p className="text-sm text-text-primary/85 font-medium leading-relaxed mb-5">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-bold bg-background text-secondary-accent px-2.5 py-1 rounded-lg border border-border uppercase tracking-wider group-hover/item:border-secondary-accent/40 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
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
            <FadeUp key={item.id} delay={idx * 0.1}>
              <div className="group/cert h-full rounded-2xl bg-foreground border border-border hover:border-accent transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden shadow-sm hover:shadow-xl">
                <button
                  type="button"
                  onClick={() => setSelectedCert(item)}
                  aria-label={`Preview ${item.title} certificate`}
                  className="cursor-pointer relative aspect-[4/3] w-full bg-thirdary/70 border-b border-border overflow-hidden text-left"
                >
                  <Image
                    src={item.certificatePreview}
                    alt={`${item.title} Certificate`}
                    fill
                    className="object-contain p-3 transition-transform duration-500 group-hover/cert:scale-105"
                    sizes="(max-width: 768px) 92vw, 33vw"
                  />
                  <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-foreground/95 text-primary border border-border shadow-sm backdrop-blur-sm">
                    {item.fileType}
                  </span>
                </button>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="text-[11px] font-bold tracking-widest text-accent uppercase block mb-2">
                      {item.year}
                    </span>
                    <h5 className="text-lg font-black text-text-primary tracking-tight mb-1">
                      {item.title}
                    </h5>
                    {item.subtitle && (
                      <p className="text-xs font-bold text-primary uppercase tracking-wide mb-3">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-sm font-medium text-text-secondary leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(item)}
                      className="cursor-pointer text-xs font-bold tracking-[0.18em] uppercase text-primary hover:text-accent flex items-center gap-2.5 group/btn transition-colors"
                    >
                      View Certificate
                      <span className="w-6 h-[2px] bg-primary group-hover/btn:bg-accent group-hover/btn:w-10 transition-all duration-300" />
                    </button>

                    <a
                      href={item.certificateFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title} certificate file`}
                      className="p-2 border border-border rounded-full text-primary hover:text-white hover:bg-accent hover:border-accent transition-all duration-300"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
              onClick={() => setSelectedCert(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-foreground border border-border rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl relative z-10"
            >
              <div className="flex justify-between items-start gap-4 p-5 sm:p-6 border-b border-border">
                <div>
                  <span className="text-xs font-bold tracking-widest uppercase text-accent block mb-1">
                    {selectedCert.year}
                    {selectedCert.issueDate ? ` · ${selectedCert.issueDate}` : ""}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight">
                    {selectedCert.title}
                  </h4>
                  {selectedCert.subtitle && (
                    <p className="text-xs sm:text-sm font-bold text-primary mt-0.5">
                      {selectedCert.subtitle}
                    </p>
                  )}
                  {selectedCert.certificateCode && (
                    <span className="inline-block mt-2 text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg bg-thirdary text-secondary-accent border border-border">
                      Certificate Code: {selectedCert.certificateCode}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="cursor-pointer text-text-secondary hover:text-text-primary transition-colors p-2 bg-text-secondary/5 rounded-full"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto flex-grow custom-scrollbar bg-thirdary/50 flex items-center justify-center">
                <Image
                  src={selectedCert.certificatePreview}
                  alt={`${selectedCert.title} Certificate`}
                  width={1400}
                  height={1000}
                  className="w-auto max-w-full max-h-[62vh] h-auto object-contain rounded-xl border border-border shadow-lg"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-border flex flex-col sm:flex-row gap-3 sm:gap-4 bg-foreground">
                <a
                  href={selectedCert.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center font-bold text-xs sm:text-sm tracking-widest uppercase bg-primary hover:bg-accent text-white py-3.5 px-6 rounded-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  {selectedCert.fileType === "PDF" ? "Open Original PDF" : "Open Full Image"}
                </a>
                <a
                  href={selectedCert.certificateFile}
                  download
                  className="flex-1 text-center font-bold text-xs sm:text-sm tracking-widest uppercase border-2 border-border text-primary hover:border-primary py-3.5 px-6 rounded-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="cursor-pointer sm:w-auto text-center font-bold text-xs sm:text-sm tracking-widest uppercase border-2 border-border text-text-secondary hover:text-text-primary hover:border-primary py-3.5 px-6 rounded-xl transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
