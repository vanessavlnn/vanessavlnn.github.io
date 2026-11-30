"use client"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

export default function TechStack() {
  return (
    <section
      id="techstack"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-border overflow-hidden"
    >
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-secondary-accent uppercase mb-4">
            Skills &amp; Toolkit
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
            My Tech Stack
          </h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {techCategories.map((category, idx) => (
          <div key={idx} className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
            <div className="md:w-1/3">
              <FadeDown delay={idx * 0.1}>
                <h4 className="text-2xl font-black text-primary tracking-tight mb-2">
                  {category.title}
                </h4>
                <p className="text-text-secondary font-medium text-sm">{category.description}</p>
              </FadeDown>
            </div>
            <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
              {category.technologies.map((tech, techIdx) => (
                <FadeUp key={techIdx} delay={idx * 0.08 + techIdx * 0.04}>
                  <div className="group flex flex-col items-center justify-center p-6 bg-foreground hover:bg-thirdary/70 border border-border hover:border-primary rounded-2xl transition-all duration-300 hover:-translate-y-2 h-full shadow-sm">
                    <div className="w-12 h-12 mb-4 transition-colors flex items-center justify-center pointer-events-none">
                      {tech.svg ? (
                        <img
                          src={tech.svg}
                          alt={tech.name}
                          className="w-full h-full tech-icon-img object-contain"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-black text-base bg-thirdary text-primary rounded-xl border border-border">
                          {tech.badge}
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-bold text-text-primary text-center">
                      {tech.name}
                    </span>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

interface TechItem {
  name: string
  svg?: string
  badge?: string
}

const techCategories: {
  title: string
  description: string
  technologies: TechItem[]
}[] = [
  {
    title: "Languages",
    description: "Programming languages used across academic coursework, research, and personal builds.",
    technologies: [
      { name: "Python", svg: "./icons/python.svg" },
      { name: "C#", svg: "./icons/csharp.svg" },
      { name: "Kotlin", svg: "./icons/kotlin.svg" },
      { name: "Java", svg: "./icons/java.svg" },
      { name: "C", svg: "./icons/c.svg" },
    ],
  },
  {
    title: "Development",
    description: "Application domains and software engineering paradigms I actively build with.",
    technologies: [
      { name: "Android Dev", svg: "./icons/android.svg" },
      { name: "Unity Dev", svg: "./icons/unity.svg" },
      { name: "Web Dev", svg: "./icons/react.svg" },
      { name: "HTML5", svg: "./icons/html.svg" },
      { name: "CSS3", svg: "./icons/css.svg" },
      { name: "OOP", badge: "OOP" },
    ],
  },
  {
    title: "AI & Data",
    description: "Machine learning, computer vision, and data analysis technologies.",
    technologies: [
      { name: "TensorFlow", svg: "./icons/tensorflow.svg" },
      { name: "Machine Learning", badge: "ML" },
      { name: "Deep Learning", badge: "DL" },
      { name: "Computer Vision", badge: "CV" },
      { name: "Data Visualization", badge: "VIZ" },
    ],
  },
  {
    title: "Tools & Platforms",
    description: "Development environments, version control, and database tools.",
    technologies: [
      { name: "Git", svg: "./icons/git.svg" },
      { name: "GitHub", svg: "./icons/github.svg" },
      { name: "Google Colab", svg: "./icons/colab.svg" },
      { name: "Android Studio", svg: "./icons/androidstudio.svg" },
      { name: "VS Code", svg: "./icons/vscode.svg" },
      { name: "PostgreSQL", svg: "./icons/postgresql.svg" },
      { name: "Supabase", svg: "./icons/supabase.svg" },
    ],
  },
]
