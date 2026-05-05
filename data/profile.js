window.PORTFOLIO_DATA = {
  "name": "Yuchen Wang",
  "shortName": "Yuchen Wang",
  "initials": "YW",
  "status": "MSBA candidate building an analytics career across data, strategy, finance, and customer insight",
  "headline": "Business Analytics Graduate Student | Analytics, Market Research & Decision Science",
  "summary": "I turn customer, operational, financial, and market data into decision-ready analysis through machine learning, causal reasoning, visualization, and business storytelling.",
  "location": "Atlanta, Georgia",
  "links": {
    "github": "",
    "resume": "assets/YWang%20RESUME.pdf",
    "linkedin": "https://www.linkedin.com/in/yves-wang5"
  },
  "signals": [
    {
      "label": "Profile",
      "value": "Emory MSBA candidate with a B.Econ. background in International Economics and Trade",
      "detailSections": [
        {
          "title": "Positioning",
          "items": [
            "Master of Science in Business Analytics candidate at Emory University's Goizueta Business School.",
            "Bachelor of Economics background from Central University of Finance and Economics.",
            "Focused on analytics work that connects business context, quantitative modeling, and clear stakeholder communication."
          ]
        }
      ]
    },
    {
      "label": "Analytical stack",
      "value": "Python, R, SQL, Stata, Excel, Tableau, AWS, Jupyter, RapidMiner",
      "detailSections": [
        {
          "title": "Tools I use",
          "items": [
            "Python, R, SQL, Stata, SPSS, EViews, Excel, Tableau, Jupyter, AWS RDS, AWS S3, AWS DynamoDB, and RapidMiner.",
            "Used Stata for causal inference and DID modeling, SQL for data processing and finance checks, and Tableau for visual analytics storytelling."
          ]
        }
      ]
    },
    {
      "label": "Working style",
      "value": "Exploratory, curious, comfortable with vibe coding, and interested in AI agents for analytical workflows",
      "detailSections": [
        {
          "title": "How I work",
          "items": [
            "I like exploring ambiguous business questions before forcing them into a model.",
            "I use vibe coding to move quickly from ideas to working prototypes, then refine the logic carefully.",
            "I am especially interested in AI agents as a way to speed up analysis, documentation, and repeatable research workflows."
          ]
        }
      ]
    }
  ],
  "stats": [
    {
      "value": "166",
      "label": "Undergraduate credits completed",
      "detailSections": [
        {
          "title": "Academic breadth",
          "items": [
            "Completed 166 undergraduate credits across economics, trade, statistics, finance, programming, and database coursework.",
            "Built a foundation that supports both business analysis and quantitative modeling."
          ]
        }
      ]
    },
    {
      "value": "20",
      "label": "MSBA courses and bootcamps listed",
      "detailSections": [
        {
          "title": "Course history",
          "items": [
            "Summer 2025: Math Bootcamps, Business Bootcamp, and Problem Solving Bootcamp.",
            "Fall 2025: Technology Bootcamp, Business Statistics, Managing Big Data, Intro to Business Analytics, AI & Machine Learning, Data Visualization, and Prescriptive Analytics.",
            "Spring 2026: Digital Analytics & Causal Inference, Marketing Analytics, Machine Learning & AI at Scale, Deep & Reinforcement Learning, Analytics Practicum, and Problem Solving Bootcamp.",
            "Fall 2026 planned/in progress: Project Management, Multinational Firms & Strategy, and Applied Entrepreneurship."
          ]
        }
      ]
    },
    {
      "value": "10",
      "label": "Detailed case decks",
      "detailSections": [
        {
          "title": "Portfolio cases",
          "items": [
            "Small-business loan repayment prediction.",
            "NBA contract valuation with interpretable machine learning.",
            "Yelp restaurant review text analytics.",
            "Causal Roadmap critique across healthcare safety monitoring cases.",
            "Beijing-Tianjin-Hebei policy impact study.",
            "Costco data architecture for replenishment and personalized offers.",
            "CDC diabetes diagnosis prediction workflow.",
            "Allies to the Hungry nonprofit operations recommendations.",
            "U.S. airline delay Tableau dashboard.",
            "Visualization critique and redesign case."
          ]
        }
      ]
    },
    {
      "value": "3",
      "label": "Professional analytics settings",
      "detailSections": [
        {
          "title": "Professional settings",
          "items": [
            "Customer experience analytics with Delta Air Lines.",
            "Industry and policy research with CITIC Securities.",
            "Finance operations and reconciliation support with China Railway Asset Management Company."
          ]
        }
      ]
    }
  ],
  "about": [
    "I am an MSBA candidate at Emory University's Goizueta Business School, with a Bachelor of Economics background in International Economics and Trade from Central University of Finance and Economics.",
    "My work sits at the intersection of analytics, finance, customer experience, market research, and decision science. I use Python, SQL, R, Tableau, Stata, Excel, and AWS tools to move from raw data to decisions that stakeholders can act on.",
    "My project work spans repayment risk, sports contract valuation, restaurant review mining, healthcare causal critique, policy evaluation, data architecture, health prediction, nonprofit operations, and dashboard design. Across these cases, I care about framing the business question clearly before choosing the model.",
    "Professionally, I have worked on Delta Air Lines customer experience analytics, CITIC Securities market and policy research, and China Railway financial reporting, giving me practice translating analysis for both technical and non-technical audiences."
  ],
  "projects": [
    {
      "id": "C01",
      "name": "PRSM Small-Business Loan Repayment Prediction",
      "type": "Finance ML case study",
      "category": "finance",
      "metric": "999 loans after leakage audit",
      "description": "Built a leakage-aware modeling workflow to predict whether small-business loans were on track for repayment at month six.",
      "impact": [
        "Created PRSM as a month-six repayment progress measure and removed impossible records.",
        "Audited leakage by excluding repayment-derived variables before modeling.",
        "Ranked severe repayment risk with a review rule that found 60% of severe loans in the top 20% review group."
      ],
      "tech": [
        "Regression",
        "Ridge",
        "Lasso",
        "DNN",
        "Logistic Regression",
        "10-fold CV"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "A small-business lender needed an early signal at month six: which loans were on pace to be fully repaid, and which required closer review?",
            "PRSM was defined as twice the amount repaid by month six divided by total owed, creating a normalized repayment progress outcome."
          ]
        },
        {
          "title": "Data and modeling",
          "items": [
            "Started from 1,000 loans and removed one impossible record with PRSM greater than 2, leaving 999 usable loans.",
            "Used 30 pre-approval variables and excluded direct repayment variables to prevent leakage.",
            "Engineered log income, log payroll, log loan amount, commission rate, and a many-tradelines indicator.",
            "Compared OLS, Ridge, Lasso, and DNN models, with real models reducing baseline error by about 27%."
          ]
        },
        {
          "title": "Decision value",
          "items": [
            "Final nested OLS reached R^2 = 0.450, with broker/ISO channel variables contributing the largest lift.",
            "The severe-risk ranking reached 0.84 accuracy and gave a 2.7x lift over random review.",
            "Recommendations focused on auditing weaker broker channels, scaling stronger channels, and tiering approvals by predicted risk."
          ]
        }
      ]
    },
    {
      "id": "C02",
      "name": "NBA Contract Valuation Audit",
      "type": "Sports analytics case study",
      "category": "sports",
      "metric": "6,706 player-seasons",
      "description": "Designed an interpretable, leakage-aware machine learning tool to benchmark NBA player contracts against predicted salary-cap share.",
      "impact": [
        "Built a panel dataset from Basketball Reference, HoopsHype, and salary-cap records.",
        "Identified salary-history leakage with SHAP and rebuilt the feature set.",
        "Used XGBoost and TreeSHAP to flag overvalued and undervalued contracts."
      ],
      "tech": [
        "XGBoost",
        "SHAP",
        "LightGBM",
        "Random Forest",
        "Rolling Backtest"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "NBA teams make long-horizon roster decisions under salary-cap pressure, where one mispriced contract can limit flexibility for years.",
            "The case study benchmarked player salaries as a share of the cap using performance features rather than salary history."
          ]
        },
        {
          "title": "Data and controls",
          "items": [
            "Combined Basketball Reference, HoopsHype, and salary-cap data across 6,706 player-seasons, 1,481 players, and 16 seasons from 2010 to 2025.",
            "Initial models produced unrealistic performance because prior salary-cap share leaked into the target.",
            "After removing salary history, XGBoost reached R^2 = 0.771 on the 2025 holdout."
          ]
        },
        {
          "title": "Applied findings",
          "items": [
            "Backtesting across 2020-2024 produced mean R^2 of about 0.737, supporting year-to-year stability.",
            "The 2024-25 Clippers example flagged Ben Simmons as overvalued and Ivica Zubac as undervalued relative to predicted cap share.",
            "The tool is positioned as a decision support layer, not a replacement for front-office judgment."
          ]
        }
      ]
    },
    {
      "id": "C03",
      "name": "Yelp Restaurant Review Text Analytics",
      "type": "Marketing analytics case study",
      "category": "marketing",
      "metric": "657K+ Yelp reviews",
      "description": "Analyzed Philadelphia restaurant reviews to learn what diners actually talk about and how those topics move star ratings.",
      "impact": [
        "Modeled 657,412 reviews across 5,324 restaurants and 13 cuisine categories.",
        "Used LDA topics, sentiment, cuisine controls, and cluster-robust regression.",
        "Found that operational friction topics explained rating damage beyond sentiment alone."
      ],
      "tech": [
        "NLP",
        "LDA",
        "Sentiment",
        "OLS",
        "Cluster-robust SE",
        "Text Analytics"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "Restaurants with similar star averages can have very different customer experience problems.",
            "The project asked which topics diners discuss, how those topics shape ratings, and whether failure modes differ by cuisine."
          ]
        },
        {
          "title": "Method",
          "items": [
            "Processed 657,412 Yelp reviews from 5,324 Philadelphia restaurants between 2005 and 2022.",
            "Removed 78 cuisine-identifying terms so topics would capture experience issues rather than cuisine labels.",
            "Fit a 12-topic LDA model and regressed star ratings on sentiment, topic shares, and cuisine dummies with 80/20 validation."
          ]
        },
        {
          "title": "Findings",
          "items": [
            "Topics added 12.2 percentage points of explanatory power over sentiment alone.",
            "Customer conflicts, taste disappointment, and wait time were the strongest negative operational topics.",
            "Recommendations emphasized monitoring topic share before star ratings, then prioritizing cuisine-specific service failures."
          ]
        }
      ]
    },
    {
      "id": "C04",
      "name": "Causal Roadmap in Healthcare Safety Monitoring",
      "type": "Causal inference case study",
      "category": "causal",
      "metric": "2 safety monitoring cases",
      "description": "Applied the Causal Roadmap to critique two healthcare safety monitoring studies involving drug safety and EHR phenotyping.",
      "impact": [
        "Reviewed NSAID versus opioid AKI risk with TMLE, OAL, and cross-fitting.",
        "Critiqued anaphylaxis phenotyping with Super Learner, NLP, and DAG-guided feature selection.",
        "Translated methodological strengths and risks into practical recommendations."
      ],
      "tech": [
        "Causal Roadmap",
        "TMLE",
        "OAL",
        "Cross-fitting",
        "Super Learner",
        "EHR NLP"
      ],
      "detailSections": [
        {
          "title": "Case 1: drug safety",
          "items": [
            "Studied a Medicare-EHR cohort of osteoarthritis patients comparing NSAIDs and opioids for acute kidney injury risk.",
            "The roadmap focused on high-dimensional confounding, new-user design, intention-to-treat risk difference, and TMLE model selection.",
            "After adjustment, the apparent AKI risk difference became statistically non-significant, showing how confounding shaped the unadjusted result."
          ]
        },
        {
          "title": "Case 2: EHR phenotyping",
          "items": [
            "Reviewed an anaphylaxis prediction study using structured EHR variables, NLP features, and Super Learner.",
            "The critique emphasized DAG-guided feature selection, outcome-blind clustering, external validation, calibration, and overfitting risk.",
            "Recommendations included broader labels, multi-site annotation, calibration checks, and stronger validation of causal assumptions."
          ]
        }
      ]
    },
    {
      "id": "C05",
      "name": "Beijing-Tianjin-Hebei Policy Impact Study",
      "type": "Policy analytics project",
      "category": "policy",
      "metric": "2013-2021 panel data",
      "description": "Collected and processed environmental and economic data to evaluate the impact of Beijing-Tianjin-Hebei industrial transfer policy.",
      "impact": [
        "Collected regional environmental and economic data from 2013 to 2021.",
        "Applied Difference-in-Differences modeling and robustness checks.",
        "Visualized regional outcome differences to explain policy impact."
      ],
      "tech": [
        "Python",
        "SQL",
        "Stata",
        "DID",
        "R"
      ],
      "detailSections": [
        {
          "title": "Project scope",
          "items": [
            "Collected and cleaned environmental and economic panel data for Beijing, Tianjin, and Hebei from 2013 to 2021.",
            "Used Python and SQL to process raw data before modeling."
          ]
        },
        {
          "title": "Modeling approach",
          "items": [
            "Applied a Difference-in-Differences framework in Stata.",
            "Ran placebo tests and parallel-trend checks to examine robustness.",
            "Used R visualizations to communicate differences across Beijing, Tianjin, and Hebei."
          ]
        }
      ]
    },
    {
      "id": "C06",
      "name": "Costco Smart Replenishment Data Architecture",
      "type": "Data systems case study",
      "category": "data",
      "metric": "Hybrid RDBMS + NoSQL + warehouse design",
      "description": "Designed a backend and analytics architecture for Costco-style replenishment predictions, personalized offers, inventory signals, and member engagement tracking.",
      "impact": [
        "Modeled operational tables for members, warehouses, products, inventory, transactions, offers, and replenishment profiles.",
        "Separated ACID transactional needs from high-growth review and clickstream data using RDBMS, MongoDB, and warehouse layers.",
        "Designed a star schema and ETL flow for offer engagement, reorder behavior, and category-level performance analysis."
      ],
      "tech": [
        "SQL",
        "RDBMS",
        "MongoDB",
        "HDFS",
        "Hive",
        "SparkSQL",
        "ETL",
        "Star Schema"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "How can a membership retailer use purchase history, inventory signals, and offer engagement to improve replenishment and personalized promotions?",
            "The proposed application connected smart reorder reminders with targeted offers and inventory efficiency."
          ]
        },
        {
          "title": "Architecture",
          "items": [
            "Used an RDBMS for core operational data such as members, warehouses, products, inventory, transactions, employees, offers, and replenishment profiles.",
            "Used MongoDB for semi-structured review and event data where schema flexibility matters.",
            "Used HDFS, Hive, SparkSQL, and Parquet-style analytical storage for large-scale reporting and trend analysis."
          ]
        },
        {
          "title": "Warehouse design",
          "items": [
            "Designed fact_offer_engagement at the single member-product-channel-day grain.",
            "Built dimensions for member, product, warehouse, date, and offer.",
            "Defined measures such as spend amount, click count, redeemed flag, and reorder flag."
          ]
        }
      ]
    },
    {
      "id": "C07",
      "name": "Diabetes Diagnosis Prediction Workflow",
      "type": "Health ML case study",
      "category": "health",
      "metric": "253K+ CDC BRFSS records",
      "description": "Built a CRISP-DM style classification workflow to predict diabetes or pre-diabetes risk from CDC survey features and support earlier screening decisions.",
      "impact": [
        "Used CDC BRFSS data with health metrics, lifestyle variables, and demographic predictors.",
        "Handled class imbalance with SMOTE and selected features with chi-squared and correlation filters.",
        "Compared logistic regression, kNN, and decision trees with recall emphasized to reduce missed high-risk cases."
      ],
      "tech": [
        "CRISP-DM",
        "SMOTE",
        "Logistic Regression",
        "kNN",
        "Decision Tree",
        "Feature Selection"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "Can survey and health-risk factors identify people likely to have diabetes or pre-diabetes?",
            "The project framed prediction as a screening support tool for clinicians, patient-facing risk tools, and public health planning."
          ]
        },
        {
          "title": "Data and preparation",
          "items": [
            "Used 253K+ CDC 2015 BRFSS records and 21 candidate features.",
            "Addressed the 84% vs 16% class imbalance with SMOTE.",
            "Selected predictors including high blood pressure, high cholesterol, BMI, smoking, stroke, heart disease, general health, difficulty walking, age, education, and income."
          ]
        },
        {
          "title": "Modeling and deployment",
          "items": [
            "Compared logistic regression, kNN, and decision tree models using precision, recall, F-measure, and AUC.",
            "Emphasized recall because false negatives are costly in early disease detection.",
            "Proposed EMR integration, a physician-facing dashboard, patient risk tools, and periodic retraining."
          ]
        }
      ]
    },
    {
      "id": "C08",
      "name": "Allies to the Hungry Operations Strategy",
      "type": "Operations strategy case study",
      "category": "operations",
      "metric": "4 recommendation pillars",
      "description": "Developed an operations strategy case for a national hunger-relief organization focused on feeding more people through partner standardization, capacity, donor strategy, and client access.",
      "impact": [
        "Identified gaps in service consistency, food stamp education, storage capacity, donor engagement, and client accessibility.",
        "Recommended targeted building grants and refrigerated storage improvements where capacity constraints limit distribution.",
        "Built donor and geography recommendations to align monetary support, food supply, and client need."
      ],
      "tech": [
        "Problem Solving",
        "Operations Strategy",
        "Segmentation",
        "Capacity Planning",
        "Stakeholder Recommendations"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "How can A2H feed more hungry Americans with its existing network of food banks, affiliate agencies, donors, and clients?",
            "The analysis translated a broad nonprofit mission into operational levers that can be measured and improved."
          ]
        },
        {
          "title": "Diagnosis",
          "items": [
            "Non-grocery services such as hot meals and nutritional counseling were offered at 50% or less of affiliate agencies.",
            "Many agencies and food banks had less than half of needed refrigerated storage capacity.",
            "A large group of food-insecure Americans lived far from the closest food bank, creating access barriers."
          ]
        },
        {
          "title": "Recommendations",
          "items": [
            "Standardize partner offerings while adjusting resources to local demand.",
            "Increase refrigerated storage and target building grants toward capacity expansion.",
            "Grow monetary donor engagement, align donations with client needs, and track satisfaction, utilization, and waste."
          ]
        }
      ]
    },
    {
      "id": "C09",
      "name": "U.S. Airline Delay Tableau Explorer",
      "type": "Visualization case study",
      "category": "visualization",
      "metric": "Carrier + state delay dashboard",
      "description": "Built an interactive Tableau dashboard for U.S. airline delay analysis across carriers, states, delay causes, direction, and date filters.",
      "impact": [
        "Designed a decision-support dashboard for aviation analysts, airline performance managers, and operational decision-makers.",
        "Compared carrier volume, average delay minutes, delay cause mix, state-level delay rate, and state-level delay minutes by source.",
        "Added filters for direction, date, carrier, delay source, and state to support root-cause exploration."
      ],
      "tech": [
        "Tableau",
        "Dashboard Design",
        "BTS Data",
        "Hex Map",
        "Operational Analytics"
      ],
      "detailSections": [
        {
          "title": "Business question",
          "items": [
            "Which carriers and states experience the highest delay burden, and what delay sources drive those patterns?",
            "The dashboard was built for users who need to compare airline performance and find operational issues quickly."
          ]
        },
        {
          "title": "Design",
          "items": [
            "Used bar charts for carrier volume and average delay minutes.",
            "Used a 100% stacked bar to compare delay cause mix across carriers.",
            "Used equal-area state hex maps to show overall delay rate and average delay minutes by delay source."
          ]
        },
        {
          "title": "Interaction model",
          "items": [
            "Direction filter switches departure and arrival analysis.",
            "Date slider narrows the analysis window.",
            "Carrier and state selections cross-filter the rest of the dashboard for targeted root-cause review."
          ]
        }
      ]
    },
    {
      "id": "C10",
      "name": "Breakfast Basics Visualization Critique",
      "type": "Visualization critique",
      "category": "visualization",
      "metric": "Chart redesign case",
      "description": "Critiqued and redesigned a public grocery-price trend chart to improve axis consistency, time spacing, context, and visual credibility.",
      "impact": [
        "Diagnosed how uneven y-axis increments, irregular month spacing, and cartoon framing could exaggerate the message.",
        "Added clearer scale design, data labels, gridlines, and a 12-month average trend reference.",
        "Explained how limited historical context changes interpretation of a six-month price decline."
      ],
      "tech": [
        "Data Visualization",
        "Chart Critique",
        "Line Chart",
        "Data-Ink Ratio",
        "Context Design"
      ],
      "detailSections": [
        {
          "title": "Problem",
          "items": [
            "The original Breakfast Basics Index line chart communicated a simple decline, but design choices made the trend easier to overread.",
            "The critique focused on whether the visualization supported a fair and precise interpretation."
          ]
        },
        {
          "title": "Issues found",
          "items": [
            "Y-axis increments were inconsistent and made comparison harder.",
            "Month spacing was uneven, weakening the time-series reading.",
            "Cartoon-style framing reduced the data-ink ratio and made the chart feel less analytical."
          ]
        },
        {
          "title": "Redesign direction",
          "items": [
            "Use even axis increments and evenly spaced months.",
            "Add data labels and gridlines for more precise reading.",
            "Add a 12-month average line to show whether the recent decline is meaningful in a broader context."
          ]
        }
      ]
    }
  ],
  "caseDecks": {
    "C01": {
      "overview": "Built as an early-warning underwriting support case: the lender needed to know by month six whether each small-business loan was tracking toward full repayment, without relying on leaked repayment variables.",
      "previewTitle": "Loan Repayment Risk Triage",
      "previewLabel": "Modeling preview",
      "stats": [
        {
          "value": "999",
          "label": "usable loans"
        },
        {
          "value": "30",
          "label": "pre-approval variables"
        },
        {
          "value": "0.84",
          "label": "severe-risk ranking accuracy"
        },
        {
          "value": "2.7x",
          "label": "lift over random review"
        }
      ],
      "bars": [
        {
          "label": "Baseline error",
          "value": "100%"
        },
        {
          "label": "Model error",
          "value": "73%"
        },
        {
          "label": "Top review capture",
          "value": "60%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "The lender needed a month-six signal for loans likely to miss full repayment.",
            "Raw repayment fields would make the model look accurate but would leak the answer.",
            "The analysis reframed repayment progress as PRSM so risk could be monitored consistently across loans."
          ],
          "sideTitle": "Baseline risk",
          "sideStats": [
            "One impossible PRSM record removed",
            "Severe loans defined as repaid below 35%",
            "Broker channel suspected as a major driver"
          ]
        },
        {
          "label": "02",
          "title": "Analytical Approach",
          "items": [
            "Built a leakage audit before modeling and removed repayment-derived variables.",
            "Engineered log income, log payroll, log loan amount, commission rate, and many-tradelines features.",
            "Compared OLS, Ridge, Lasso, DNN, and logistic ranking models under cross-validation."
          ]
        },
        {
          "label": "03",
          "title": "Solution Design",
          "items": [
            "Used interpretable regression for repayment progress and a review-ranking model for severe risk.",
            "Separated model accuracy from operational decision value: who should be reviewed first?",
            "Translated coefficients into channel-level actions for broker audit and approval tiering."
          ]
        },
        {
          "label": "04",
          "title": "Outcome & Business Use",
          "items": [
            "Final nested OLS reached R^2 = 0.450 and reduced baseline error by about 27%.",
            "Top 20% review group captured 60% of severe loans, creating a practical triage workflow.",
            "Recommendations: audit weaker broker channels, route more volume to stronger channels, and tier approvals by predicted risk."
          ]
        }
      ]
    },
    "C02": {
      "overview": "Built a front-office decision support case for NBA salary-cap planning: estimate a player's fair salary-cap share from performance features while avoiding salary-history leakage.",
      "previewTitle": "Contract Value Benchmark",
      "previewLabel": "Sports ML preview",
      "stats": [
        {
          "value": "6,706",
          "label": "player-seasons"
        },
        {
          "value": "1,481",
          "label": "players"
        },
        {
          "value": "0.771",
          "label": "2025 holdout R^2"
        },
        {
          "value": "16",
          "label": "NBA seasons"
        }
      ],
      "bars": [
        {
          "label": "XGBoost",
          "value": "77%"
        },
        {
          "label": "Stacking",
          "value": "75%"
        },
        {
          "label": "Linear models",
          "value": "63%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "Teams face long-term roster risk when contracts are priced above performance value.",
            "A naive model initially reached unrealistic performance because prior salary leaked into the target.",
            "The problem became both predictive and diagnostic: benchmark salary and explain why."
          ],
          "sideTitle": "Business stakes",
          "sideStats": [
            "Salary cap decisions affect 4-5 year roster flexibility",
            "Mispriced max contracts can block future moves",
            "Trade deadline decisions need fast screening"
          ]
        },
        {
          "label": "02",
          "title": "Data & Controls",
          "items": [
            "Combined Basketball Reference, HoopsHype, and salary-cap data from 2010 to 2025.",
            "Modeled log salary-cap share using 48 performance features after removing salary history.",
            "Used SHAP to expose leakage before rebuilding the feature set."
          ]
        },
        {
          "label": "03",
          "title": "Modeling Solution",
          "items": [
            "Compared XGBoost, LightGBM, Random Forest, stacking, Ridge, Lasso, and MLP models.",
            "Selected XGBoost because it balanced predictive performance and TreeSHAP interpretability.",
            "Ran rolling backtests to test year-to-year stability rather than relying on one split."
          ]
        },
        {
          "label": "04",
          "title": "Business Interpretation",
          "items": [
            "2025 holdout R^2 reached 0.771 after leakage correction.",
            "The Clippers example flagged Ben Simmons as overvalued and Ivica Zubac as undervalued.",
            "The final tool supports contract review, trade screening, and surplus-value identification."
          ]
        }
      ]
    },
    "C03": {
      "overview": "Built a restaurant customer-experience case from 657K+ Yelp reviews to move beyond star averages and identify the specific topics that change customer ratings.",
      "previewTitle": "Review Topic Impact Map",
      "previewLabel": "Marketing analytics preview",
      "stats": [
        {
          "value": "657K+",
          "label": "reviews"
        },
        {
          "value": "5,324",
          "label": "restaurants"
        },
        {
          "value": "12",
          "label": "LDA topics"
        },
        {
          "value": "+12.2pp",
          "label": "R^2 lift over sentiment"
        }
      ],
      "bars": [
        {
          "label": "Customer conflicts",
          "value": "95%"
        },
        {
          "label": "Taste disappointment",
          "value": "82%"
        },
        {
          "label": "Wait time",
          "value": "78%"
        },
        {
          "label": "Positive service",
          "value": "42%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "Star ratings hide why customers are happy or unhappy.",
            "Cuisine categories can dominate text patterns unless cuisine-specific words are controlled.",
            "Managers need topic-level signals they can act on before ratings decline."
          ],
          "sideTitle": "Baseline limitation",
          "sideStats": [
            "Sentiment alone misses operational failure modes",
            "Cuisine labels can contaminate topics",
            "Average stars are backward-looking"
          ]
        },
        {
          "label": "02",
          "title": "Data Preparation",
          "items": [
            "Processed 657,412 Philadelphia Yelp reviews across 5,324 restaurants and 13 cuisine categories.",
            "Removed 78 cuisine-identifying terms before topic modeling.",
            "Built a document-term matrix and validated the model with an 80/20 split."
          ]
        },
        {
          "label": "03",
          "title": "Analytical Solution",
          "items": [
            "Fit 12 LDA topics and paired topic shares with sentiment and cuisine controls.",
            "Estimated rating effects using OLS with cluster-robust standard errors.",
            "Compared sentiment-only and topic-augmented models to isolate topic value."
          ]
        },
        {
          "label": "04",
          "title": "Findings & Recommendations",
          "items": [
            "Customer conflicts, taste disappointment, and wait time were the most damaging negative topics.",
            "Topic features added 12.2 percentage points of explanatory power beyond sentiment.",
            "Recommendation: monitor topic mix, prioritize cuisine-specific failure modes, and discount stale star averages."
          ]
        }
      ]
    },
    "C04": {
      "overview": "Translated the Causal Roadmap into a structured critique of two healthcare safety monitoring studies: one causal drug-safety question and one predictive EHR phenotyping problem.",
      "previewTitle": "Causal Roadmap Review Board",
      "previewLabel": "Causal case preview",
      "stats": [
        {
          "value": "21,343",
          "label": "drug-safety cohort"
        },
        {
          "value": "14,938",
          "label": "proxy features"
        },
        {
          "value": "25",
          "label": "phenotyping algorithms"
        },
        {
          "value": "0.70",
          "label": "best cvAUC"
        }
      ],
      "bars": [
        {
          "label": "Unadjusted signal",
          "value": "70%"
        },
        {
          "label": "Adjusted evidence",
          "value": "22%"
        },
        {
          "label": "Validation risk",
          "value": "68%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Estimand",
          "items": [
            "Case 1 asked whether NSAIDs increased acute kidney injury risk relative to opioids.",
            "Case 2 asked whether EHR and NLP features could identify anaphylaxis cases reliably.",
            "The roadmap separated target question, data structure, assumptions, and estimator choice."
          ],
          "sideTitle": "Key risks",
          "sideStats": [
            "Exchangeability uncertain",
            "Positivity diagnostics limited",
            "External validation dropped sensitivity"
          ]
        },
        {
          "label": "02",
          "title": "Causal & ML Framework",
          "items": [
            "Reviewed TMLE, outcome-adaptive lasso, collaborative cross-fitting, and outcome-blind simulation for drug safety.",
            "Reviewed DAG-guided feature selection, PAM clustering, Super Learner, and external validation for phenotyping.",
            "Separated causal identification issues from pure prediction performance."
          ]
        },
        {
          "label": "03",
          "title": "Evidence Interpretation",
          "items": [
            "The NSAID-opioid unadjusted risk difference disappeared after high-dimensional adjustment.",
            "The phenotyping model improved cvAUC over logistic regression but showed external validation weakness.",
            "Both cases showed that model performance alone is not enough without assumption checks."
          ]
        },
        {
          "label": "04",
          "title": "Recommendations",
          "items": [
            "Add propensity-score overlap diagnostics and stronger positivity checks for the drug-safety study.",
            "Improve phenotyping calibration with more labels, multi-site annotation, and calibration curves.",
            "Use the Causal Roadmap as a communication tool for study design, not just a statistical checklist."
          ]
        }
      ]
    },
    "C05": {
      "overview": "Built a policy analytics case to evaluate whether Beijing-Tianjin-Hebei industrial transfer policy changed environmental and economic outcomes across regions.",
      "previewTitle": "Regional Policy Impact Panel",
      "previewLabel": "Policy analytics preview",
      "stats": [
        {
          "value": "2013-2021",
          "label": "panel window"
        },
        {
          "value": "3",
          "label": "regions"
        },
        {
          "value": "DID",
          "label": "causal design"
        },
        {
          "value": "3",
          "label": "robustness checks"
        }
      ],
      "bars": [
        {
          "label": "Data processing",
          "value": "88%"
        },
        {
          "label": "Modeling",
          "value": "76%"
        },
        {
          "label": "Robustness",
          "value": "70%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Context",
          "items": [
            "The policy question was whether regional industrial transfer changed measurable outcomes in Beijing, Tianjin, and Hebei.",
            "The challenge was combining environmental and economic data into a usable panel dataset.",
            "The analysis needed to communicate regional differences without overstating causality."
          ],
          "sideTitle": "Study design",
          "sideStats": [
            "Panel data from 2013-2021",
            "Beijing compared with Tianjin and Hebei",
            "Policy timing used for DID framing"
          ]
        },
        {
          "label": "02",
          "title": "Data Pipeline",
          "items": [
            "Collected regional environmental and economic variables from public sources.",
            "Used Python and SQL to clean, join, and reshape the dataset for modeling.",
            "Prepared Stata-ready panel data and R visualizations for interpretation."
          ]
        },
        {
          "label": "03",
          "title": "Causal Approach",
          "items": [
            "Applied a Difference-in-Differences framework to estimate policy impact.",
            "Checked parallel trends and ran placebo tests to stress-test the interpretation.",
            "Used visual diagnostics to explain pre/post differences across regions."
          ]
        },
        {
          "label": "04",
          "title": "Output & Storytelling",
          "items": [
            "Converted model outputs into regional comparisons that could be read by non-technical audiences.",
            "Highlighted where Beijing differed from Tianjin and Hebei after policy implementation.",
            "Positioned the case as an academic policy evaluation project with transparent assumptions."
          ]
        }
      ]
    },
    "C06": {
      "overview": "Designed a data architecture case for Costco-style smart replenishment and personalized offers, showing how transactional, semi-structured, and analytical systems can work together.",
      "previewTitle": "Retail Data Platform Blueprint",
      "previewLabel": "Data architecture preview",
      "stats": [
        {
          "value": "3",
          "label": "storage layers"
        },
        {
          "value": "5",
          "label": "warehouse dimensions"
        },
        {
          "value": "1",
          "label": "offer engagement fact table"
        },
        {
          "value": "4",
          "label": "decision dashboards"
        }
      ],
      "bars": [
        {
          "label": "Operational consistency",
          "value": "92%"
        },
        {
          "label": "Personalization readiness",
          "value": "84%"
        },
        {
          "label": "Warehouse analytics",
          "value": "78%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "Costco-style retailers manage high-volume transactions, inventory logistics, member behavior, and promotional engagement.",
            "A single database pattern cannot serve ACID transactions, flexible reviews, clickstream events, and historical analytics equally well.",
            "The business opportunity was to connect replenishment predictions with personalized offers."
          ],
          "sideTitle": "System needs",
          "sideStats": [
            "Fast transactional joins",
            "Flexible event storage",
            "Analytical star schema"
          ]
        },
        {
          "label": "02",
          "title": "Data Model",
          "items": [
            "Designed RDBMS entities for members, products, warehouses, inventory, transactions, offers, offer events, and replenishment profiles.",
            "Kept reviews and clickstream-like events in NoSQL-style storage where schema evolution is useful.",
            "Used warehouse tables to support reporting across member, product, warehouse, offer, and date dimensions."
          ]
        },
        {
          "label": "03",
          "title": "ETL & Analytics",
          "items": [
            "Extracted member, transaction, product, inventory, replenishment, offer, and event data.",
            "Transformed events into clean sessions, reorder intervals, member features, and channel engagement metrics.",
            "Loaded a fact_offer_engagement table at member-product-channel-day grain."
          ]
        },
        {
          "label": "04",
          "title": "Business Use",
          "items": [
            "The design supports low-stock reminders for frequently purchased items.",
            "Personalized offers can be evaluated through click, view, redemption, purchase, and reorder behavior.",
            "Dashboards can compare offer funnel performance, member tier response, replenishment categories, and revenue trends."
          ]
        }
      ]
    },
    "C07": {
      "overview": "Built a health analytics classification case using CDC BRFSS survey data to screen for diabetes and pre-diabetes risk while paying attention to imbalance and false negatives.",
      "previewTitle": "Diabetes Risk Screening Flow",
      "previewLabel": "Health ML preview",
      "stats": [
        {
          "value": "253K+",
          "label": "survey records"
        },
        {
          "value": "21",
          "label": "candidate features"
        },
        {
          "value": "16%",
          "label": "positive class share"
        },
        {
          "value": "3",
          "label": "model families"
        }
      ],
      "bars": [
        {
          "label": "Recall priority",
          "value": "88%"
        },
        {
          "label": "Feature screening",
          "value": "76%"
        },
        {
          "label": "Deployment clarity",
          "value": "70%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "The case asked whether routine survey and health-risk variables can flag people with diabetes or pre-diabetes.",
            "The baseline challenge was class imbalance: most respondents did not have diabetes.",
            "Because missed high-risk patients matter, recall was treated as a core evaluation concern."
          ],
          "sideTitle": "Input signals",
          "sideStats": [
            "Blood pressure and cholesterol",
            "BMI and activity",
            "Age, income, education"
          ]
        },
        {
          "label": "02",
          "title": "Data Preparation",
          "items": [
            "Used CDC BRFSS 2015 data with 253K+ records.",
            "Grouped predictors into health metrics, lifestyle behavior, and demographics.",
            "Applied SMOTE and selected features using chi-squared and correlation filters."
          ]
        },
        {
          "label": "03",
          "title": "Modeling Solution",
          "items": [
            "Compared logistic regression, kNN, and decision trees.",
            "Evaluated precision, recall, F-measure, and AUC rather than accuracy alone.",
            "Noted overfitting risk when training and test performance separated."
          ]
        },
        {
          "label": "04",
          "title": "Deployment Concept",
          "items": [
            "A physician-facing dashboard could surface risk scores during routine visits.",
            "EMR integration could automate predictions from charted information.",
            "Ongoing retraining would keep the screening model aligned with new patient populations."
          ]
        }
      ]
    },
    "C08": {
      "overview": "Created an operations strategy case for Allies to the Hungry, translating a large nonprofit mission into partner, capacity, donor, and client-access recommendations.",
      "previewTitle": "Hunger Relief Operating Model",
      "previewLabel": "Operations preview",
      "stats": [
        {
          "value": "4",
          "label": "recommendation pillars"
        },
        {
          "value": "80%+",
          "label": "agency storage gap signal"
        },
        {
          "value": "3M",
          "label": "people far from food banks"
        },
        {
          "value": "50%",
          "label": "low service availability threshold"
        }
      ],
      "bars": [
        {
          "label": "Partner standardization",
          "value": "82%"
        },
        {
          "label": "Storage expansion",
          "value": "91%"
        },
        {
          "label": "Donor alignment",
          "value": "74%"
        },
        {
          "label": "Client access",
          "value": "79%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "A2H needed practical ways to feed more hungry Americans through its existing national network.",
            "The team evaluated gaps in service offerings, storage capacity, donor mix, and geographic access.",
            "The case framed nonprofit impact as an operations and allocation problem."
          ],
          "sideTitle": "Pressure points",
          "sideStats": [
            "Service inconsistency",
            "Cold storage constraints",
            "Distance from food banks"
          ]
        },
        {
          "label": "02",
          "title": "Operational Diagnosis",
          "items": [
            "Many affiliate agencies offered non-grocery services such as hot meals or nutrition counseling at low rates.",
            "Refrigerated capacity was a major constraint for both agencies and food banks.",
            "Some high-need areas had large distance barriers to the closest food bank."
          ]
        },
        {
          "label": "03",
          "title": "Recommendation Design",
          "items": [
            "Standardize partner service offerings while letting local demand shape resource mix.",
            "Use building grants and refrigerated storage expansion to increase distribution capacity.",
            "Segment donors and align food and monetary donations with local client needs."
          ]
        },
        {
          "label": "04",
          "title": "Impact Logic",
          "items": [
            "Better partner standards improve reliability of client service.",
            "More cold storage expands the types and volume of food that can be distributed.",
            "Tracking client satisfaction, utilization, and waste creates a feedback loop for operational improvement."
          ]
        }
      ]
    },
    "C09": {
      "overview": "Built a Tableau decision-support dashboard for U.S. airline delays, helping users compare carriers, states, delay causes, direction, and date windows in one exploratory view.",
      "previewTitle": "U.S. Airline Delay Explorer",
      "previewLabel": "Dashboard preview",
      "previewImage": "assets/airline-dashboard.png",
      "previewAlt": "Screenshot of a Tableau dashboard showing U.S. airline delay metrics by carrier and state",
      "stats": [
        {
          "value": "5",
          "label": "linked views"
        },
        {
          "value": "2",
          "label": "direction modes"
        },
        {
          "value": "5",
          "label": "delay-source filters"
        },
        {
          "value": "BTS",
          "label": "data source"
        }
      ],
      "bars": [
        {
          "label": "Carrier comparison",
          "value": "88%"
        },
        {
          "label": "State diagnostics",
          "value": "82%"
        },
        {
          "label": "Cause mix analysis",
          "value": "76%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "Airline operations teams need to know where delay problems occur and what causes them.",
            "Raw flight records are hard to interpret without carrier, state, direction, and cause filters.",
            "The dashboard turns flight-level data into a root-cause exploration tool."
          ],
          "sideTitle": "User groups",
          "sideStats": [
            "Aviation analysts",
            "Airline performance managers",
            "Operational decision-makers"
          ]
        },
        {
          "label": "02",
          "title": "Dashboard Design",
          "items": [
            "Used carrier bar charts to show completed flight volume and average delay minutes.",
            "Used a 100% stacked bar chart to compare delay cause mix by carrier.",
            "Used state hex maps for delay rate and average delay minutes per flight by delay source."
          ]
        },
        {
          "label": "03",
          "title": "Interaction Design",
          "items": [
            "Direction filter separates arrivals and departures.",
            "Date slider scopes the analysis period.",
            "Carrier and state selections cross-filter the dashboard for targeted investigation."
          ]
        },
        {
          "label": "04",
          "title": "Decision Value",
          "items": [
            "Users can compare high-volume carriers against delay burden.",
            "State maps highlight geographic operating constraints, including weather or NAS issues.",
            "The dashboard supports service-quality review, staffing/resource planning, and operational root-cause discussion."
          ]
        }
      ]
    },
    "C10": {
      "overview": "A visualization critique and redesign case that evaluated a public grocery-price trend chart, then rebuilt the story with cleaner scale, spacing, labels, and context.",
      "previewTitle": "Before/After Chart Critique",
      "previewLabel": "Visualization critique preview",
      "stats": [
        {
          "value": "4",
          "label": "design issues diagnosed"
        },
        {
          "value": "12 mo",
          "label": "context line proposed"
        },
        {
          "value": "1",
          "label": "redesigned trend chart"
        },
        {
          "value": "3",
          "label": "credibility fixes"
        }
      ],
      "bars": [
        {
          "label": "Axis clarity",
          "value": "90%"
        },
        {
          "label": "Time spacing",
          "value": "84%"
        },
        {
          "label": "Context added",
          "value": "78%"
        }
      ],
      "sections": [
        {
          "label": "01",
          "title": "Problem & Baseline",
          "items": [
            "The original chart showed a decline in grocery prices using a simple line chart.",
            "The chart type was reasonable, but design choices weakened precision and could overstate the message.",
            "The critique asked whether the chart fairly supported the claim it was making."
          ],
          "sideTitle": "Original strengths",
          "sideStats": [
            "Simple line chart",
            "Clear topic",
            "Month and dollar labels"
          ]
        },
        {
          "label": "02",
          "title": "Design Issues",
          "items": [
            "Uneven y-axis increments made change harder to judge.",
            "Irregular month spacing disrupted the time-series structure.",
            "Decorative framing lowered the data-ink ratio and made the chart feel less analytical."
          ]
        },
        {
          "label": "03",
          "title": "Redesign Solution",
          "items": [
            "Use consistent axis increments and evenly spaced monthly labels.",
            "Add data labels and gridlines to improve readability.",
            "Add a 12-month average line to provide historical context."
          ]
        },
        {
          "label": "04",
          "title": "Interpretation",
          "items": [
            "The six-month decline remains visible, but broader context makes the conclusion more measured.",
            "A cleaner chart lets the audience see whether September 2025 is meaningfully below September 2024.",
            "The redesign strengthens credibility by making the visual evidence easier to audit."
          ]
        }
      ]
    }
  },
  "education": [
    {
      "school": "Emory University, Goizueta Business School",
      "degree": "Master of Science in Business Analytics",
      "location": "Atlanta, Georgia",
      "date": "Expected Dec 2026",
      "details": [
        "STEM-designated MSBA program.",
        "Coursework spans statistics, big data, machine learning, visualization, causal inference, marketing analytics, strategy, entrepreneurship, and project management."
      ],
      "detailSections": [
        {
          "title": "Analytics foundation",
          "items": [
            "Business Statistics",
            "Managing Big Data",
            "Intro to Business Analytics",
            "AI & Machine Learning",
            "Data Visualization",
            "Prescriptive Analytics"
          ]
        },
        {
          "title": "Advanced and applied courses",
          "items": [
            "Digital Analytics & Causal Inference",
            "Marketing Analytics",
            "Machine Learning & AI at Scale",
            "Deep & Reinforcement Learning",
            "Analytics Practicum",
            "Project Management"
          ]
        },
        {
          "title": "Business strategy context",
          "items": [
            "Multinational Firms & Strategy",
            "Applied Entrepreneurship",
            "Math, Business, Technology, and Problem-Solving Bootcamps"
          ]
        }
      ]
    },
    {
      "school": "Central University of Finance and Economics",
      "degree": "Bachelor of Economics in International Economics and Trade",
      "location": "Beijing, China",
      "date": "2021 - 2025",
      "details": [
        "Training in international economics, trade, finance, statistics, econometrics, programming, databases, and data visualization.",
        "Coursework built the economics and quantitative foundation for analytics work."
      ],
      "detailSections": [
        {
          "title": "Quantitative and data courses",
          "items": [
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
          "title": "Economics and trade courses",
          "items": [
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
          "title": "Finance and risk courses",
          "items": [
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
  "experience": [
    {
      "date": "Nov 2025 - Present",
      "title": "Data Analytics, Customer Experience Department",
      "organization": "Delta Air Lines, Inc.",
      "description": "Translated Delta's CX business objectives into analytical requirements, mapped 32 survey variables across pre-flight, in-flight, and post-flight journey stages, and delivered analytical progress updates to non-technical stakeholders.",
      "highlights": [
        "Customer journey analytics",
        "32 survey variables",
        "Stakeholder updates"
      ],
      "detailSections": [
        {
          "title": "Scope",
          "items": [
            "Translated Delta's customer experience business objectives into analytical requirements.",
            "Mapped 32 survey variables across pre-flight, in-flight, and post-flight journey stages.",
            "Prepared analytical progress updates for non-technical stakeholders."
          ]
        }
      ]
    },
    {
      "date": "Summer 2023",
      "title": "Industry Research & Analytics Intern, Securities Sales Department",
      "organization": "CITIC Securities Beijing Headquarters",
      "description": "Analyzed regulatory policies, macroeconomic trends, and China's internet sector market data to support sales research and investment strategy discussions.",
      "highlights": [
        "Compliance briefing",
        "Macroeconomic trends",
        "Internet sector research"
      ],
      "detailSections": [
        {
          "title": "Research scope",
          "items": [
            "Analyzed regulatory policies including Private Equity Fund Supervision.",
            "Synthesized macroeconomic trends in China's private economy.",
            "Tracked China's internet sector market data for sales research and investment strategy discussions."
          ]
        },
        {
          "title": "Outputs",
          "items": [
            "Prepared compliance briefing materials.",
            "Delivered macroeconomic trend analysis.",
            "Identified 2-3 actionable trends per week for discussion."
          ]
        }
      ]
    },
    {
      "date": "Summer 2022",
      "title": "Intern, Finance Department",
      "organization": "China Railway Asset Management Company",
      "description": "Used SQL to identify discrepancies in financial statements, supported monthly reconciliation, categorized 200+ financial documents, and proposed reporting adjustments to improve workflow efficiency.",
      "highlights": [
        "SQL checks",
        "Monthly reconciliation",
        "200+ documents"
      ],
      "detailSections": [
        {
          "title": "Finance operations",
          "items": [
            "Used SQL to identify discrepancies in financial statements.",
            "Supported monthly reconciliation work.",
            "Categorized more than 200 financial documents and proposed reporting adjustments to improve workflow efficiency."
          ]
        }
      ]
    }
  ],
  "leadership": [
    {
      "role": "Industry & Programs Chair",
      "organization": "Goizueta Business School Student Leadership Board",
      "date": "Sep 2025 - Present",
      "description": "Organized analytics and data science career programming, including a 9-panelist industry panel with speakers from Delta Air Lines, Cox Communications, and other industry leaders.",
      "highlights": [
        "Industry panel",
        "AI-focused events",
        "Career programming"
      ],
      "detailSections": [
        {
          "title": "Leadership work",
          "items": [
            "Organized analytics and data science career programming for MSBA students.",
            "Coordinated a 9-panelist industry panel featuring speakers from Delta Air Lines, Cox Communications, and other industry leaders.",
            "Helped plan AI-focused events and professional development programming."
          ]
        }
      ]
    },
    {
      "role": "Delta CX Practicum Team Lead",
      "organization": "Emory University x Delta Air Lines",
      "date": "Nov 2025 - Present",
      "description": "Led a 5-member student analytics team, coordinated with Delta analysts and CX specialists, and translated weekly modeling progress into stakeholder-ready business updates.",
      "highlights": [
        "5-member team",
        "Weekly updates",
        "CX analytics"
      ],
      "detailSections": [
        {
          "title": "Team leadership",
          "items": [
            "Led a 5-member student analytics team.",
            "Coordinated with Delta analysts and customer experience specialists.",
            "Translated weekly modeling progress into stakeholder-ready business updates."
          ]
        }
      ]
    },
    {
      "role": "Activity Organizer",
      "organization": "Red Cradle Studio, Event Organization Department",
      "date": "2021 - 2024",
      "description": "Initiated and led a school partnership project, organizing recurring educational events for primary school students and coordinating a five-person planning team.",
      "highlights": [
        "School partnership",
        "Education events",
        "Planning team"
      ],
      "detailSections": [
        {
          "title": "Undergraduate leadership",
          "items": [
            "Initiated and led a school partnership project.",
            "Organized more than 10 educational events per semester for primary school students.",
            "Reached more than 360 primary school students through recurring programming.",
            "Coordinated a five-person planning team across event preparation and execution."
          ]
        }
      ]
    }
  ],
  "skills": [
    {
      "category": "Languages & Statistical Tools",
      "items": [
        "Python",
        "R",
        "SQL",
        "MySQL",
        "PostgreSQL",
        "Stata",
        "SPSS",
        "EViews"
      ],
      "detailSections": [
        {
          "title": "How I use them",
          "items": [
            "Python and SQL for cleaning, processing, and exploratory analysis.",
            "R for visualization and analytics coursework.",
            "Stata for DID modeling and robustness checks.",
            "SPSS and EViews from undergraduate quantitative coursework."
          ]
        }
      ]
    },
    {
      "category": "Analytics & Modeling",
      "items": [
        "EDA",
        "Causal Inference",
        "DID",
        "Regression",
        "Machine Learning",
        "NLP",
        "LDA",
        "SHAP",
        "Robustness Checks"
      ],
      "detailSections": [
        {
          "title": "Modeling range",
          "items": [
            "Causal inference and DID for policy evaluation.",
            "Regression and regularization for prediction problems.",
            "Tree-based machine learning and SHAP for interpretable decision support.",
            "Topic modeling and sentiment analysis for marketing analytics."
          ]
        }
      ]
    },
    {
      "category": "Data Tools & Cloud",
      "items": [
        "Excel",
        "Tableau",
        "Jupyter",
        "AWS RDS",
        "AWS S3",
        "AWS DynamoDB",
        "RapidMiner"
      ],
      "detailSections": [
        {
          "title": "Workflow tools",
          "items": [
            "Tableau is my main dashboard and visual analytics tool.",
            "Jupyter supports analysis notebooks and modeling workflows.",
            "AWS RDS, S3, and DynamoDB support cloud data management exposure.",
            "Excel remains useful for finance, reconciliation, and stakeholder-facing analysis."
          ]
        }
      ]
    },
    {
      "category": "Business Strengths",
      "items": [
        "CX Analytics",
        "Finance Operations",
        "Securities Research",
        "Policy Analysis",
        "Stakeholder Updates",
        "Executive Storytelling"
      ],
      "detailSections": [
        {
          "title": "Business translation",
          "items": [
            "Customer experience analytics through Delta project work.",
            "Securities and policy research through CITIC Securities.",
            "Finance operations exposure through China Railway Asset Management Company.",
            "Executive storytelling through presentations, practicum updates, and case study communication."
          ]
        }
      ]
    }
  ],
  "contactNote": "I am interested in analytics internships and project opportunities across customer experience, data analytics, strategy, and decision science.",
  "contact": [
    {
      "label": "Email",
      "value": "yuchen.wang2@emory.edu",
      "href": "mailto:yuchen.wang2@emory.edu"
    },
    {
      "label": "LinkedIn",
      "value": "linkedin.com/in/yves-wang5",
      "href": "https://www.linkedin.com/in/yves-wang5"
    },
    {
      "label": "Resume",
      "value": "PDF resume",
      "href": "assets/YWang%20RESUME.pdf"
    }
  ]
};
