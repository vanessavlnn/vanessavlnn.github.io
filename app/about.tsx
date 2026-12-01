import ScrollVelocity from "@/components/ScrollVelocity"
import FadeDown from "@/components/animations/FadeDown"
import Fade from "@/components/animations/Fade"
import FadeLeft from "@/components/animations/FadeLeft"
import Image from "next/image"

export default function About() {
  const velocity = 50

  return (
    <section
      id="about"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background overflow-hidden border-t border-border"
    >
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-secondary-accent uppercase mb-4">
            Discover
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
            About Me
          </h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 px-6 md:px-12">
        <div className="lg:col-span-5 hidden lg:flex flex-col items-center lg:items-center justify-center relative">
          <div className="w-full max-w-[21.875rem] lg:max-w-[28.125rem] relative">
            <Fade>
              <div className="relative z-10 p-2 bg-foreground border border-border rounded-3xl shadow-2xl overflow-hidden aspect-[4/5] w-full group transition-all duration-500 hover:shadow-[0_20px_40px_-5px_rgb(0,0,0,0.15)] dark:hover:shadow-[0_20px_40px_-5px_rgba(255,255,255,0.05)] hover:-translate-y-1">
                <Image
                  src="/images/about.jpeg"
                  alt="Vanessa Valendhita Santoso"
                  fill
                  className="object-cover object-[50%_60%] transition-all duration-700 scale-100 group-hover:scale-105 grayscale group-hover:grayscale-0 hover:grayscale-0"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl" />
              </div>
              <div className="absolute -bottom-8 -left-8 text-8xl lg:text-9xl font-black text-text-secondary/5 select-none pointer-events-none tracking-tighter mix-blend-multiply dark:mix-blend-screen z-0">
                DEV.
              </div>
            </Fade>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div className="flex flex-col">
              <Fade>
                <h4 className="text-lg md:text-xl font-bold text-primary mb-4 flex items-center border-b border-border pb-4">
                  Who Am I?
                </h4>
                <p className="text-base text-text-primary/85 leading-relaxed font-medium">
                  I&apos;m Vanessa Valendhita Santoso, someone who enjoys learning by doing,
                  experimenting with ideas, and challenging myself to understand things beyond the
                  surface. I value curiosity, growth, and turning new knowledge into meaningful
                  experiences.
                </p>
              </Fade>
            </div>

            <div className="flex flex-col">
              <Fade>
                <h4 className="text-lg md:text-xl font-bold text-primary mb-4 flex items-center border-b border-border pb-4">
                  My Approach
                </h4>
                <p className="text-base text-text-primary/85 leading-relaxed font-medium">
                  I believe good solutions start with understanding the problem, not just choosing
                  the technology. I approach challenges through structured thinking,
                  experimentation, and continuous improvement, always looking for ways to make
                  solutions better.
                </p>
              </Fade>
            </div>
          </div>

          <div className="mt-16 md:mt-20">
            <Fade>
              <h4 className="text-lg md:text-xl font-bold text-text-primary mb-8 border-b border-border pb-4 border-l-4 border-l-accent pl-4">
                Personal Details
              </h4>
            </Fade>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-10">
              <FadeLeft delay={0.1}>
                <div className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40">
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    Name
                  </span>
                  <span className="text-base font-semibold text-text-primary">
                    Vanessa Valendhita Santoso
                  </span>
                </div>
              </FadeLeft>

              <FadeLeft delay={0.2}>
                <div className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40">
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    Location
                  </span>
                  <span className="text-base font-semibold text-text-primary">
                    Cempaka Putih, Central Jakarta
                  </span>
                </div>
              </FadeLeft>

              <FadeLeft delay={0.3}>
                <div className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40">
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    Phone
                  </span>
                  <a
                    href="tel:+6287789190589"
                    className="text-base font-semibold text-text-primary hover:text-accent transition-colors"
                  >
                    +62 877-8919-0589
                  </a>
                </div>
              </FadeLeft>

              <FadeLeft delay={0.4}>
                <div className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40">
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    GPA
                  </span>
                  <span className="text-base font-semibold text-text-primary">3.65 / 4.00</span>
                </div>
              </FadeLeft>

              <FadeLeft delay={0.5}>
                <div className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40">
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    Email
                  </span>
                  <a
                    href="mailto:vanessavalendhita@gmail.com"
                    className="text-base font-semibold text-primary hover:text-accent transition-colors underline decoration-accent/60 underline-offset-4"
                  >
                    vanessavalendhita@gmail.com
                  </a>
                </div>
              </FadeLeft>

              <FadeLeft delay={0.6}>
                <div className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40">
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    Education
                  </span>
                  <span className="text-base font-semibold text-text-primary">
                    Universitas Multimedia Nusantara
                  </span>
                </div>
              </FadeLeft>
            </div>
          </div>
        </div>
      </div>

      <Fade>
        <div className="mt-24 md:mt-32 pb-6 border-border">
          <ScrollVelocity
            texts={["Hello I'm Vanessa", "Software · AI & ML · Build & Iterate"]}
            velocity={velocity}
            className="font-black tracking-tighter text-border/80"
          />
        </div>
      </Fade>
    </section>
  )
}
