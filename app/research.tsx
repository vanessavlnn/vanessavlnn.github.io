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
    id: "url-phishing-random-forest",
    title:
      "URL Phishing Detection System Using Random Forest and Lexical URL Analysis as an Intrusion Detection Approach",
    year: "2026",
    status: "Completed",
    topic: "Cybersecurity · Machine Learning",
    summary:
      "Developed a lightweight anomaly-based phishing detection approach combining lexical URL feature extraction and Random Forest classification (88.09% accuracy on 65,040 balanced URLs), demonstrated through the PhishGuard REVA DYD web prototype.",
    stack: ["Python", "Random Forest", "Scikit-learn", "Flask", "Lexical URL Analysis"],
    details: {
      abstract:
        "Phishing attacks exploit social engineering through deceptive URLs to compromise user confidentiality. This study analyzes real-world Phishing-as-a-Service threats and develops a machine learning detection approach using Random Forest trained on lexical URL characteristics—such as URL length, path length, subdomain count, special characters, HTTPS usage, and suspicious keywords—paired with the PhishGuard REVA DYD web proof-of-concept.",
      objective:
        "Design an automated, lightweight lexical URL phishing classifier as an additional intrusion detection layer and translate ML predictions into an accessible web interface with transparent risk explanations.",
      methodology:
        "Quantitative experimental workflow covering dataset collection, cleaning and normalization, binary label encoding, lexical URL feature extraction, balanced undersampling, train-test splitting, Random Forest training, confusion-matrix evaluation, threat modeling (CIA Triad & IDS), and Flask prototype integration.",
      data: "Balanced binary dataset of 65,040 URLs (32,520 benign and 32,520 phishing) filtered and undersampled from a multi-class public URL corpus (including benign, phishing, defacement, and malware categories).",
      approach:
        "Anomaly-based intrusion detection using a Random Forest ensemble classifier over lexical features (path_length, url_length, num_subdomains, num_slashes_path, domain_length, num_dots_domain, num_special_chars, has_https, has_suspicious_word, and has_ip) without fetching full webpage content.",
      evaluation:
        "Evaluated via accuracy, per-class precision, recall, F1-score, confusion matrix (5,832 TN, 5,627 TP, 754 FP, 795 FN), correlation heatmap, and Random Forest feature importance ranking.",
      findings:
        "Random Forest achieved 88.09% overall accuracy with balanced performance across classes (phishing: 0.88 precision, 0.88 recall, 0.88 F1-score; benign: 0.88 precision, 0.89 recall, 0.88 F1-score). Feature importance revealed path_length, url_length, num_subdomains, num_slashes_path, and domain_length as the top discriminative signals.",
      limitations:
        "Restricted to lexical URL analysis without inspecting HTML DOM structure, webpage visuals, or email headers; evaluated solely with Random Forest; and deployed as a proof-of-concept web app rather than a production browser extension or email gateway.",
      contribution:
        "First author — contributed to phishing case & threat modeling analysis, lexical feature extraction and Random Forest evaluation, PhishGuard REVA DYD prototype development, and paper writing.",
    },
    links: {
      repository: "https://github.com/Revlog15/Kel3KerenBngtWuhu",
      paper: "/research/url-phishing-detection-random-forest.pdf",
    },
  },
  {
    id: "stroke-risk-ml-comparative",
    title:
      "Comparative Analysis of Machine Learning Algorithms for Stroke Risk Prediction Using Clinical Data",
    year: "2026",
    status: "Completed",
    topic: "Machine Learning · Healthcare Analytics",
    summary:
      "Benchmarked five machine learning classifiers (Logistic Regression, KNN, SVM, Random Forest, XGBoost) on 5,110 clinical records with SMOTE and engineered risk indicators, achieving 93.84% accuracy with XGBoost and 0.80 recall with Logistic Regression.",
    stack: ["Python", "XGBoost", "Scikit-learn", "SMOTE", "Random Forest", "SVM"],
    details: {
      abstract:
        "Early stroke risk assessment is vital for clinical prevention, yet medical datasets suffer from missing values and severe class imbalance. This study benchmarks five classifiers—Logistic Regression, K-Nearest Neighbors, Support Vector Machine, Random Forest, and XGBoost—on the structured Healthcare Stroke Dataset using median imputation, leakage-free scaling, SMOTE oversampling, and four engineered clinical risk features.",
      objective:
        "Compare multiple ML classifiers under a unified preprocessing pipeline, identify the strongest model across accuracy, precision, recall, and F1-score, determine the most influential clinical predictors, and assess engineered risk indicators.",
      methodology:
        "End-to-end comparative ML pipeline: data inspection, median BMI imputation (201 missing values), one-hot encoding, 80:20 train-test split, StandardScaler fitted strictly on training data, SMOTE applied only to the training split, exploratory correlation analysis, and fixed-parameter cross-algorithm evaluation.",
      data: "Healthcare Stroke Dataset (Kaggle) comprising 5,110 structured patient records with clinical and demographic variables (age, hypertension, heart_disease, avg_glucose_level, BMI, smoking_status, work_type, Residence_type, ever_married) and an imbalanced binary stroke target.",
      approach:
        "Compared linear (Logistic Regression), instance-based (KNN), kernel-based (SVM), bagging (Random Forest), and gradient boosting (XGBoost) classifiers enhanced with four engineered features: age_group, bmi_category, cardiovascular_risk, and metabolic_risk.",
      evaluation:
        "Benchmarked using accuracy, precision, recall, and F1-score, complemented by confusion-matrix error analysis (XGBoost: 954 TN, 18 FP, 45 FN, 5 TP) and top-10 XGBoost feature importance.",
      findings:
        "XGBoost led overall accuracy (93.84%) and precision (0.2174), followed closely by Random Forest (93.05%). Logistic Regression achieved the highest sensitivity with 0.80 recall and 0.2332 F1-score (74.27% accuracy), while SVM balanced 84.05% accuracy with 0.44 recall. Feature importance confirmed age as the dominant predictor, with age and engineered cardiovascular_risk showing the strongest correlation with stroke (~0.25).",
      limitations:
        "Severe class imbalance still resulted in high false negatives for tree-based models; study relied solely on tabular clinical features without medical imaging or external hospital validation, and used baseline hyperparameters without extensive tuning.",
      contribution:
        "First author — contributed to preprocessing & SMOTE pipeline design, clinical feature engineering, 5-model experimental benchmarking, visualization, and manuscript authorship.",
    },
    links: {
      repository:
        "https://github.com/vanessavlnn/Comparative-Analysis-of-Machine-Learning-Algorithms-for-Stroke-Risk-Prediction-Using-Clinical-Data",
      paper: "/research/stroke-risk-prediction-ml-comparative.pdf",
    },
  },
  {
    id: "housing-price-statistical-r",
    title: "Analysis of Housing Price Factors Using Statistical Methods and R Programming",
    year: "2025",
    status: "Completed",
    topic: "Statistics · Data Analysis",
    summary:
      "Conducted descriptive, inferential, correlation, and regression analyses in R on 414 real estate transactions, confirming MRT proximity (r = −0.6736, R² = 0.4538) and geographic latitude zone (Hedges' g = 1.10) as dominant price drivers.",
    stack: ["R", "RStudio", "ggplot2", "dplyr", "psych", "Statistical Inference"],
    details: {
      abstract:
        "Understanding urban housing valuation requires rigorous statistical evidence across property and location variables. Using R Programming on 414 transactions from the UCI Real Estate Valuation Dataset, this study combines descriptive statistics, Pearson correlation, one-sample and Welch two-sample t-tests, simple linear regression with classical assumption diagnostics, and chi-square testing to identify significant drivers of price per unit area.",
      objective:
        "Quantify descriptive distributions and normality, test mean housing prices against a benchmark and across geographic latitude zones, model the effect of MRT station distance on unit price, and examine associations between nearby convenience stores and location zones.",
      methodology:
        "Column standardization and feature engineering of two categorical variables (conv_cat for convenience store tiers and zone splitting Zone_HighLat vs Zone_LowLat), followed by descriptive profiling, visual EDA (histograms, scatter plots, boxplots, Q-Q plots), parametric/robust hypothesis testing, and OLS regression diagnostics in RStudio.",
      data: "UCI Machine Learning Repository Real Estate Valuation Dataset containing 414 property transaction observations across 8 base variables (house_age, distance_mrt, conv_stores, latitude, longitude, price_unit) plus 2 engineered categorical features (conv_cat, zone) with zero missing values.",
      approach:
        "Implemented statistical inference in R using dplyr, ggplot2, and psych: Pearson correlation matrix, one-sample t-test (μ = 40), Levene's variance homogeneity test leading to Welch Two-Sample t-test with Hedges' g effect size, OLS regression (price_unit ~ distance_mrt), Shapiro-Wilk residual normality test, and Chi-Square independence test.",
      evaluation:
        "Assessed via p-values (α = 0.05), 95% confidence intervals, correlation coefficients (r), Hedges' g effect size, coefficient of determination (R²), F-statistic, Shapiro-Wilk W statistic, and residual diagnostic plots.",
      findings:
        "Distance to MRT was the strongest price predictor (r = −0.6736), followed by nearby convenience stores (r = 0.5710), while house age showed only weak correlation (r = −0.2106). Mean price (37.98) differed significantly from 40 (p = 0.0027); Zone_HighLat (Mean = 44.45) significantly exceeded Zone_LowLat (Mean = 31.32, t = 11.174, p < 2.2e-16) with a large effect size (Hedges' g = 1.10). Simple linear regression confirmed MRT distance significantly reduces price (slope = −0.00726, R² = 0.4538), and Chi-Square confirmed store-tier dependence on zone.",
      limitations:
        "Shapiro-Wilk testing on regression residuals (W = 0.9325, p = 9.639e-13) and Residuals vs Fitted plots revealed non-normality, non-linearity, and potential heteroskedasticity—indicating that simple linear regression alone is suboptimal and motivating multiple or non-linear models.",
      contribution:
        "First author — led R statistical scripting, hypothesis testing, regression diagnostics, ggplot2 visualizations, and full report writing.",
    },
    links: {
      repository:
        "https://github.com/vanessavlnn/Analysis-of-Housing-Price-Factors-Using-Statistical-Methods-and-R-Programming-PROBABILITY-STATISTIC-",
      paper: "/research/housing-price-factors-statistical-r.pdf",
    },
  },
]

export default function Research() {
  const [selected, setSelected] = useState<ResearchItem | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null)
    }

    if (selected) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", handleKeyDown)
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

                <div className="flex flex-wrap items-center gap-5">
                  {item.links.paper && (
                    <a
                      href={item.links.paper}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
                    >
                      Read Paper (PDF)
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    </a>
                  )}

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
                {selected.links.paper && (
                  <a
                    href={selected.links.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center font-bold text-sm tracking-widest uppercase bg-primary hover:bg-accent text-white py-4 rounded-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    Read Paper (PDF)
                  </a>
                )}
                {selected.links.repository && (
                  <a
                    href={selected.links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center font-bold text-sm tracking-widest uppercase border-2 border-border text-primary hover:border-primary hover:-translate-y-1 py-4 rounded-xl transition-all duration-300"
                  >
                    View Repository
                  </a>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="cursor-pointer sm:w-auto px-8 text-center font-bold text-sm tracking-widest uppercase border-2 border-border text-text-secondary hover:text-text-primary hover:border-primary py-4 rounded-xl transition-all duration-300"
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
