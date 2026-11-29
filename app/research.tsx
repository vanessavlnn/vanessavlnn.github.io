"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

interface ResearchItem {
  id: string
  title: string
  year: string
  status: string
  topic: string
  summary: string
  stack: string[]
  details: {
    abstract: string
    objective: string
    methodology: string
    data: string
    approach: string
    evaluation: string
    findings: string
    limitations: string
    contribution: string
  }
  links: {
    repository?: string
    paper?: string
  }
}

const researchList: ResearchItem[] = [
  {
    id: "poultry-disease-detection",
    title: "Poultry Disease Detection from Fecal Images Using Convolutional Neural Networks",
    year: "2026",
    status: "In Progress",
    topic: "Computer Vision · Deep Learning",
    summary:
      "Investigating CNN architectures for automated classification of poultry diseases based on visual analysis of fecal samples, aiming to provide accessible diagnostic tools for small-scale farmers.",
    stack: ["Python", "TensorFlow", "OpenCV", "NumPy"],
    details: {
      abstract:
        "This research explores the application of convolutional neural networks (CNNs) for automated poultry disease detection through fecal image analysis. The study evaluates multiple CNN architectures on a custom-labeled dataset to determine the most effective approach for classifying common poultry diseases.",
      objective:
        "Develop and evaluate a CNN-based classification system capable of identifying common poultry diseases from fecal images with sufficient accuracy for practical deployment in small-scale farming environments.",
      methodology:
        "A dataset of poultry fecal images was collected and labeled by category. Multiple CNN architectures were trained and compared using transfer learning. Data augmentation techniques were applied to address class imbalance and improve generalization.",
      data: "Custom dataset of labeled poultry fecal images collected from local farms, supplemented with publicly available veterinary reference images. Images were preprocessed, augmented, and split into training, validation, and test sets.",
      approach:
        "Transfer learning using pre-trained CNN models fine-tuned on the domain-specific dataset. Architectures compared include variations of established models adapted for the classification task.",
      evaluation:
        "Models evaluated using accuracy, precision, recall, F1-score, and confusion matrix analysis on a held-out test set.",
      findings:
        "Research is currently in progress. Preliminary results show promising classification performance on the validation set, but further evaluation and testing are needed.",
      limitations:
        "Dataset size is limited. Image quality varies due to different capture conditions. The model has not yet been validated in real-world deployment scenarios.",
      contribution:
        "Dataset collection and labeling, model training and evaluation pipeline, literature review, and experimental design.",
    },
    links: {
      repository: "https://github.com/vanessavlnn",
    },
  },
]

export default function Research() {
  const [selected, setSelected] = useState<ResearchItem | null>(null)

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [selected])

  return (
    <section
      id="research"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-border"
    >
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-secondary-accent uppercase mb-4">
            Academic Exploration
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
            Research &amp; Studies
          </h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-6">
        {researchList.map((item, idx) => (
          <FadeUp key={item.id} delay={idx * 0.1}>
            <div className="group bg-foreground border border-border hover:border-primary rounded-2xl p-6 md:p-10 transition-all duration-300 shadow-sm hover:shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold tracking-widest uppercase bg-thirdary text-primary px-3 py-1 rounded-lg border border-border">
                    R / {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-bold tracking-widest uppercase text-secondary-accent">
                    {item.topic}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-accent text-white">
                    {item.status}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-secondary-accent">
                    {item.year}
                  </span>
                </div>
              </div>

              <h4 className="text-2xl md:text-3xl font-black text-text-primary tracking-tight mb-4">
                {item.title}
              </h4>

              <p className="text-base text-text-primary/85 font-medium leading-relaxed mb-6 max-w-4xl">
                {item.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {item.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs font-bold bg-thirdary text-secondary-accent px-3 py-1.5 rounded-lg border border-border uppercase tracking-wider"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border">
                <button
                  onClick={() => setSelected(item)}
                  className="cursor-pointer text-xs font-bold tracking-[0.2em] uppercase text-primary hover:text-accent flex items-center gap-3 group/btn transition-colors"
                >
                  View Methods &amp; Findings
                  <span className="w-8 h-[2px] bg-primary group-hover/btn:bg-accent group-hover/btn:w-12 transition-all duration-300" />
                </button>

                {item.links.repository && (
                  <a
                    href={item.links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
                  >
                    Repository
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
              onClick={() => setSelected(null)}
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
                  <span className="text-xs font-bold tracking-widest uppercase text-secondary-accent block mb-1">
                    {selected.topic} · {selected.year}
                  </span>
                  <h4 className="text-xl md:text-2xl font-black text-text-primary tracking-tight">
                    {selected.title}
                  </h4>
                </div>
                <button
                  aria-label="Close modal"
                  className="cursor-pointer text-text-secondary hover:text-text-primary transition-colors p-2 bg-text-secondary/5 rounded-full"
                  onClick={() => setSelected(null)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto flex-grow custom-scrollbar space-y-6">
                {Object.entries(selected.details).map(([key, value]) => (
                  <div key={key} className="pb-4 border-b border-text-secondary/10 last:border-b-0">
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-2">
                      {key}
                    </span>
                    <p className="text-sm font-medium text-text-primary leading-relaxed">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 border-t border-border flex flex-col sm:flex-row gap-4 bg-foreground">
                {selected.links.repository && (
                  <a
                    href={selected.links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center font-bold text-sm tracking-widest uppercase bg-primary hover:bg-accent text-white py-4 rounded-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    View Repository
                  </a>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="cursor-pointer flex-1 text-center font-bold text-sm tracking-widest uppercase border-2 border-border text-text-primary hover:border-primary py-4 rounded-xl transition-all duration-300"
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
