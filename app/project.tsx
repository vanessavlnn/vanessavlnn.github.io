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

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} link`}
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
                {activeProject.liveDemoUrl ? (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center font-bold text-sm tracking-widest uppercase bg-primary hover:bg-accent text-white py-4 rounded-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    Live Demo
                  </a>
                ) : (
                  <button
                    disabled
                    className="flex-1 text-center font-bold text-sm tracking-widest uppercase bg-thirdary text-text-secondary opacity-60 cursor-not-allowed py-4 rounded-xl border border-border"
                  >
                    Demo Coming Soon
                  </button>
                )}

                {activeProject.isPrivateRepo || !activeProject.githubUrl ? (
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
                    Source Code
                  </button>
                ) : (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 text-center font-bold text-sm tracking-widest uppercase border-2 border-border text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300 py-4 rounded-xl"
                  >
                    Source Code
                  </a>
                )}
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
    id: "sikat",
    imagePath: "/images/project-sikat.png",
    title: "SIKAT",
    year: "2026",
    category: "Software Engineering",
    status: "In Development",
    role: "Full-Stack Developer & ML Engineer",
    shortDescription:
      "Sistem Informasi Kesehatan Ayam Terintegrasi — a web-based poultry health management system with AI-powered disease detection from fecal images and IoT monitoring.",
    overview:
      "SIKAT is a web-based integrated poultry health information system designed to assist farmers in monitoring flock health. It combines AI-based disease detection from fecal images with real-time environmental monitoring through IoT sensors.",
    problem:
      "Small-scale poultry farmers often lack access to veterinary expertise, leading to delayed disease identification and significant losses. Manual health monitoring is time-consuming and unreliable.",
    objective:
      "Build an accessible, integrated system that automates poultry disease detection using computer vision and provides real-time environmental monitoring to improve farm management decisions.",
    contribution:
      "Developed the full-stack web application, trained the CNN model for fecal image classification, designed the database schema, and integrated the IoT sensor data pipeline.",
    implementation:
      "The system uses a convolutional neural network (CNN) trained on a labeled dataset of poultry fecal images to classify potential diseases. Environmental data (temperature, humidity, ammonia levels) is collected via IoT sensors and displayed on a real-time dashboard. The backend is built with Flask and the frontend uses React.",
    features: [
      "AI-powered disease detection from fecal image uploads",
      "Real-time IoT environmental monitoring dashboard",
      "Historical health records and trend analysis",
      "Alert system for abnormal environmental conditions",
      "User-friendly interface for non-technical farmers",
    ],
    challenges:
      "Collecting and labeling a sufficient dataset of poultry fecal images was difficult. Ensuring the model generalizes well across different lighting conditions and camera qualities required significant data augmentation.",
    lessons:
      "Learned about deploying ML models in resource-constrained environments, integrating IoT data streams with web applications, and designing user interfaces for non-technical audiences.",
    tech: ["Python", "Flask", "TensorFlow", "React", "IoT", "PostgreSQL"],
    githubUrl: "https://github.com/vanessavlnn",
    isPrivateRepo: false,
  },
  {
    index: 1,
    id: "ecoguard",
    imagePath: "/images/project-ecoguard.png",
    title: "EcoGuard",
    year: "2025",
    category: "Mobile Development",
    status: "Completed",
    role: "Mobile Developer",
    shortDescription:
      "An Android application for environmental monitoring and reporting, enabling users to document and track ecological concerns in their communities.",
    overview:
      "EcoGuard is an Android-based environmental monitoring app that empowers community members to report and track ecological issues such as pollution, illegal dumping, and deforestation.",
    objective:
      "Create a mobile platform that makes environmental reporting accessible and actionable for community members and local authorities.",
    contribution:
      "Led mobile development using Kotlin and Android Studio. Implemented Firebase integration for real-time data sync, Google Maps API for location-based reporting, and the reporting workflow.",
    implementation:
      "Built with Kotlin following MVVM architecture. Uses Firebase Firestore for data storage, Firebase Auth for user management, and Google Maps API for geolocation features. Reports include photos, descriptions, GPS coordinates, and severity classification.",
    features: [
      "Location-based environmental issue reporting",
      "Photo documentation with GPS tagging",
      "Real-time report tracking and status updates",
      "Community feed of nearby environmental reports",
      "Integration with Google Maps for visualization",
    ],
    challenges:
      "Handling offline scenarios gracefully while ensuring data consistency when the device reconnects was a significant challenge.",
    lessons:
      "Strengthened understanding of Android architecture components, Firebase integration patterns, and designing for intermittent connectivity.",
    tech: ["Kotlin", "Android Studio", "Firebase", "Google Maps API"],
    githubUrl: "https://github.com/vanessavlnn",
    isPrivateRepo: false,
  },
  {
    index: 2,
    id: "unity-game",
    imagePath: "/images/project-platformer.png",
    title: "2D Platformer Game",
    year: "2025",
    category: "Game Development",
    status: "Completed",
    role: "Game Developer",
    shortDescription:
      "A 2D platformer game built with Unity and C#, featuring multiple levels, enemy AI, collectibles, and physics-based gameplay mechanics.",
    overview:
      "A side-scrolling 2D platformer game built in Unity as a game development course project. Features multiple levels with increasing difficulty, enemy AI patterns, collectible items, and physics-based movement mechanics.",
    objective:
      "Learn game development fundamentals including game loops, physics simulation, sprite animation, and level design through building a complete playable game.",
    contribution:
      "Sole developer — designed and implemented all gameplay systems, enemy AI behavior, level layouts, UI, and game state management.",
    features: [
      "Multiple levels with progressive difficulty",
      "Enemy AI with patrol and chase behaviors",
      "Physics-based character movement and jumping",
      "Collectible items and scoring system",
      "Game state management (menu, play, pause, game over)",
    ],
    challenges:
      "Balancing difficulty across levels while keeping gameplay engaging. Implementing responsive controls that feel natural on different frame rates.",
    lessons:
      "Gained practical experience with Unity's component system, C# scripting, 2D physics, and iterative game design through playtesting.",
    tech: ["C#", "Unity", "2D Physics"],
    isPrivateRepo: true,
  },
  {
    index: 3,
    id: "portfolio-site",
    imagePath: "/images/project-portfolio.png",
    title: "Personal Portfolio Website",
    year: "2026",
    category: "Web Development",
    status: "In Development",
    role: "Designer & Developer",
    shortDescription:
      "A modern interactive personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Motion to showcase projects, research, skills, and experience.",
    overview:
      "A personal portfolio website showcasing Vanessa's projects, academic research, skills, and experience with dark/light theming, interactive modals, smooth animations, and an AI portfolio assistant.",
    objective:
      "Create a distinctive, memorable portfolio that reflects my journey as an Informatics student exploring software engineering, machine learning, and creative technology.",
    contribution:
      "Full design adaptation, content curation, responsive layout, and interactive feature integration.",
    features: [
      "Interactive Dark & Light Mode",
      "Animated Hero, Timeline, and Glare Project Cards",
      "Detailed Project Case Study & Research Modals",
      "Built-in AI Portfolio Assistant",
    ],
    lessons:
      "Practiced building responsive UI systems with Next.js App Router, Tailwind CSS, and Motion animations.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    githubUrl: "https://github.com/vanessavlnn/vanessavlnn.github.io",
    liveDemoUrl: "https://vanessavlnn.github.io",
    isPrivateRepo: false,
  },
]
