import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Hero from "./hero"
import About from "./about"
import Experience from "./experience"
import Research from "./research"
import TechStack from "./tech-stack"
import Project from "./project"
import Contact from "./contact"

export default function Home() {
  return (
    <>
      <header className="cursor-default sticky top-0 z-50">
        <Header />
      </header>
      <main className="bg-background text-text-primary min-h-screen">
        <Hero />
        <About />
        <Experience />
        <Research />
        <TechStack />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
