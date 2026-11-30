"use client"
import Image from "next/image"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"
import GlareHover from "@/components/GlareHover"

interface ProjectItem {
  index: number
  id: string
  imagePath: string
  title: string
  year: string
  category: string
  status: string
  role: string
  shortDescription: string
  overview: string
  problem?: string
  objective?: string
  contribution?: string
  implementation?: string
  features: string[]
  challenges?: string
  lessons?: string
  tech: string[]
  githubUrl?: string
  liveDemoUrl?: string
  isPrivateRepo?: boolean
}

export default function Project() {
  const [isOpen, setIsOpen] = useState<number | null>(null)

  useEffect(() => {
    if (isOpen !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const activeProject = projectList.find((p) => p.index === isOpen)

  const renderCard = (project: ProjectItem, keyPrefix: string) => (
    <GlareHover
      key={`${keyPrefix}-${project.index}`}
      className="group flex flex-col h-full bg-foreground border border-border hover:border-primary rounded-xl overflow-hidden transition-all duration-500 shadow-sm hover:shadow-2xl"
    >
      <div className="relative overflow-hidden aspect-[16/10] bg-thirdary border-b border-border">
        <Image
          src={project.imagePath}
          alt={project.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
          sizes="(max-width: 1024px) 90vw, 33vw"
        />

        <div className="absolute top-4 left-4 z-10">
          <span className="text-[10px] font-bold bg-foreground/95 text-secondary-accent px-2.5 py-1 rounded-full backdrop-blur-md border border-border uppercase tracking-widest shadow-sm">
            {project.status}
          </span>
        </div>

        <div className="absolute top-4 right-4 flex flex-wrap gap-2 justify-end z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-[-10px] group-hover:translate-y-0">
          {project.tech.slice(0, 3).map((tech, i) => (
            <span
              key={i}
              className="text-[10px] font-bold bg-foreground/95 text-primary px-2 py-1 rounded backdrop-blur-md border border-border uppercase tracking-widest shadow-sm"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[10px] font-bold bg-foreground/95 text-primary px-2 py-1 rounded backdrop-blur-md border border-border uppercase tracking-widest shadow-sm">
              +{project.tech.length - 3}
            </span>
          )}
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow relative">
        <div className="absolute top-0 right-6 -translate-y-1/2 bg-foreground border border-border px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-secondary-accent shadow-sm">
          {String(project.index + 1).padStart(2, "0")}
        </div>

        <span className="text-[11px] font-bold tracking-widest text-secondary-accent uppercase mb-2">
          {project.category} · {project.year}
        </span>

        <div className="flex justify-between items-start mb-3">
          <h4 className="text-2xl font-black text-text-primary tracking-tight leading-tight group-hover:text-primary transition-all duration-300">
            {project.title}
          </h4>
        </div>

        <p className="text-sm text-text-primary/80 font-medium leading-relaxed mb-8 flex-grow line-clamp-3">
          {project.shortDescription}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <button
            className="cursor-pointer text-xs font-bold tracking-[0.2em] uppercase text-primary hover:text-accent flex items-center gap-3 group/btn transition-colors"
            onClick={() => setIsOpen(project.index)}
          >
            View Details
            <span className="w-8 h-[2px] bg-primary group-hover/btn:bg-accent group-hover/btn:w-12 transition-all duration-300" />
          </button>

          {(project.liveDemoUrl || project.githubUrl) && (
            <a
              href={project.liveDemoUrl || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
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
          )}
        </div>
      </div>
    </GlareHover>
  )

  return (
    <section
      id="projects"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-border"
    >
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-secondary-accent uppercase mb-4">
            Portfolio
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
            Selected Works
          </h3>
        </div>
      </FadeDown>

      {/* Desktop View: Grid */}
      <div className="hidden lg:grid max-w-7xl mx-auto grid-cols-2 xl:grid-cols-3 gap-8 px-6 md:px-12">
        {projectList.map((project, index) => (
          <FadeUp key={`desktop-${index}`}>{renderCard(project, "desktop")}</FadeUp>
        ))}
      </div>

      {/* Mobile & Tablet View: Infinite Loop Slider */}
      <div className="lg:hidden w-full overflow-hidden relative py-4">
        <div className="flex w-max animate-infinite-scroll hover:[animation-play-state:paused]">
          <div className="flex gap-6 px-3">
            {projectList.map((project) => (
              <div key={`mobile1-${project.index}`} className="w-[85vw] sm:w-[400px] flex-shrink-0">
                {renderCard(project, "mobile1")}
              </div>
            ))}
          </div>
          <div className="flex gap-6 px-3">
            {projectList.map((project) => (
              <div key={`mobile2-${project.index}`} className="w-[85vw] sm:w-[400px] flex-shrink-0">
                {renderCard(project, "mobile2")}
              </div>
            ))}
          </div>
        </div>
      </div>

      <FadeUp>
        <div className="mt-16 flex justify-center w-full px-6">
          <a
            href="https://github.com/vanessavlnn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary border border-primary text-white hover:border-accent hover:bg-accent rounded-xl font-bold tracking-widest text-sm uppercase transition-all duration-300 ease-out group hover:-translate-y-1.5 hover:scale-[1.02] shadow-sm hover:shadow-xl"
          >
            <span>View More on GitHub</span>
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </FadeUp>

      <AnimatePresence>
        {isOpen !== null && activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
              onClick={() => setIsOpen(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-foreground border border-border rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative z-10"
            >
              <div className="flex justify-between items-start gap-4 p-6 border-b border-border">
                <div>
                  <span className="text-xs font-bold tracking-widest text-secondary-accent uppercase block mb-1">
                    {activeProject.category} · {activeProject.year} · {activeProject.status}
                  </span>
                  <h4 className="text-2xl font-black text-text-primary tracking-tight">
                    {activeProject.title}
                  </h4>
                </div>
                <button
                  aria-label="Close modal"
                  className="cursor-pointer text-text-secondary hover:text-text-primary transition-colors p-2 bg-text-secondary/5 rounded-full"
                  onClick={() => setIsOpen(null)}
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto flex-grow custom-scrollbar space-y-8">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-border bg-thirdary">
                  <Image
                    src={activeProject.imagePath}
                    alt={`${activeProject.title} UI preview`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 92vw, 720px"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-text-secondary/10">
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Role
                    </span>
                    <span className="text-sm font-bold bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10 inline-block">
                      {activeProject.role}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Technologies
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs font-bold bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10 uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                    Overview
                  </span>
                  <p className="text-sm font-medium text-text-primary leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                {activeProject.problem && (
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Problem
                    </span>
                    <p className="text-sm font-medium text-text-secondary leading-relaxed">
                      {activeProject.problem}
                    </p>
                  </div>
                )}

                {activeProject.objective && (
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Objective
                    </span>
                    <p className="text-sm font-medium text-text-secondary leading-relaxed">
                      {activeProject.objective}
                    </p>
                  </div>
                )}

                {activeProject.contribution && (
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Contribution
                    </span>
                    <p className="text-sm font-medium text-text-secondary leading-relaxed">
                      {activeProject.contribution}
                    </p>
                  </div>
                )}

                {activeProject.implementation && (
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Implementation
                    </span>
                    <p className="text-sm font-medium text-text-secondary leading-relaxed">
                      {activeProject.implementation}
                    </p>
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-4">
                    Key Features
                  </span>
                  <ul className="space-y-3">
                    {activeProject.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center bg-thirdary/50 p-4 rounded-xl border border-text-secondary/5"
                      >
                        <span className="text-text-primary mr-3 font-black">&rarr;</span>
                        <span className="text-sm font-bold text-text-primary tracking-wide">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProject.challenges && (
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Challenges
                    </span>
                    <p className="text-sm font-medium text-text-secondary leading-relaxed">
                      {activeProject.challenges}
                    </p>
                  </div>
                )}

                {activeProject.lessons && (
                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      Lessons Learned
                    </span>
                    <p className="text-sm font-medium text-text-secondary leading-relaxed">
                      {activeProject.lessons}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-border flex flex-col sm:flex-row gap-4 bg-foreground">
                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center font-bold text-sm tracking-widest uppercase bg-primary hover:bg-accent text-white py-4 rounded-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    Live Demo
                  </a>
                )}

                {activeProject.githubUrl && !activeProject.isPrivateRepo && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 text-center font-bold text-sm tracking-widest uppercase border-2 border-border text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300 py-4 rounded-xl"
                  >
                    Source Code
                  </a>
                )}

                {activeProject.isPrivateRepo && (
                  <button
                    disabled
                    className="flex-1 flex justify-center items-center gap-2 text-center font-bold text-sm tracking-widest uppercase border-2 border-border text-text-secondary opacity-50 cursor-not-allowed py-4 rounded-xl"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Private Repo
                  </button>
                )}

                <button
                  onClick={() => setIsOpen(null)}
                  className={`cursor-pointer text-center font-bold text-sm tracking-widest uppercase py-4 rounded-xl transition-all duration-300 ${
                    activeProject.liveDemoUrl || activeProject.githubUrl
                      ? "flex-1 border-2 border-border text-text-primary hover:border-primary"
                      : "w-full bg-primary hover:bg-accent text-white hover:-translate-y-0.5"
                  }`}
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

const projectList: ProjectItem[] = [
  {
    index: 0,
    id: "phishguard-ai",
    imagePath: "/images/project-phishing-detector.png",
    title: "PhishGuard AI",
    year: "2026",
    category: "AI & Cybersecurity",
    status: "Live",
    role: "ML & Web Developer",
    shortDescription:
      "A machine learning web app that analyzes suspicious URLs in real time to detect phishing threats, displaying threat levels, confidence scores, and security indicators.",
    overview:
      "PhishGuard AI (REVA DYD) is a machine learning-based URL phishing detection web application built to help users spot malicious websites before clicking. It inspects URL structure and security signals in real time to classify links and explain potential phishing risks clearly.",
    problem:
      "Phishing attacks disguise malicious links behind deceptive URLs that look legitimate at a glance, making manual inspection slow and risky for everyday users.",
    objective:
      "Build an accessible real-time web detector that uses machine learning to classify suspicious URLs and surface transparent security insights.",
    implementation:
      "Built with an HTML, CSS, and JavaScript frontend integrated with a Python Flask backend and a Scikit-learn classification pipeline. The engine extracts lexical and security features—such as HTTPS status, raw IP usage, URL length, and suspicious symbol patterns—to return a threat level and confidence score.",
    features: [
      "Real-time suspicious URL scanning and phishing classification",
      "Threat level, prediction outcome, and model confidence score cards",
      "Automated URL indicator checks (HTTPS status, IP usage, URL length, suspicious symbols)",
      "Clean dark cybersecurity UI with actionable analysis explanations",
    ],
    tech: ["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Revlog15/Kel3KerenBngtWuhu",
    liveDemoUrl: "https://computer-securty.vercel.app/index.html",
  },
  {
    index: 1,
    id: "nespus",
    imagePath: "/images/project-nespus.png",
    title: "NesPus",
    year: "2025",
    category: "Web Development",
    status: "Live",
    role: "Full-Stack Web Developer",
    shortDescription:
      "A digital library web platform that simplifies browsing book catalogs, online borrowing, due-date monitoring, and complete loan history tracking.",
    overview:
      "NesPus is a web-based digital school library system built to streamline book discovery and borrowing workflows. Users can register and sign in securely, browse the catalog, borrow books online, and monitor active loans alongside their nearest return deadlines from a clean dashboard.",
    problem:
      "Manual library record-keeping makes it hard for students to check available books, monitor active loans, or keep track of return due dates.",
    objective:
      "Create an intuitive, responsive digital library platform that centralizes book browsing, online loan management, and borrowing history.",
    implementation:
      "Developed with a responsive HTML, CSS, and JavaScript frontend connected to a Node.js and Express backend supporting validated student registration (NIS, entry year, phone, and credentials), authentication, and dynamic loan tracking.",
    features: [
      "Secure login and validated student registration (NIS, entry year, and credentials)",
      "Digital book catalog with cover previews and quick collection browsing",
      "Dashboard overview showing active borrowed books and nearest due dates",
      "Dedicated borrowing status and complete loan history tracking panels",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express"],
    liveDemoUrl: "https://perpus-3-theta.vercel.app/",
  },
  {
    index: 2,
    id: "wonderful-indonesia",
    imagePath: "/images/project-wonderful-indonesia.png",
    title: "Wonderful Indonesia",
    year: "2025",
    category: "Web Game",
    status: "Live",
    role: "Frontend & Game Developer",
    shortDescription:
      "An interactive pixel-art 2D life simulation browser game where players explore iconic Indonesian regions, manage daily stats, and play regional minigames.",
    overview:
      "Wonderful Indonesia is a React-based pixel-art life simulation and exploration game set across the Indonesian archipelago. Players pick an avatar, travel between Sumatra (Danau Toba), Jawa, Kalimantan (Gunung Kelam), Bali, and NTT (Komodo Island), balance daily life stats, manage coins and inventory, and take on location-themed minigames.",
    objective:
      "Blend interactive frontend state management with Indonesian cultural exploration through an engaging, playable browser-based simulation game.",
    implementation:
      "Engineered as a React single-page application featuring real-time in-game clock and player vitals (hunger, sleep, hygiene, happiness, and Life Satisfaction Score), an interactive pixel world map, an inventory modal, and four custom mini-games.",
    features: [
      "Pixel-art exploration map covering Sumatra, Jawa, Kalimantan, Bali, and NTT",
      "Dynamic life simulation stats and Life Satisfaction Score tracking",
      "Four themed minigames: Fishing (Danau Toba), Feeding Komodo, Mining, and Treasure Hunt",
      "In-game economy, rest/hotel activities, and usable item inventory system",
    ],
    tech: ["React", "JavaScript", "HTML", "CSS"],
    liveDemoUrl: "https://wonderful-indonesia-chi.vercel.app/",
  },
  {
    index: 3,
    id: "cimb-niaga-app",
    imagePath: "/images/project-cimbniaga.png",
    title: "CIMB Niaga Digital Banking",
    year: "2025",
    category: "Mobile Development",
    status: "2nd Place · Pitching",
    role: "Mobile UI/UX & App Developer",
    shortDescription:
      "A React Native mobile banking and smart e-KYC onboarding prototype featuring biometric Face Trust scoring, FraudScore™ risk validation, and a modern dark banking dashboard.",
    overview:
      "Created for the CIMB NIAGA Software Engineering Pitching Competition (2nd Place Winner), this React Native & Expo mobile banking prototype reimagines digital account opening and daily banking. It connects a full end-to-end e-KYC workflow—e-KTP capture, selfie verification, OTP, AI Face Trust Score, and FraudScore™—with a sleek dashboard for balances, cards, and subscriptions.",
    problem:
      "Conventional digital banking onboarding often feels fragmented and high-friction, while banks still need reliable identity and fraud signals to approve accounts safely.",
    objective:
      "Design and build an interactive cross-platform mobile banking prototype that balances frictionless onboarding with transparent AI trust and fraud scoring.",
    implementation:
      "Built with React Native, Expo Router, TypeScript, NativeWind, Moti animations, Expo Camera, and Local Authentication across 14+ interactive screens spanning Sign In, multi-step e-KYC verification, FraudScore™, digital signing, and the Home banking dashboard.",
    features: [
      "Complete digital e-KYC onboarding (e-KTP capture, selfie verification, OTP, and digital signing)",
      "AI Identity Trust Score and FraudScore™ risk evaluation breakdown screens",
      "Dark banking dashboard with account summary, multi-card carousel, and active subscriptions",
      "Quick-access Sign In screen with Flazz, QRIS, Transfer, and Cardless shortcuts",
    ],
    tech: ["React Native", "Expo", "TypeScript", "NativeWind", "Moti"],
  },
  {
    index: 4,
    id: "senorita-app",
    imagePath: "/images/project-senorita.png",
    title: "SENORITA Ordering App",
    year: "2026",
    category: "Mobile Development",
    status: "Completed",
    role: "Android Developer",
    shortDescription:
      "A native Android F&B ordering app built with Kotlin, Jetpack Compose, and Supabase featuring Dine-In QR scanning, Take Away, live order tracking, outlet maps, and loyalty rewards.",
    overview:
      "SENORITA is a native Android food and beverage ordering application developed in Kotlin and Jetpack Compose for the Mobile Application Programming (IF570L) course at UMN. Users can search and filter categorized menus, customize items, order Dine-In (via table QR) or Take Away, track kitchen progress live, inspect digital receipts, locate outlets, and redeem loyalty points.",
    problem:
      "Dine-in ordering, takeaway pickups, and loyalty rewards are often fragmented across manual menus and separate cards, causing queues and inconsistent dining experiences.",
    objective:
      "Build a full-featured MVVM native Android ordering app with a cohesive Material 3 design system and Supabase cloud backend.",
    implementation:
      "Engineered with Kotlin, Jetpack Compose, custom Material 3 theming, Navigation Compose, StateFlow/ViewModel MVVM architecture, CameraX for QR table scanning, MapLibre GL + Play Services Location for interactive outlet maps, and Supabase (PostgREST & Auth) via Ktor.",
    features: [
      "Categorized menu catalog with live search, promo tags, and dish customization (spiciness, size, add-ons)",
      "Dine-In (CameraX QR table scanner) & Take Away checkout with cart, payment, and online receipts",
      "Real-time step-by-step Order Tracking, order history, and interactive MapLibre outlet locator",
      "SENORITA Rewards loyalty point system, voucher redemption, and Supabase Auth & PostgREST sync",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Supabase", "CameraX", "MVVM"],
  },
]
