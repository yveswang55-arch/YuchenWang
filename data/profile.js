window.PORTFOLIO_DATA = {
  name: "Yuchen Wang",
  shortName: "Yuchen Wang",
  initials: "YW",
  status: "MSBA candidate building an analytics career across data, strategy, finance, and customer insight",
  headline: "Business Analytics Graduate Student | Analytics, Market Research & Decision Science",
  summary:
    "I connect quantitative analysis with business judgment, turning messy datasets, market signals, and operational questions into clear recommendations.",
  location: "Atlanta, Georgia",
  links: {
    github: "",
    resume: "assets/Yuchen-Wang-Resume.pdf",
    linkedin: "https://www.linkedin.com/in/yves-wang5"
  },
  signals: [
    {
      label: "Profile",
      value: "Emory MSBA candidate with a B.Econ. background in International Economics and Trade",
      detailSections: [
        {
          title: "Positioning",
          items: [
            "Master of Science in Business Analytics candidate at Emory University's Goizueta Business School.",
            "Bachelor of Economics background from Central University of Finance and Economics.",
            "Focused on analytics work that connects business context, quantitative modeling, and clear stakeholder communication."
          ]
        }
      ]
    },
    {
      label: "Analytical stack",
      value: "Python, R, SQL, Stata, Excel, Tableau, AWS, Jupyter, RapidMiner",
      detailSections: [
        {
          title: "Tools I use",
          items: [
            "Python, R, SQL, Stata, SPSS, EViews, Excel, Tableau, Jupyter, AWS RDS, AWS S3, AWS DynamoDB, and RapidMiner.",
            "Used Stata for causal inference and DID modeling, SQL for data processing and finance checks, and Tableau for visual analytics storytelling."
          ]
        }
      ]
    },
    {
      label: "Working style",
      value: "Exploratory, curious, comfortable with vibe coding, and interested in AI agents for analytical workflows",
      detailSections: [
        {
          title: "How I work",
          items: [
            "I like exploring ambiguous business questions before forcing them into a model.",
            "I use vibe coding to move quickly from ideas to working prototypes, then refine the logic carefully.",
            "I am especially interested in AI agents as a way to speed up analysis, documentation, and repeatable research workflows."
          ]
        }
      ]
    }
  ],
  stats: [
    {
      value: "166",
      label: "Undergraduate credits completed",
      detailSections: [
        {
          title: "Academic breadth",
          items: [
            "Completed 166 undergraduate credits across economics, trade, statistics, finance, programming, and database coursework.",
            "Built a foundation that supports both business analysis and quantitative modeling."
          ]
        }
      ]
    },
    {
      value: "20",
      label: "MSBA courses and bootcamps listed",
      detailSections: [
        {
          title: "Course history",
          items: [
            "Summer 2025: Math Bootcamps, Business Bootcamp, and Problem Solving Bootcamp.",
            "Fall 2025: Technology Bootcamp, Business Statistics, Managing Big Data, Intro to Business Analytics, AI & Machine Learning, Data Visualization, and Prescriptive Analytics.",
            "Spring 2026: Digital Analytics & Causal Inference, Marketing Analytics, Machine Learning & AI at Scale, Deep & Reinforcement Learning, Analytics Practicum, and Problem Solving Bootcamp.",
            "Fall 2026 planned/in progress: Project Management, Multinational Firms & Strategy, and Applied Entrepreneurship."
          ]
        }
      ]
    },
    {
      value: "5",
      label: "Detailed case studies",
      detailSections: [
        {
          title: "Portfolio cases",
          items: [
            "Small-business loan repayment prediction.",
            "NBA contract valuation with interpretable machine learning.",
            "Yelp restaurant review text analytics.",
            "Causal Roadmap critique across healthcare safety monitoring cases.",
            "Beijing-Tianjin-Hebei policy impact study."
          ]
        }
      ]
    },
    {
      value: "3",
      label: "Professional analytics settings",
      detailSections: [
        {
          title: "Professional settings",
          items: [
            "Customer experience analytics with Delta Air Lines.",
            "Industry and policy research with CITIC Securities.",
            "Finance operations and reconciliation support with China Railway Asset Management Company."
          ]
        }
      ]
    }
  ],
  about: [
    "I am an MSBA candidate at Emory University's Goizueta Business School, with a Bachelor of Economics background in International Economics and Trade from Central University of Finance and Economics.",
    "My work sits at the intersection of analytics, finance, market research, and business strategy. I use Python, SQL, R, Tableau, Stata, Excel, and AWS tools to move from raw data to decisions that stakeholders can act on.",
    "My experience spans Delta Air Lines customer experience analytics, CITIC Securities market and policy research, China Railway financial reporting, and academic case studies in machine learning, marketing analytics, and causal inference."
  ],
  projects: [
    {
      id: "C01",
      name: "PRSM Small-Business Loan Repayment Prediction",
      type: "Finance ML case study",
      category: "finance",
      metric: "999 loans after leakage audit",
      description:
        "Built a leakage-aware modeling workflow to predict whether small-business loans were on track for repayment at month six.",
      impact: [
        "Created PRSM as a month-six repayment progress measure and removed impossible records.",
        "Audited leakage by excluding repayment-derived variables before modeling.",
        "Ranked severe repayment risk with a review rule that found 60% of severe loans in the top 20% review group."
      ],
      tech: ["Regression", "Ridge", "Lasso", "DNN", "Logistic Regression", "10-fold CV"],
      detailSections: [
        {
          title: "Business question",
          items: [
            "A small-business lender needed an early signal at month six: which loans were on pace to be fully repaid, and which required closer review?",
            "PRSM was defined as twice the amount repaid by month six divided by total owed, creating a normalized repayment progress outcome."
          ]
        },
        {
          title: "Data and modeling",
          items: [
            "Started from 1,000 loans and removed one impossible record with PRSM greater than 2, leaving 999 usable loans.",
            "Used 30 pre-approval variables and excluded direct repayment variables to prevent leakage.",
            "Engineered log income, log payroll, log loan amount, commission rate, and a many-tradelines indicator.",
            "Compared OLS, Ridge, Lasso, and DNN models, with real models reducing baseline error by about 27%."
          ]
        },
        {
          title: "Decision value",
          items: [
            "Final nested OLS reached R^2 = 0.450, with broker/ISO channel variables contributing the largest lift.",
            "The severe-risk ranking reached 0.84 accuracy and gave a 2.7x lift over random review.",
            "Recommendations focused on auditing weaker broker channels, scaling stronger channels, and tiering approvals by predicted risk."
          ]
        }
      ]
    },
    {
      id: "C02",
      name: "NBA Contract Valuation Audit",
      type: "Sports analytics case study",
      category: "sports",
      metric: "6,706 player-seasons",
      description:
        "Designed an interpretable, leakage-aware machine learning tool to benchmark NBA player contracts against predicted salary-cap share.",
      impact: [
        "Built a panel dataset from Basketball Reference, HoopsHype, and salary-cap records.",
        "Identified salary-history leakage with SHAP and rebuilt the feature set.",
        "Used XGBoost and TreeSHAP to flag overvalued and undervalued contracts."
      ],
      tech: ["XGBoost", "SHAP", "LightGBM", "Random Forest", "Rolling Backtest"],
      detailSections: [
        {
          title: "Business question",
          items: [
            "NBA teams make long-horizon roster decisions under salary-cap pressure, where one mispriced contract can limit flexibility for years.",
            "The case study benchmarked player salaries as a share of the cap using performance features rather than salary history."
          ]
        },
        {
          title: "Data and controls",
          items: [
            "Combined Basketball Reference, HoopsHype, and salary-cap data across 6,706 player-seasons, 1,481 players, and 16 seasons from 2010 to 2025.",
            "Initial models produced unrealistic performance because prior salary-cap share leaked into the target.",
            "After removing salary history, XGBoost reached R^2 = 0.771 on the 2025 holdout."
          ]
        },
        {
          title: "Applied findings",
          items: [
            "Backtesting across 2020-2024 produced mean R^2 of about 0.737, supporting year-to-year stability.",
            "The 2024-25 Clippers example flagged Ben Simmons as overvalued and Ivica Zubac as undervalued relative to predicted cap share.",
            "The tool is positioned as a decision support layer, not a replacement for front-office judgment."
          ]
        }
      ]
    },
    {
      id: "C03",
      name: "Yelp Restaurant Review Text Analytics",
      type: "Marketing analytics case study",
      category: "marketing",
      metric: "657K+ Yelp reviews",
      description:
        "Analyzed Philadelphia restaurant reviews to learn what diners actually talk about and how those topics move star ratings.",
      impact: [
        "Modeled 657,412 reviews across 5,324 restaurants and 13 cuisine categories.",
        "Used LDA topics, sentiment, cuisine controls, and cluster-robust regression.",
        "Found that operational friction topics explained rating damage beyond sentiment alone."
      ],
      tech: ["NLP", "LDA", "Sentiment", "OLS", "Cluster-robust SE", "Text Analytics"],
      detailSections: [
        {
          title: "Business question",
          items: [
            "Restaurants with similar star averages can have very different customer experience problems.",
            "The project asked which topics diners discuss, how those topics shape ratings, and whether failure modes differ by cuisine."
          ]
        },
        {
          title: "Method",
          items: [
            "Processed 657,412 Yelp reviews from 5,324 Philadelphia restaurants between 2005 and 2022.",
            "Removed 78 cuisine-identifying terms so topics would capture experience issues rather than cuisine labels.",
            "Fit a 12-topic LDA model and regressed star ratings on sentiment, topic shares, and cuisine dummies with 80/20 validation."
          ]
        },
        {
          title: "Findings",
          items: [
            "Topics added 12.2 percentage points of explanatory power over sentiment alone.",
            "Customer conflicts, taste disappointment, and wait time were the strongest negative operational topics.",
            "Recommendations emphasized monitoring topic share before star ratings, then prioritizing cuisine-specific service failures."
          ]
        }
      ]
    },
    {
      id: "C04",
      name: "Causal Roadmap in Healthcare Safety Monitoring",
      type: "Causal inference case study",
      category: "causal",
      metric: "2 safety monitoring cases",
      description:
        "Applied the Causal Roadmap to critique two healthcare safety monitoring studies involving drug safety and EHR phenotyping.",
      impact: [
        "Reviewed NSAID versus opioid AKI risk with TMLE, OAL, and cross-fitting.",
        "Critiqued anaphylaxis phenotyping with Super Learner, NLP, and DAG-guided feature selection.",
        "Translated methodological strengths and risks into practical recommendations."
      ],
      tech: ["Causal Roadmap", "TMLE", "OAL", "Cross-fitting", "Super Learner", "EHR NLP"],
      detailSections: [
        {
          title: "Case 1: drug safety",
          items: [
            "Studied a Medicare-EHR cohort of osteoarthritis patients comparing NSAIDs and opioids for acute kidney injury risk.",
            "The roadmap focused on high-dimensional confounding, new-user design, intention-to-treat risk difference, and TMLE model selection.",
            "After adjustment, the apparent AKI risk difference became statistically non-significant, showing how confounding shaped the unadjusted result."
          ]
        },
        {
          title: "Case 2: EHR phenotyping",
          items: [
            "Reviewed an anaphylaxis prediction study using structured EHR variables, NLP features, and Super Learner.",
            "The critique emphasized DAG-guided feature selection, outcome-blind clustering, external validation, calibration, and overfitting risk.",
            "Recommendations included broader labels, multi-site annotation, calibration checks, and stronger validation of causal assumptions."
          ]
        }
      ]
    },
    {
      id: "C05",
      name: "Beijing-Tianjin-Hebei Policy Impact Study",
      type: "Policy analytics project",
      category: "policy",
      metric: "2013-2021 panel data",
      description:
        "Collected and processed environmental and economic data to evaluate the impact of Beijing-Tianjin-Hebei industrial transfer policy.",
      impact: [
        "Collected regional environmental and economic data from 2013 to 2021.",
        "Applied Difference-in-Differences modeling and robustness checks.",
        "Visualized regional outcome differences to explain policy impact."
      ],
      tech: ["Python", "SQL", "Stata", "DID", "R"],
      detailSections: [
        {
          title: "Project scope",
          items: [
            "Collected and cleaned environmental and economic panel data for Beijing, Tianjin, and Hebei from 2013 to 2021.",
            "Used Python and SQL to process raw data before modeling."
          ]
        },
        {
          title: "Modeling approach",
          items: [
            "Applied a Difference-in-Differences framework in Stata.",
            "Ran placebo tests and parallel-trend checks to examine robustness.",
            "Used R visualizations to communicate differences across Beijing, Tianjin, and Hebei."
          ]
        }
      ]
    }
  ],
  education: [
    {
      school: "Emory University, Goizueta Business School",
      degree: "Master of Science in Business Analytics",
      location: "Atlanta, Georgia",
      date: "Expected Dec 2026",
      details: [
        "STEM-designated MSBA program.",
        "Coursework spans statistics, big data, machine learning, visualization, causal inference, marketing analytics, strategy, entrepreneurship, and project management."
      ],
      detailSections: [
        {
          title: "Analytics foundation",
          items: [
            "Business Statistics",
            "Managing Big Data",
            "Intro to Business Analytics",
            "AI & Machine Learning",
            "Data Visualization",
            "Prescriptive Analytics"
          ]
        },
        {
          title: "Advanced and applied courses",
          items: [
            "Digital Analytics & Causal Inference",
            "Marketing Analytics",
            "Machine Learning & AI at Scale",
            "Deep & Reinforcement Learning",
            "Analytics Practicum",
            "Project Management"
          ]
        },
        {
          title: "Business strategy context",
          items: [
            "Multinational Firms & Strategy",
            "Applied Entrepreneurship",
            "Math, Business, Technology, and Problem-Solving Bootcamps"
          ]
        }
      ]
    },
    {
      school: "Central University of Finance and Economics",
      degree: "Bachelor of Economics in International Economics and Trade",
      location: "Beijing, China",
      date: "2021 - 2025",
      details: [
        "Training in international economics, trade, finance, statistics, econometrics, programming, databases, and data visualization.",
        "Coursework built the economics and quantitative foundation for analytics work."
      ],
      detailSections: [
        {
          title: "Quantitative and data courses",
          items: [
            "Calculus I/II",
            "Linear Algebra",
            "Probability and Statistics",
            "Statistics",
            "Econometrics",
            "Python Programming and Computer Science",
            "Database Principles and Applications",
            "R Data Visualization seminar"
          ]
        },
        {
          title: "Economics and trade courses",
          items: [
            "Microeconomics",
            "Macroeconomics",
            "International Economics",
            "International Trade",
            "International Finance",
            "International Economic Cooperation",
            "Digital Trade"
          ]
        },
        {
          title: "Finance and risk courses",
          items: [
            "Commercial Bank Management",
            "Security Investment",
            "Financial Engineering",
            "Risk Management and Insurance",
            "Asset Valuation"
          ]
        }
      ]
    }
  ],
  experience: [
    {
      date: "Nov 2025 - Present",
      title: "Data Analytics, Customer Experience Department",
      organization: "Delta Air Lines, Inc.",
      description:
        "Translated Delta's CX business objectives into analytical requirements, mapped 32 survey variables across pre-flight, in-flight, and post-flight journey stages, and delivered analytical progress updates to non-technical stakeholders.",
      highlights: ["Customer journey analytics", "32 survey variables", "Stakeholder updates"],
      detailSections: [
        {
          title: "Scope",
          items: [
            "Translated Delta's customer experience business objectives into analytical requirements.",
            "Mapped 32 survey variables across pre-flight, in-flight, and post-flight journey stages.",
            "Prepared analytical progress updates for non-technical stakeholders."
          ]
        }
      ]
    },
    {
      date: "Summer 2023",
      title: "Industry Research & Analytics Intern, Securities Sales Department",
      organization: "CITIC Securities Beijing Headquarters",
      description:
        "Analyzed regulatory policies, macroeconomic trends, and China's internet sector market data to support sales research and investment strategy discussions.",
      highlights: ["Compliance briefing", "Macroeconomic trends", "Internet sector research"],
      detailSections: [
        {
          title: "Research scope",
          items: [
            "Analyzed regulatory policies including Private Equity Fund Supervision.",
            "Synthesized macroeconomic trends in China's private economy.",
            "Tracked China's internet sector market data for sales research and investment strategy discussions."
          ]
        },
        {
          title: "Outputs",
          items: [
            "Prepared compliance briefing materials.",
            "Delivered macroeconomic trend analysis.",
            "Identified 2-3 actionable trends per week for discussion."
          ]
        }
      ]
    },
    {
      date: "Summer 2022",
      title: "Intern, Finance Department",
      organization: "China Railway Asset Management Company",
      description:
        "Used SQL to identify discrepancies in financial statements, supported monthly reconciliation, categorized 200+ financial documents, and proposed reporting adjustments to improve workflow efficiency.",
      highlights: ["SQL checks", "Monthly reconciliation", "200+ documents"],
      detailSections: [
        {
          title: "Finance operations",
          items: [
            "Used SQL to identify discrepancies in financial statements.",
            "Supported monthly reconciliation work.",
            "Categorized more than 200 financial documents and proposed reporting adjustments to improve workflow efficiency."
          ]
        }
      ]
    }
  ],
  leadership: [
    {
      role: "Industry & Programs Chair",
      organization: "Goizueta Business School Student Leadership Board",
      date: "Sep 2025 - Present",
      description:
        "Organized analytics and data science career programming, including a 9-panelist industry panel with speakers from Delta Air Lines, Cox Communications, and other industry leaders.",
      highlights: ["Industry panel", "AI-focused events", "Career programming"],
      detailSections: [
        {
          title: "Leadership work",
          items: [
            "Organized analytics and data science career programming for MSBA students.",
            "Coordinated a 9-panelist industry panel featuring speakers from Delta Air Lines, Cox Communications, and other industry leaders.",
            "Helped plan AI-focused events and professional development programming."
          ]
        }
      ]
    },
    {
      role: "Delta CX Practicum Team Lead",
      organization: "Emory University x Delta Air Lines",
      date: "Nov 2025 - Present",
      description:
        "Led a 5-member student analytics team, coordinated with Delta analysts and CX specialists, and translated weekly modeling progress into stakeholder-ready business updates.",
      highlights: ["5-member team", "Weekly updates", "CX analytics"],
      detailSections: [
        {
          title: "Team leadership",
          items: [
            "Led a 5-member student analytics team.",
            "Coordinated with Delta analysts and customer experience specialists.",
            "Translated weekly modeling progress into stakeholder-ready business updates."
          ]
        }
      ]
    },
    {
      role: "Activity Organizer",
      organization: "Red Cradle Studio, Event Organization Department",
      date: "2021 - 2024",
      description:
        "Initiated and led a school partnership project, organizing recurring educational events for primary school students and coordinating a five-person planning team.",
      highlights: ["School partnership", "Education events", "Planning team"],
      detailSections: [
        {
          title: "Undergraduate leadership",
          items: [
            "Initiated and led a school partnership project.",
            "Organized more than 10 educational events per semester for primary school students.",
            "Reached more than 360 primary school students through recurring programming.",
            "Coordinated a five-person planning team across event preparation and execution."
          ]
        }
      ]
    }
  ],
  skills: [
    {
      category: "Languages & Statistical Tools",
      items: ["Python", "R", "SQL", "MySQL", "PostgreSQL", "Stata", "SPSS", "EViews"],
      detailSections: [
        {
          title: "How I use them",
          items: [
            "Python and SQL for cleaning, processing, and exploratory analysis.",
            "R for visualization and analytics coursework.",
            "Stata for DID modeling and robustness checks.",
            "SPSS and EViews from undergraduate quantitative coursework."
          ]
        }
      ]
    },
    {
      category: "Analytics & Modeling",
      items: ["EDA", "Causal Inference", "DID", "Regression", "Machine Learning", "NLP", "LDA", "SHAP", "Robustness Checks"],
      detailSections: [
        {
          title: "Modeling range",
          items: [
            "Causal inference and DID for policy evaluation.",
            "Regression and regularization for prediction problems.",
            "Tree-based machine learning and SHAP for interpretable decision support.",
            "Topic modeling and sentiment analysis for marketing analytics."
          ]
        }
      ]
    },
    {
      category: "Data Tools & Cloud",
      items: ["Excel", "Tableau", "Jupyter", "AWS RDS", "AWS S3", "AWS DynamoDB", "RapidMiner"],
      detailSections: [
        {
          title: "Workflow tools",
          items: [
            "Tableau is my main dashboard and visual analytics tool.",
            "Jupyter supports analysis notebooks and modeling workflows.",
            "AWS RDS, S3, and DynamoDB support cloud data management exposure.",
            "Excel remains useful for finance, reconciliation, and stakeholder-facing analysis."
          ]
        }
      ]
    },
    {
      category: "Business Strengths",
      items: ["CX Analytics", "Finance Operations", "Securities Research", "Policy Analysis", "Stakeholder Updates", "Executive Storytelling"],
      detailSections: [
        {
          title: "Business translation",
          items: [
            "Customer experience analytics through Delta project work.",
            "Securities and policy research through CITIC Securities.",
            "Finance operations exposure through China Railway Asset Management Company.",
            "Executive storytelling through presentations, practicum updates, and case study communication."
          ]
        }
      ]
    }
  ],
  contactNote:
    "I am interested in analytics internships and project opportunities across customer experience, data analytics, strategy, and decision science.",
  contact: [
    {
      label: "Email",
      value: "yuchen.wang2@emory.edu",
      href: "mailto:yuchen.wang2@emory.edu"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/yves-wang5",
      href: "https://www.linkedin.com/in/yves-wang5"
    },
    {
      label: "Resume",
      value: "PDF resume",
      href: "assets/Yuchen-Wang-Resume.pdf"
    }
  ]
};
